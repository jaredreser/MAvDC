import { readdir, stat } from 'node:fs/promises'
import { extname } from 'node:path'

const mimes = {
  '.js': 'text/javascript; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.avif': 'image/avif',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
}
export async function entries() {
  const list = await readdir('public', { recursive: true })
  const paths = {}
  for (const local of list.sort()) {
    if (!mimes[extname(local)]) continue
    if (!(await stat('public/' + local)).isFile()) continue
    paths['/' + local.replaceAll('\\', '/')] = 'public/' + local
  }
  return paths
}
export const typeOf = (f) => mimes[extname(f)]
