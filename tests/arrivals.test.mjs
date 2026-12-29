import { test } from 'node:test'
import assert from 'node:assert/strict'
import { arrivals, previousArrivals } from '../public/arrivals.js'
import { lookup } from '../public/characters.js'
import { filters, filterRoster, profile, rankings, library } from '../public/library.js'
import { findSlug, representatives } from '../public/teams.js'
import { matchURL } from '../public/ui.js'
import { forecast } from '../worker/predict.js'

test('the latest edition contains 22 per publisher and a working cross-publisher challenge for each', () => {
  const recent = { ...filters(), edition: 'recent' }
  assert.equal(arrivals.size, 44)
  const cards = filterRoster(recent)
  assert.deepEqual(cards.map((c) => c.id), [...arrivals.keys()])
  const scene = { arena: 'city', prep: 'week' }
  const read = new Set()
  for (const publisher of ['Marvel', 'DC']) {
    const additions = filterRoster({ ...recent, publisher })
    assert.equal(additions.length, 22)
    const league = rankings(publisher, 'wins', scene)
    for (const c of additions) {
      const { rival, question } = arrivals.get(c.id)
      const b = lookup.get(rival)
      assert.notEqual(b.publisher, c.publisher)
      assert.ok(question.endsWith('?'))
      assert.ok(league.some((row) => row.c === c && row.possible === 174))
      assert.ok(!read.has(c.sourceURL))
      read.add(c.sourceURL)
      const html = profile(c, scene)
      assert.ok(html.includes(question))
      assert.ok(html.includes('href="' + matchURL(c, b, scene) + '"'))
      assert.ok(!html.includes(forecast(c, b, scene).reason))
      assert.ok(!filterRoster(recent, [c.id]).includes(c))
    }
  }
})

test('the family is searchable and visible in order on its team file', () => {
  const family = ['Mister Fantastic', 'Invisible Woman', 'Human Torch', 'The Thing']
  const team = findSlug('fantastic-four')
  const founders = representatives(team)
  assert.deepEqual(founders.map((c) => c.name), family)
  const find = (search) => filterRoster({ ...filters(), search })
  assert.deepEqual(new Set(find('Fantastic Four')), new Set(founders))
  for (const [i, term] of ['Reed Richards', 'Sue Storm', 'Johnny Storm', 'Ben Grimm'].entries()) {
    assert.ok(find(term).includes(founders[i]))
  }
  assert.ok(find('Mr Fantastic').includes(founders[0]))
  assert.ok(find('Invisible Girl').includes(founders[1]))
  assert.deepEqual(filterRoster({ ...filters(), edition: 'previous' }).slice(0, 4), founders)
})

test('specific new counters, preparation and terrain affect the forecast', () => {
  const duel = (a, b, prep = 'none', arena = 'neutral') => forecast(lookup.get(a), lookup.get(b), { arena, prep })
  assert.equal(duel(257, 187).winner, 187)
  assert.equal(duel(257, 187, 'week').winner, 257)
  assert.equal(duel(262, 11).winner, 262)
  assert.equal(duel(262, 11, 'year').winner, 11)
  assert.match(duel(262, 11, 'year').reason, /sonic/)
  assert.equal(duel(297, 207).winner, 207)
  assert.equal(duel(297, 207, 'none', 'ocean').winner, 297)
})

test('switching editions offers a route back and preserves matchup conditions', () => {
  const scene = { arena: 'city', prep: 'week' }
  for (const edition of ['all', 'original', 'recent', 'previous', 'founders']) {
    const html = library(false, { ...filters(), edition }, scene)
    const link = html.match(/class="new-link" data-duel href="([^"]+)"/)
    assert.ok(link)
    const query = new URL(link[1], 'https://example.org').searchParams
    assert.equal(query.get('edition'), ['all', 'original'].includes(edition) ? 'recent' : null)
    assert.equal(query.get('view'), 'characters')
    assert.equal(query.get('arena'), scene.arena)
    assert.equal(query.get('prep'), scene.prep)
  }
})

test('catalog displays each portrayal once and keeps all earlier challenges reachable', () => {
  const full = filterRoster(filters())
  assert.deepEqual(new Set(full.map((c) => c.id)), new Set(lookup.keys()))
  assert.equal(full.length, lookup.size)
  const older = filterRoster({ ...filters(), edition: 'previous' })
  assert.deepEqual(older.map((c) => c.id), [...previousArrivals.keys()])
  const scene = { arena: 'ocean', prep: 'year' }
  assert.equal(older.length, 50)
  for (const c of older) {
    const { rival, question } = previousArrivals.get(c.id)
    assert.ok(!arrivals.has(c.id))
    assert.ok(profile(c, scene).includes(question))
    assert.ok(profile(c, scene).includes(matchURL(c, lookup.get(rival), scene)))
  }
})

test('the two new scientists and the seven League founders are searchable by identity', () => {
  const find = (search) => filterRoster({ ...filters(), search }).map((c) => c.id)
  for (const term of ['MODOK', 'M.O.D.O.K.', 'George Tarleton']) assert.deepEqual(find(term), [324])
  for (const term of ['The Leader', 'Samuel Sterns']) assert.deepEqual(find(term), [316])
  assert.deepEqual(find('Kate Bishop'), [])
  assert.deepEqual(find('Yelena Belova'), [])
  const founders = filterRoster({ ...filters(), edition: 'founders' })
  assert.deepEqual(founders.map((c) => c.id), [1, 11, 3, 330, 346, 15, 37])
  assert.deepEqual(new Set(find('Justice League founders')), new Set(founders.map((c) => c.id)))
  assert.equal(filterRoster({ ...filters('Marvel'), edition: 'founders' }).length, 0)
  assert.deepEqual(find('Barry Allen'), [330])
  assert.deepEqual(find('Wally West'), [13])
  assert.deepEqual(new Set(find('Hal Jordan').map((id) => lookup.get(id).name)), new Set(['Hal Jordan', 'Parallax']))
  assert.ok(representatives(findSlug('justice-league')).includes(lookup.get(13)))
  assert.deepEqual(representatives(findSlug('green-lantern-corps')).map((c) => c.id), [346, 7, 348])
})

test('new specialists have distinct counters on neutral ground, in a city and in open water', () => {
  const duel = (x, y, arena = 'neutral', prep = 'none') =>
    forecast(lookup.get(x), lookup.get(y), { arena, prep })
  assert.match(duel(332, 334).reason, /Kryptonite/)
  assert.doesNotMatch(duel(332, 87).counter, /Kryptonite/)
  assert.match(duel(311, 283).reason, /combination/)
  assert.equal(duel(317, 310).winner, 310)
  assert.equal(duel(317, 310, 'city').winner, 317)
  assert.match(duel(317, 310, 'city').reason, /power grid/)
  assert.equal(duel(318, 340).winner, 318)
  assert.equal(duel(318, 340, 'ocean').winner, 340)
  assert.equal(duel(324, 288).winner, 288)
  assert.equal(duel(324, 288, 'neutral', 'week').winner, 324)
})
