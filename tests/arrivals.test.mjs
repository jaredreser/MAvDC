import { test } from 'node:test'
import assert from 'node:assert/strict'
import { arrivals } from '../public/arrivals.js'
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
      assert.ok(league.some((row) => row.c === c && row.possible === 152))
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
  assert.deepEqual(filterRoster({ ...filters(), edition: 'recent' }).slice(0, 4), founders)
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
  for (const edition of ['all', 'original', 'recent']) {
    const html = library(false, { ...filters(), edition }, scene)
    const link = html.match(/class="new-link" data-duel href="([^"]+)"/)
    assert.ok(link)
    const query = new URL(link[1], 'https://example.org').searchParams
    assert.equal(query.get('edition'), edition === 'recent' ? null : 'recent')
    assert.equal(query.get('view'), 'characters')
    assert.equal(query.get('arena'), scene.arena)
    assert.equal(query.get('prep'), scene.prep)
  }
})
