// Exercise the packaged Worker, with an isolated in-memory database.
// The validator runs without an HTTP listener or an external service.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import app from '../dist/server/index.js'
import { entries, typeOf } from './assets.mjs'
import { openDatabase } from './sqlite.mjs'
import { forecast } from '../worker/predict.js'
import { teamForecast } from '../worker/team-predict.js'
import { teams, teamLookup } from '../public/teams.js'
import { arrivals } from '../public/arrivals.js'
import { lookup, roster, portrait } from '../public/characters.js'

const url = 'https://app.example'
const DB = openDatabase()
const manifest = await entries()
const get = (path) => app.fetch(new Request(url + path), { DB })
assert.deepEqual(
  JSON.parse(await readFile('dist/.openai/hosting.json', 'utf8')),
  JSON.parse(await readFile('.openai/hosting.json', 'utf8'))
)
assert.deepEqual(await readFile('dist/drizzle/0000_ballots.sql'), await readFile('drizzle/0000_ballots.sql'))
assert.equal((await get('/?a=storm&b=thor')).status, 200)
const html = await (await get('/')).text()
assert.match(html, /data-page="history">Battle History/)
const archive = await (await get('/?view=history&series=1996')).text()
assert.equal(await (await get('/?view=history&fight=superman-thor')).text(), archive)
assert.equal(await (await get('/?view=history&fight=%3Cunsafe%3E')).text(), archive)
assert.match(archive, /<title>Battle History · Versus Lab<\/title>/)
assert.match(archive, /property="og:title" content="Battle History · Versus Lab"/)
assert.equal((archive.match(/Who won in the comics\?/g) || []).length, 2)
assert.equal(archive.split('<body>')[1], html.split('<body>')[1])
const revision = html.match(/href="\/client\/([0-9a-f]{16})\/app\.js" id="entry"/)?.[1]
assert.ok(revision, 'The release is missing a versioned entry')
assert.equal(await (await get('/?view=psychology&section=intelligence&by=deduction')).text(), html)
assert.equal(await (await get('/?view=psychology&section=dsm&character=green-goblin')).text(), html)
for (const name of [
  'history', 'battle-data', 'psychology', 'mind-links', 'mind-profiles', 'mind-references',
  'mind-conditions', 'condition-view', 'mind-rankings', 'mind-art',
])
  assert.equal((await get('/client/' + revision + '/' + name + '.js')).status, 200, name)
assert.equal((await get('/client/' + revision + '/mind-stories.js')).status, 404)
const oldScript = await get('/client/stale/ui.js')
assert.equal(oldScript.status, 409)
assert.equal(oldScript.headers.get('cache-control'), 'no-store')
assert.equal((await get('/client/' + revision + '/team-predict.js')).status, 404)
for (const c of roster) {
  const file = manifest[portrait(c)]
  assert.ok(file)
  const r = await get(`/faces/${c.id}.avif`)
  assert.equal(r.status, 200)
  assert.equal(r.headers.get('content-type'), 'image/avif')
  assert.ok(Buffer.from(await r.arrayBuffer()).equals(await readFile(file)), 'Wrong quiz face ' + c.id)
}
for (const [key, path] of Object.entries(manifest)) {
  const r = await get(key)
  assert.equal(r.status, 200, key)
  assert.equal(r.headers.get('content-type'), typeOf(path))
  const original = await readFile(path)
  const expected = path.endsWith('.html')
    ? Buffer.from(original.toString().replaceAll('/client/dev/', '/client/' + revision + '/'))
    : original
  if (path.endsWith('.js')) {
    const module = await get('/client/' + revision + key)
    assert.equal(module.status, 200)
    assert.match(module.headers.get('cache-control'), /immutable/)
    assert.ok(Buffer.from(await module.arrayBuffer()).equals(original), 'Versioned file mismatch ' + key)
  }
  assert.ok(Buffer.from(await r.arrayBuffer()).equals(expected), 'File mismatch ' + key)
  if (path.endsWith('.js') || path.endsWith('.html')) {
    const text = original.toString()
    assert.doesNotMatch(text, /const strengths|function forecast|revisedOrder|INSERT INTO ballots/)
    for (const m of text.matchAll(
      /(?:src="|href="|from ')([./][a-z0-9_\-./]+\.(?:js|css|woff2|webp|avif|png))["']/gi
    )) {
      const file = new URL(m[1], url).pathname.replace('/client/dev/', '/')
      assert.ok(Object.hasOwn(manifest, file), file + ' is missing')
    }
  }
}
for (const path of [
  '/private/master.json',
  '/master.csv',
  '/faces/0.avif',
  '/faces/401.avif',
  '/faces/001.avif',
  '/faces/constructor.avif',
  '/faces/1.js',
  '/api/rankings',
  '/.openai/hosting.json',
  '/worker/predict.js',
  '/worker/tactics.js',
  '/worker/team-predict.js',
  '/worker/strengths.js',
  '/.sites-runtime/development.sqlite',
  '/drizzle/0000_ballots.sql',
  '/server/index.js',
  '/.git/config',
  '/package.json',
  '/constructor',
  '/__proto__',
]) {
  assert.equal((await get(path)).status, path.startsWith('/api/') ? 405 : 404, path)
}
async function play(id, choice) {
  const request = new Request(url + (choice ? '/api/vote' : '/api/match'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'oai-authenticated-user-id': id, Origin: url },
    body: JSON.stringify({ a: 1, b: 2, arena: 'neutral', prep: 'none', choice }),
  })
  const r = await app.fetch(request, { DB })
  assert.equal(r.status, 200)
  return r.json()
}
assert.deepEqual(await play('one'), { voted: false })
const mine = await play('one', 2)
assert.equal(mine.choice, 2)
assert.deepEqual(mine.others, { 1: 0, 2: 0 })
assert.equal(mine.ai.winner, 1)
assert.ok(mine.ai.reason)
assert.deepEqual(await play('two'), { voted: false })
assert.deepEqual((await play('two', 1)).others, { 1: 0, 2: 1 })
assert.deepEqual((await play('one')).others, { 1: 1, 2: 0 })
// Exercise the actual bundled guest path with no account or cookies. These
// checks use the isolated database, never a ballot on the public site.
async function guestBallot(guest, choice, a = 200, b = 196) {
  const path = choice ? '/api/vote' : '/api/match'
  const response = await app.fetch(
    new Request(url + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Origin: url },
      body: JSON.stringify({ a, b, arena: 'city', prep: 'week', guest, choice }),
    }),
    { DB }
  )
  assert.equal(response.status, 200)
  assert.match(response.headers.get('cache-control'), /no-store/)
  return response.json()
}
const left = crypto.randomUUID()
const right = crypto.randomUUID()
assert.deepEqual(await guestBallot(left), { voted: false })
assert.equal((await guestBallot(left, 200)).choice, 200)
assert.deepEqual(await guestBallot(right), { voted: false })
assert.deepEqual((await guestBallot(right, 196)).others, { 196: 0, 200: 1 })
const again = await guestBallot(left, 196)
assert.deepEqual(again.others, { 196: 1, 200: 0 })
assert.equal(again.choice, 200)
assert.ok(again.ai.reason && !('revised' in again.ai))
for (const [a, b] of [
  ...teams.map(({ id }, i) => [id, teams[(i + 1) % teams.length].id]),
  [181, 38],
  [188, 15],
  [256, 165],
  [257, 187],
  [258, 7],
  [259, 135],
  [260, 255],
  [306, 52],
  [307, 329],
  [316, 43],
  [324, 288],
  [328, 350],
  [225, 201],
  ...Array.from(arrivals, ([id, { rival }]) => [id, rival]).filter(([id, rival]) => id < rival || arrivals.get(rival)?.rival !== id),
]) {
  assert.deepEqual(await guestBallot(left, undefined, a, b), { voted: false })
  const receipt = await guestBallot(left, a, a, b)
  assert.equal(receipt.choice, a)
  assert.deepEqual(receipt.others, { [a]: 0, [b]: 0 })
  assert.ok([a, b].includes(receipt.ai.winner))
  assert.ok(receipt.ai.reason && receipt.ai.counter)
  if (lookup.has(a)) {
    const source = forecast(lookup.get(a), lookup.get(b), { arena: 'city', prep: 'week' })
    assert.deepEqual(receipt.ai, source, 'Packaged forecast diverged for ' + a + ' and ' + b)
  } else {
    const source = teamForecast(teamLookup.get(a), teamLookup.get(b), { arena: 'city', prep: 'week' })
    assert.deepEqual(receipt.ai, source, 'Packaged team forecast diverged for ' + a + ' and ' + b)
  }
  assert.deepEqual(await guestBallot(right, undefined, b, a), { voted: false })
  const opposite = await guestBallot(right, b, b, a)
  assert.deepEqual(opposite.ai, receipt.ai)
  assert.deepEqual(opposite.others, { [a]: 1, [b]: 0 })
}
DB.close()
console.log(
  'Verified ' +
    Object.keys(manifest).length +
    ' files byte for byte, private routes, migration, two guests and two signed-in readers.'
)
