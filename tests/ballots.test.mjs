import test from 'node:test'
import assert from 'node:assert/strict'
import { openDatabase } from '../scripts/sqlite.mjs'
import { serve } from '../worker/index.js'

const root = 'https://example.test'
const pair = { a: 1, b: 2, arena: 'neutral', prep: 'none' }
function harness(t) {
  const db = openDatabase()
  t.after(() => db.close())
  async function post(key, body = pair, path = body.choice ? '/api/vote' : '/api/match', extras = {}) {
    const headers = { 'content-type': 'application/json', origin: root, ...extras }
    if (key) headers['oai-authenticated-user-id'] = key
    const r = await serve(new Request(root + path, { method: 'POST', headers, body: JSON.stringify(body) }), {
      DB: db,
    })
    return { status: r.status, data: await r.json(), cookie: r.headers.get('set-cookie') }
  }
  return { db, post }
}

test('no indication of either outcome until this reader has voted', async (t) => {
  const { post } = harness(t)
  const empty = await post('alice')
  assert.deepEqual(empty.data, { voted: false })
  const first = await post('alice', { ...pair, choice: 2 })
  assert.equal(first.status, 200)
  assert.equal(first.data.choice, 2)
  assert.deepEqual(first.data.others, { 1: 0, 2: 0 })
  assert.equal(first.data.ai.winner, 1)
  assert.match(first.data.ai.encounter[0], /JLA/)
  assert.deepEqual(await post('bob'), empty)
  assert.deepEqual(
    (await post('bob', { ...pair, voter: 'alice', voted: true, choice: 1 }, '/api/match')).data,
    empty.data
  )
  const second = await post('bob', { ...pair, a: 2, b: 1, choice: 1 })
  assert.deepEqual(second.data.others, { 1: 0, 2: 1 })
  assert.deepEqual(second.data.ai, first.data.ai)
  const refreshed = await post('alice')
  assert.deepEqual(refreshed.data.others, { 1: 1, 2: 0 })
  assert.equal(refreshed.data.choice, 2)
  assert.deepEqual((await post('third')).data, empty.data)
})
test('first-write wins on duplicate, concurrent and reversed ballots', async (t) => {
  const { db, post } = harness(t)
  const all = await Promise.all(
    Array.from({ length: 14 }, (_, i) => post('racing', { ...pair, choice: i % 2 ? 1 : 2 }))
  )
  assert.equal(new Set(all.map((x) => x.data.choice)).size, 1)
  assert.equal(db.prepare('SELECT COUNT(*) AS total FROM ballots').bind().first().total, 1)
  const flip = await post('racing', { ...pair, a: 2, b: 1, choice: 3 - all[0].data.choice })
  assert.deepEqual(flip.data, all[0].data)
  assert.deepEqual(flip.data.others, { 1: 0, 2: 0 })
  assert.equal(db.prepare('SELECT voter FROM ballots').bind().first().voter.length, 64)
})
test('new opponent, terrain, preparation and visitor all have clean ballots', async (t) => {
  const { post } = harness(t)
  await post('a', { ...pair, choice: 1 })
  for (const variation of [
    { arena: 'city' },
    { arena: 'ocean' },
    { prep: 'year' },
    { prep: 'week' },
    { a: 76 },
  ]) {
    assert.deepEqual((await post('a', { ...pair, ...variation })).data, { voted: false })
    assert.deepEqual((await post('a', { ...pair, ...variation, choice: 2 })).data.others, {
      [variation.a || 1]: 0,
      2: 0,
    })
  }
  assert.deepEqual((await post('b')).data, { voted: false })
  assert.deepEqual((await post('b', { ...pair, choice: 1 })).data.others, { 1: 1, 2: 0 })
})
test('guests use private first-party cookies and cannot claim a choice in the body', async (t) => {
  const { post } = harness(t)
  const a = await post(null)
  const b = await post(null)
  assert.match(a.cookie, /^__Host-vlab=.*HttpOnly; SameSite=Lax; Secure$/)
  assert.notEqual(a.cookie, b.cookie)
  const cookie = a.cookie.split(';')[0]
  const body = { ...pair, choice: 1 }
  assert.equal((await post(null, body)).status, 403)
  assert.equal((await post(null, body, '/api/vote', { cookie: '__Host-vlab=fake' })).status, 403)
  const cast = await post(null, body, '/api/vote', { cookie })
  assert.equal(cast.data.choice, 1)
  assert.deepEqual((await post(null, pair, '/api/match', { cookie })).data, cast.data)
  assert.deepEqual((await post(null, pair, '/api/match', { cookie: b.cookie.split(';')[0] })).data, {
    voted: false,
  })
  assert.deepEqual((await post('signed-in', pair, '/api/match', { cookie })).data, { voted: false })
})
test('anonymous voters including cookie-blocked mobile browsers see only their own results', async (t) => {
  const { post, db } = harness(t)
  const poll = { a: 199, b: 200, arena: 'ocean', prep: 'year' }
  const alice = { ...poll, guest: crypto.randomUUID() }
  const bob = { ...poll, guest: crypto.randomUUID() }
  const empty = await post(null, alice)
  assert.deepEqual(empty.data, { voted: false })
  const first = await post(null, { ...alice, choice: 199 })
  assert.deepEqual(first.data.others, { 199: 0, 200: 0 })
  assert.ok(first.data.ai.reason)
  assert.deepEqual((await post(null, bob)).data, { voted: false })
  const second = await post(null, { ...bob, choice: 200 })
  assert.deepEqual(second.data.others, { 199: 1, 200: 0 })
  const revisit = await post(null, { ...alice, a: 200, b: 199, choice: 200 })
  assert.deepEqual(revisit.data.others, { 199: 0, 200: 1 })
  assert.equal(revisit.data.choice, 199)
  const cookie = empty.cookie.split(';')[0]
  assert.deepEqual((await post(null, bob, '/api/match', { cookie })).data, revisit.data)
  assert.deepEqual((await post('signed', alice, '/api/match', { cookie })).data, { voted: false })
  assert.equal((await post(null, { ...poll, guest: 'not-a-valid-id', choice: 200 })).status, 403)
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM ballots').bind().first().n, 2)
  assert.ok(!JSON.stringify(first.data).includes(alice.guest))
  assert.deepEqual((await post(null, { ...bob, arena: 'city' })).data, { voted: false })
})
test('team matchups use the guest vote gate independently of member polls', async (t) => {
  const { post, db } = harness(t)
  const duel = { a: 2001, b: 2002, arena: 'city', prep: 'week' }
  const alice = crypto.randomUUID(),
    bob = crypto.randomUUID()
  const empty = { voted: false }
  assert.deepEqual((await post(null, { ...duel, guest: alice })).data, empty)
  const first = (await post(null, { ...duel, guest: alice, choice: 2001 })).data
  assert.equal(first.choice, 2001)
  assert.ok([2001, 2002].includes(first.ai.winner))
  assert.deepEqual(first.others, { 2001: 0, 2002: 0 })
  const other = { ...duel, guest: bob, a: 2002, b: 2001 }
  assert.deepEqual((await post(null, other)).data, empty)
  const second = (await post(null, { ...other, choice: 2002 })).data
  assert.deepEqual(second.others, { 2001: 1, 2002: 0 })
  assert.deepEqual(second.ai, first.ai)
  const repeated = (await post(null, { ...other, guest: alice, choice: 2002 })).data
  assert.equal(repeated.choice, 2001)
  assert.deepEqual(repeated.others, { 2001: 0, 2002: 1 })
  assert.deepEqual((await post(null, { ...other, prep: 'none' })).data, empty)
  assert.deepEqual((await post(null, { ...other, a: 1, b: 2 })).data, empty)
  assert.equal((await post(null, { ...other, choice: 1 })).status, 400)
  assert.equal((await post(null, { ...other, a: 1, choice: 1 })).status, 400)
  assert.equal((await post(null, { ...other, b: 2041 })).status, 400)
  assert.equal((await post(null, { ...other, a: 1001, b: 1002 })).status, 400)
  assert.equal(db.prepare('SELECT COUNT(*) AS n FROM ballots').bind().first().n, 2)
})
test('only valid ballots under same-origin conditions reach storage', async (t) => {
  const { db, post } = harness(t)
  for (const extra of [
    { a: 2 },
    { choice: 5 },
    { choice: '1' },
    { b: -1 },
    { a: 307 },
    { a: 2001 },
    { b: 2003 },
    { a: 2001, b: 2001 },
    { b: '2' },
    { arena: 'constructor' },
    { prep: '__proto__' },
    { arena: null },
    { prep: 'none ' },
  ]) {
    const r = await post('a', { ...pair, choice: 1, ...extra }, '/api/vote')
    assert.equal(r.status, 400)
  }
  const valid = { ...pair, choice: 1 }
  for (const [headers, status] of [
    [{ origin: 'https://other.test' }, 403],
    [{ 'content-type': 'text/plain' }, 415],
    [{ 'sec-fetch-site': 'cross-site' }, 403],
  ]) {
    assert.equal((await post('a', valid, '/api/vote', headers)).status, status)
  }
  assert.equal((await post('a', { ...valid, huge: 'e'.repeat(1200) })).status, 413)
  assert.equal((await post('a', valid, '/api/results')).status, 404)
  assert.equal((await serve(new Request(root + '/api/match'), { DB: db })).status, 405)
  assert.equal(db.prepare('SELECT COUNT(*) AS total FROM ballots').bind().first().total, 0)
})
test('missing DB provides a recoverable error, never synthetic results', async () => {
  const r = await serve(
    new Request(root + '/api/match', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(pair),
    }),
    {}
  )
  assert.equal(r.status, 503)
  assert.deepEqual(Object.keys(await r.json()), ['error'])
  assert.match(r.headers.get('cache-control'), /no-store/)
})
