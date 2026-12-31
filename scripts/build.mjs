// Produce a self-contained Worker ES module. Only files in the explicit public
// manifest can be requested. No development server, test data or disk bindings.
import { mkdir, readdir, readFile, writeFile, copyFile, rm } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { gzipSync } from 'node:zlib'
import { entries, typeOf } from './assets.mjs'
import { roster, portrait } from '../public/characters.js'
import { teamData } from '../public/team-data.js'

const modules = [
  'public/teams.js',
  'public/scenes.js',
  'worker/strengths.js',
  'worker/encounters.js',
  'worker/tactics.js',
  'worker/predict.js',
  'worker/team-predict.js',
  'worker/ballots.js',
  'worker/index.js',
]
const paths = await entries()
const files = {}
for (const [key, file] of Object.entries(paths)) {
  // Keep text as UTF-8. Base64 makes the repeated labels in the two
  // directories harder for gzip to compress, and costs an extra decode.
  const type = typeOf(file)
  const text = /^(text\/|application\/javascript)/.test(type)
  files[key] = [type, (await readFile(file)).toString(text ? 'utf8' : 'base64'), text]
}
// One revision for the complete set of browser modules. No copied bundles.
const clientRevision = createHash('sha256')
  .update(JSON.stringify(Object.entries(files).filter(([key]) => key.endsWith('.js'))))
  .digest('hex')
  .slice(0, 16)
// The browser assets already contain the complete profiles and ability
// tables. Give the voting worker only the fields its routes and model use.
const contenders = roster.map((c) => {
  const { id, slug, name, edge, tags, stats } = c
  return { id, slug, name, edge, tags, stats }
})
// The full team files, reading lists and palettes already ship as assets.
// Keep only the identifiers, matchup rules and verdict text on the server.
const squads = teamData.map(({ id, slug, stats, terrain, attacks, risks, gamePlan, setup, limit }) =>
  ({ id, slug, stats, terrain, attacks, risks, gamePlan, setup, limit })
)
// Embed the same self-contained portrait resolver once. Storing 400 copies
// of the asset paths would leave little space for the history archive.
let code = `
const roster = ${JSON.stringify(contenders)}
const teamData = ${JSON.stringify(squads)}
const lookup = new Map(roster.map(c => [c.id, c]))
const bySlug = new Map(roster.map(c => [c.slug, c]))
const portrait = ${portrait.toString()}
`
for (const file of modules) {
  // Server modules use relative named imports and named declarations only.
  const original = await readFile(file, 'utf8')
  const source = original.replace(/^import \{[^}]+\} from '[^']+';?\s*$/gm, '').replace(/^export /gm, '')
  if (/^import /m.test(source)) throw Error('Cannot bundle ' + file)
  code += '\n// ' + file + '\n' + source + '\n'
}
code += '\nconst staticFiles = ' + JSON.stringify(files) + '\n'
code += `
function getAsset(key){
  if(!Object.hasOwn(staticFiles,key))return null
  const [type,encoded,text]=staticFiles[key]
  if(text)return {type,data:new TextEncoder().encode(encoded)}
  if(Uint8Array.fromBase64)return {type,data:Uint8Array.fromBase64(encoded)}
  const raw=atob(encoded)
  const data=new Uint8Array(raw.length)
  for(let i=0;i<data.length;i++)data[i]=raw.charCodeAt(i)
  return {type,data}
}
export default {
  fetch(request,env){return serve(request,env,getAsset,"${clientRevision}")}
}
`
const size = gzipSync(code).byteLength
const limit = 10 * 1024 * 1024
if (size >= limit) throw Error('Deployable bundle exceeds 10 MiB compressed by ' + (size - limit) + ' bytes.')
await rm('dist', { force: true, recursive: true })
for (const dir of ['dist/.openai', 'dist/server', 'dist/drizzle']) await mkdir(dir, { recursive: true })
await copyFile('.openai/hosting.json', 'dist/.openai/hosting.json')
for (const f of (await readdir('drizzle')).filter((f) => f.endsWith('.sql')))
  await copyFile('drizzle/' + f, 'dist/drizzle/' + f)
await writeFile('dist/server/index.js', code)
console.log(Object.keys(files).length + ' assets • ' + (size / (1024 * 1024)).toFixed(2) + ' MiB compressed')
