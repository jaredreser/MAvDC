import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { roster, axes, lookup, bySlug, portrait } from '../public/characters.js'
import { arenas, prepTimes } from '../public/scenes.js'
import { forecast } from '../worker/predict.js'
import { encounters } from '../worker/encounters.js'
import { strengths } from '../worker/strengths.js'
import { matchup, result } from '../public/arena.js'
import { filterRoster, filters, rankings, profile, library } from '../public/library.js'
import { matchURL } from '../public/ui.js'

const normal = { arena: 'neutral', prep: 'none' }
test('400 unique identities, slugs, files and complete profiles', async () => {
  assert.equal(roster.length, 400)
  assert.equal(lookup.size, roster.length)
  assert.equal(bySlug.size, roster.length)
  const hashes = new Set()
  for (const c of roster) {
    assert.ok(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.slug))
    assert.ok(c.id > 0 && Number.isInteger(c.id))
    for (const field of [
      'name',
      'identity',
      'version',
      'reading',
      'edge',
      'limit',
      'role',
      'bio',
      'powers',
      'sourceURL',
      'sourceTitle',
    ])
      assert.ok(c[field]?.length)
    assert.ok(c.bio.length >= 60 && c.bio.length < 340, c.slug + ': biography')
    assert.ok(c.powers.length >= 60 && c.powers.length < 340, c.slug + ': powers')
    assert.equal(new URL(c.sourceURL).protocol, 'https:')
    assert.equal(typeof c.original, 'boolean')
    assert.equal(c.stats.length, axes.length)
    assert.ok(c.stats.every((n) => Number.isInteger(n) && n >= 1 && n <= 10))
    assert.equal(c.abilities.length, 3)
    assert.ok(Number.isFinite(strengths[c.id]))
    const bytes = await readFile('public' + portrait(c))
    assert.equal(bytes.subarray(8, 12).toString(), 'avif')
    hashes.add(createHash('sha256').update(bytes).digest('hex'))
    const markup = profile(c)
    assert.ok(markup.includes(c.identity) && markup.includes(c.reading) && markup.includes(portrait(c)))
    assert.ok(markup.includes(c.bio) && markup.includes(c.powers))
    assert.ok(markup.includes('rel="noopener noreferrer"'))
    assert.doesNotMatch(markup, /NaN|undefined|<script/)
  }
  assert.equal(hashes.size, 400)
})
test('each 200-character chart and every ability ranking stays within its own publisher', async () => {
  const index = await readFile('public/index.html', 'utf8')
  for (const p of ['Marvel', 'DC']) {
    assert.ok(index.includes('publisher=' + p.toLowerCase()))
    const series = roster.filter((c) => c.publisher === p)
    const sorted = rankings(p)
    assert.equal(sorted.length, 200)
    assert.equal(sorted.filter(({ c }) => c.original).length, 18)
    assert.deepEqual(
      sorted.map(({ rank }) => rank),
      Array.from({ length: 200 }, (_, i) => i + 1)
    )
    assert.ok(sorted.every(({ c, rank }) => c.publisher === p && c.rank === rank))
    const page = library(true, filters(p))
    assert.doesNotMatch(page, /All publishers|value="original"|value="all">All publishers/)
    for (const i in axes) {
      const entries = rankings(p, 'stat-' + i)
      assert.equal(entries.length, 200)
      assert.deepEqual(new Set(entries.map((e) => e.c)), new Set(series))
      for (const [index, { c, rank }] of entries.entries()) {
        assert.equal(c.publisher, p)
        assert.equal(rank, index + 1)
        assert.equal(c.abilityRanks[i], rank)
        if (index) assert.ok(c.stats[i] <= entries[index - 1].c.stats[i])
      }
    }
  }
  for (const p of ['all', 'original', '__proto__', 'toString', 'combined', '', null, undefined])
    assert.deepEqual(rankings(p), [])
  for (const key of ['original', 'combined', 'all', '__proto__', 'toString'])
    assert.deepEqual(rankings('DC', key), [])
})
test('the unranked gallery covers both Carol Danvers eras and the original 36', () => {
  const search = (s) => filterRoster({ ...filters(), search: s }).map((c) => c.id)
  assert.deepEqual(search('Bruce Banner'), [40])
  assert.deepEqual(search('Carol Danvers'), [32, 75])
  assert.ok(search('Max Eisenhardt').includes(6))
  assert.ok(search('Specter').includes(57))
  assert.ok(search('Kyle Rayner').includes(127))
  assert.ok(search('Franklin').includes(86))
  assert.deepEqual(search('Jonn Jonzz'), [37])
  assert.ok(search('Mjolnir').includes(2))
  assert.equal(filterRoster({ ...filters(), original: true }).length, 36)
  assert.equal(filterRoster(filters(), [1, 2]).length, 398)
})
test('718,200 pair and rules combinations are complete and order-independent', () => {
  let n = 0,
    changed = 0
  for (const a of roster)
    for (const b of roster) {
      if (a.id >= b.id) continue
      const winners = new Set()
      for (const arena in arenas)
        for (const prep in prepTimes) {
          const scene = { arena, prep }
          const p = forecast(a, b, scene)
          assert.deepEqual(p, forecast(b, a, scene))
          assert.ok(p.winner === a.id || p.winner === b.id)
          assert.ok(p.reason && p.counter && p.margin)
          assert.doesNotMatch(p.reason + p.counter, /\b(?:undefined|NaN|null)\b/)
          assert.ok(!('revised' in p || 'overall' in p || 'ranks' in p))
          winners.add(p.winner)
          n++
        }
      if (winners.size > 1) changed++
    }
  assert.equal(n, 718200)
  assert.ok(changed > 100)
})
test('specific counters and preparation can reverse a pick', () => {
  const pick = (a, b, prep = 'none', arena = 'neutral') =>
    forecast(lookup.get(a), lookup.get(b), { arena, prep })
  assert.equal(pick(1, 11).winner, 1)
  assert.equal(pick(1, 11, 'year').winner, 11)
  assert.equal(pick(2, 54).winner, 2)
  assert.equal(pick(2, 54, 'year').winner, 54)
  assert.equal(pick(6, 8).winner, 6)
  assert.match(pick(6, 8).reason, /adamantium/)
  assert.equal(pick(1, 2).winner, 1)
  assert.equal(pick(78, 82).winner, 78)
  assert.equal(pick(13, 40).winner, 13)
  assert.equal(pick(86, 60).winner, 86)
  assert.ok(!('revised' in pick(1, 2)))
  assert.equal(pick(57, 62).winner, 62)
  assert.equal(pick(51, 52).winner, 52)
  assert.equal(pick(51, 52, 'year').winner, 51)
})
test('match screens keep the verdict separate and links preserve the rules only', () => {
  for (const [key, note] of Object.entries(encounters)) {
    const [a, b] = key.split('-').map((id) => lookup.get(Number(id)))
    assert.ok(a && b && a.id < b.id)
    const scene = { ...normal, arena: 'ocean', prep: 'week' }
    const before = matchup({ a, b, scene })
    const after = result(
      { a, b, scene },
      { choice: b.id, ai: forecast(a, b, scene), others: { [a.id]: 1, [b.id]: 2 } }
    )
    assert.equal(before.includes(note[0]), false)
    assert.doesNotMatch(before, /class="winner"|class="fan-count"|class="reading"|class="my-pick"/)
    assert.equal(before.match(/data-action="vote"/g).length, 2)
    assert.ok(after.includes(note[0]) && after.includes('33%') && after.includes('67%'))
    assert.ok(!after.includes('data-action="vote"'))
    const u = new URL(matchURL(a, b, scene), 'https://example.test')
    assert.deepEqual(Object.fromEntries(u.searchParams), { a: a.slug, b: b.slug, ...scene })
  }
})
