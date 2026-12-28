import { createServer } from 'node:http'
import { mkdir, readFile } from 'node:fs/promises'
import { Readable } from 'node:stream'
import { serve } from '../worker/index.js'
import { entries, typeOf } from './assets.mjs'
import { openDatabase } from './sqlite.mjs'

const arg = (name, fallback) => {
  const i = process.argv.indexOf('--' + name)
  const eq = process.argv.find((v) => v.startsWith('--' + name + '='))
  return (
    eq?.split('=')[1] ||
    (i !== -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith('--')
      ? process.argv[i + 1]
      : fallback)
  )
}
const port = Number(arg('port', process.env.PORT || 4173))
const host = arg('host', process.env.HOST || '127.0.0.1')
await mkdir('.sites-runtime', { recursive: true })
const DB = openDatabase('.sites-runtime/development.sqlite')
const paths = await entries()
async function asset(key) {
  if (!Object.hasOwn(paths, key)) return null
  const file = paths[key]
  return { type: typeOf(file), data: await readFile(file) }
}

const server = createServer(async (req, res) => {
  try {
    const headers = new Headers()
    for (const [name, value] of Object.entries(req.headers)) {
      // The local development server has no authenticated identity provider.
      if (!name.startsWith('oai-authenticated-') && value != null) headers.set(name, String(value))
    }
    const protocol = headers.get('x-forwarded-proto')?.split(',')[0] === 'https' ? 'https' : 'http'
    const origin =
      protocol + '://' + (headers.get('x-forwarded-host')?.split(',')[0] || headers.get('host'))
    const init = { method: req.method, headers }
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      init.body = Readable.toWeb(req)
      init.duplex = 'half'
    }
    const request = new Request(new URL(req.url, origin), init)
    const result = await serve(request, { DB }, asset)
    res.writeHead(result.status, { ...Object.fromEntries(result.headers), 'cache-control': 'no-store' })
    res.end(Buffer.from(await result.arrayBuffer()))
  } catch {
    if (!res.headersSent) res.writeHead(500, { 'content-type': 'text/plain' })
    res.end('Local server error')
  }
})
server.listen(port, host, () => console.log('Versus Lab listening at http://' + host + ':' + port))
process.on('SIGTERM', () => server.close(() => DB.close()))
