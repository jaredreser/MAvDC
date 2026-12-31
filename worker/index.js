import { lookup, portrait } from '../public/characters.js'
import { handlePoll } from './ballots.js'

const headers = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'microphone=(), camera=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
}
export async function serve(request, env, readAsset, version = 'dev') {
  const { pathname, searchParams } = new URL(request.url)
  if (pathname.startsWith('/api/')) return handlePoll(request, env.DB)
  if (!['GET', 'HEAD'].includes(request.method)) return new Response('Method not allowed', { status: 405 })
  // The name is absent from the quiz image URL, including the phone's
  // long-press menu. Resolve only existing public portrait IDs.
  const face = /^\/faces\/([1-9]\d{0,3})\.avif$/.exec(pathname)
  const character = face && lookup.get(Number(face[1]))
  // A relative import keeps the parent module's versioned directory. Refuse
  // requests for a different build rather than mixing incompatible modules.
  const client = pathname.match(/^\/client\/([a-z0-9]+)\/([a-z0-9-]+\.js)$/)
  if (client && client[1] !== version)
    return new Response('Release changed', {
      status: 409,
      headers: { ...headers, 'Cache-Control': 'no-store' },
    })
  const key = client
    ? '/' + client[2]
    : character
      ? portrait(character)
      : pathname === '/'
        ? '/index.html'
        : pathname
  const resource = await readAsset(key)
  if (!resource) return new Response('Not found', { status: 404 })
  let html = null
  if (key === '/index.html') {
    html = new TextDecoder().decode(resource.data).replaceAll('/client/dev/', '/client/' + version + '/')
    // Link previews don't run the client router. Use a spoiler-free description
    // for archive links and never interpolate URL parameters into the page.
    if (searchParams.get('view') === 'history') {
      const description = 'Who won in the comics? Look up Marvel and DC fights by character or issue, see how they ended and check the sources.'
      html = html
        .replace(/<title>[^<]+<\/title>/, '<title>Battle History · Versus Lab</title>')
        .replace(/(property="og:title"\s+content=")[^"]+"/, '$1Battle History · Versus Lab"')
        .replace(/((?:name="description"|property="og:description")\s+content=")[^"]+"/g, '$1' + description + '"')
    }
  }
  const shared = resource.type.startsWith('image/') || resource.type.startsWith('font/')
  const responseHeaders = {
    ...headers,
    'Cache-Control':
      client && version !== 'dev'
        ? 'public, max-age=31536000, immutable'
        : shared
          ? 'public, max-age=86400'
          : 'no-cache',
    'Content-Type': resource.type,
  }
  return new Response(request.method === 'HEAD' ? null : (html ?? resource.data), {
    headers: responseHeaders,
  })
}
