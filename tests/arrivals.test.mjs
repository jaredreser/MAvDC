import { test } from 'node:test'
import assert from 'node:assert/strict'
import { arrivals, priorArrivals, previousArrivals } from '../public/arrivals.js'
import { lookup } from '../public/characters.js'
import { filters, filterRoster, profile, rankings, library } from '../public/library.js'
import { findSlug, representatives } from '../public/teams.js'
import { matchURL } from '../public/ui.js'
import { forecast } from '../worker/predict.js'

test('the latest edition contains 25 per publisher and a working cross-publisher challenge for each', () => {
  const recent = { ...filters(), edition: 'recent' }
  assert.equal(arrivals.size, 50)
  const cards = filterRoster(recent)
  assert.deepEqual(cards.map((c) => c.id), [...arrivals.keys()])
  const scene = { arena: 'city', prep: 'week' }
  const read = new Set()
  for (const publisher of ['Marvel', 'DC']) {
    const additions = filterRoster({ ...recent, publisher })
    assert.equal(additions.length, 25)
    const league = rankings(publisher, 'wins', scene)
    for (const c of additions) {
      const { rival, question } = arrivals.get(c.id)
      const b = lookup.get(rival)
      assert.notEqual(b.publisher, c.publisher)
      assert.ok(question.endsWith('?'))
      assert.ok(league.some((row) => row.c === c && row.possible === 199))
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
  assert.deepEqual(find('Fantastic Four').filter((c) => founders.includes(c)), founders)
  assert.ok(find('Fantastic Four').includes(lookup.get(354)))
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
  for (const edition of ['all', 'original', 'recent', 'minds', 'prior', 'previous', 'founders']) {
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
  const scene = { arena: 'ocean', prep: 'year' }
  for (const [edition, entries, size] of [['previous', previousArrivals, 50], ['prior', priorArrivals, 44]]) {
    const older = filterRoster({ ...filters(), edition })
    assert.deepEqual(older.map((c) => c.id), [...entries.keys()])
    assert.equal(older.length, size)
    for (const c of older) {
      const { rival, question } = entries.get(c.id)
      assert.ok(!arrivals.has(c.id))
      assert.ok(profile(c, scene).includes(question))
      assert.ok(profile(c, scene).includes(matchURL(c, lookup.get(rival), scene)))
    }
  }
})

test('Great minds is a reading list with 15 profiles from each publisher and individual rank links', () => {
  const group = { ...filters(), edition: 'minds' }
  const minds = filterRoster(group)
  assert.equal(minds.length, 30)
  assert.ok(minds.every((c) => arrivals.has(c.id)))
  for (const publisher of ['Marvel', 'DC']) {
    const half = filterRoster({ ...group, publisher })
    assert.equal(half.length, 15)
    const rows = rankings(publisher, 'stat-5')
    for (const c of half) {
      assert.equal(rows[c.abilityRanks[5] - 1].c, c)
      assert.ok(profile(c).includes('by=intelligence#rank-' + c.id))
    }
  }
  assert.deepEqual(minds, minds.toSorted((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true })))
  assert.equal(lookup.get(376).abilityRanks[5], 3)
  assert.equal(lookup.get(351).abilityRanks[5], 6)
  assert.equal(lookup.get(353).abilityRanks[5], 9)
  assert.equal(lookup.get(354).abilityRanks[5], 10)
})

test('display names lead the results while aliases and related portrayals stay searchable', () => {
  const search = (search) => filterRoster({ ...filters(), search }).map((c) => c.id)
  for (const c of lookup.values()) assert.equal(search(c.name)[0], c.id, c.name)
  assert.ok(!search('Ice').includes(1)) // Justice League
  assert.ok(search('Ice').includes(156)) // Iceman
  assert.deepEqual(search('Ant-Man'), [263, 357])
  assert.deepEqual(search('Nathaniel Richards'), [360, 308])
  assert.deepEqual(search('Reed Richards').slice(0, 2), [257, 351])
  for (const [term, id] of [['Vril Dox', 379], ['Querl Dox', 376], ['TO Morrow', 385], ['The Atom', 383],
    ['Jay Garrick', 392], ['Blue Beetle', 390], ['Ozymandias', 380], ['David Alleyne', 364]])
    assert.ok(search(term).includes(id), term)
})

test('new team portraits belong to the documented era of the team', () => {
  const additions = {
    avengers: [366],
    'justice-society': [392, 393],
    'legion-of-super-heroes': [376],
    'doom-patrol': [388],
    quintessence: [378],
  }
  for (const [slug, ids] of Object.entries(additions)) {
    const team = findSlug(slug)
    assert.deepEqual(representatives(team).filter((c) => arrivals.has(c.id)).map((c) => c.id), ids)
  }
  assert.ok(!representatives(findSlug('guardians-of-the-galaxy')).includes(lookup.get(372)))
})

test('preparation changes the duel of the Thinkers and terrain changes what Ice can do', () => {
  const duel = (a, b, prep = 'none', arena = 'neutral') =>
    forecast(lookup.get(a), lookup.get(b), { arena, prep })
  assert.equal(duel(359, 389).winner, 389)
  assert.equal(duel(359, 389, 'year').winner, 359)
  assert.match(duel(359, 389, 'year').reason, /second trap/)
  assert.equal(duel(376, 51).winner, 51)
  assert.equal(duel(376, 51, 'week').winner, 376)
  assert.match(duel(376, 51, 'week').reason, /belt/)
  assert.equal(duel(373, 400, 'year').winner, 373)
  const ocean = duel(373, 400, 'year', 'ocean')
  assert.equal(ocean.winner, 400)
  assert.match(ocean.reason, /freeze the surface/)
  assert.match(duel(367, 121, 'none', 'city').reason, /Buildings/)
})

test('the two gamma scientists and the seven League founders are searchable by identity', () => {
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
