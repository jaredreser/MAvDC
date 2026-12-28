import { handlePoll } from './ballots.js'

const headers = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'microphone=(), camera=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'",
}
export async function serve(request, env, readAsset) {
  const { pathname } = new URL(request.url)
  if (pathname.startsWith('/api/')) return handlePoll(request, env.DB)
  if (!['GET', 'HEAD'].includes(request.method)) return new Response('Method not allowed', { status: 405 })
  const key = pathname === '/' ? '/index.html' : pathname
  const resource = await readAsset(key)
  if (!resource) return new Response('Not found', { status: 404 })
  const shared = resource.type.startsWith('image/') || resource.type.startsWith('font/')
  const responseHeaders = {
    ...headers,
    'Cache-Control': shared ? 'public, max-age=86400' : 'no-cache',
    'Content-Type': resource.type,
  }
  return new Response(request.method === 'HEAD' ? null : resource.data, { headers: responseHeaders })
}
