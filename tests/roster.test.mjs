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
import { filterRoster, filters, rankings, profile } from '../public/library.js'
import { matchURL } from '../public/ui.js'

const normal = { arena: 'neutral', prep: 'none' }
const founding =
  'Spectre|Beyonder|Phoenix|Anti-Monitor|Galactus|Mister Mxyzptlk|Parallax|Imperiex|Odin|Highfather|Sentry|Trigon|Eclipso|Darkseid|Thanos|Doomsday|Silver Surfer|Superman|Brainiac|Ultron|Nimrod|Apocalypse|Hulk|Shazam|Wonder Woman|Blue Marvel|Flash|Thor|Gladiator|Quasar|Martian Manhunter|Ronan|Ms. Marvel|Green Lantern|Aquaman|Nova'.split(
    '|'
  )
test('76 unique identities, slugs, files and complete profiles', async () => {
  assert.equal(roster.length, 76)
  assert.equal(lookup.size, roster.length)
  assert.equal(bySlug.size, roster.length)
  const hashes = new Set()
  for (const c of roster) {
    assert.ok(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(c.slug))
    assert.ok(c.id > 0 && Number.isInteger(c.id))
    for (const field of ['name', 'identity', 'version', 'reading', 'edge', 'limit', 'role'])
      assert.ok(c[field]?.length)
    assert.equal(c.stats.length, axes.length)
    assert.ok(c.stats.every((n) => Number.isInteger(n) && n >= 1 && n <= 10))
    assert.equal(c.abilities.length, 3)
    assert.ok(Number.isFinite(strengths[c.id]))
    const bytes = await readFile('public' + portrait(c))
    assert.equal(bytes.subarray(8, 12).toString(), 'WEBP')
    hashes.add(createHash('sha256').update(bytes).digest('hex'))
    const markup = profile(c)
    assert.ok(markup.includes(c.identity) && markup.includes(c.reading) && markup.includes(portrait(c)))
    assert.doesNotMatch(markup, /NaN|undefined|<script/)
  }
  assert.equal(hashes.size, 76)
})
test('the photographed list, tied ability rankings and both Carol Danvers eras', () => {
  const orig = rankings('original')
  assert.deepEqual(
    orig.map((row) => row.c.name),
    founding
  )
  assert.deepEqual(
    orig.map((row) => row.rank),
    Array.from({ length: 36 }, (_, i) => i + 1)
  )
  assert.equal(orig.filter((row) => row.c.publisher === 'DC').length, 18)
  for (const index in axes) {
    const sorted = rankings(index)
    for (const { c, rank } of sorted)
      assert.equal(rank, roster.filter((x) => x.stats[index] > c.stats[index]).length + 1)
  }
  const search = (s) => filterRoster({ ...filters(), search: s }).map((c) => c.id)
  assert.deepEqual(search('Bruce Banner'), [40])
  assert.deepEqual(search('Carol Danvers'), [32, 75])
  assert.deepEqual(search('Jonn Jonzz'), [37])
  assert.ok(search('Mjolnir').includes(2))
  assert.equal(filterRoster({ ...filters(), original: true }).length, 36)
  assert.equal(filterRoster(filters(), [1, 2]).length, 74)
})
test('25,650 pair and rules combinations are complete and order-independent', () => {
  let n = 0,
    changed = 0
  const revised = new Set()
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
          assert.doesNotMatch(p.reason + p.counter, /undefined|NaN|null/)
          if (a.original && b.original) {
            assert.ok(p.revised[a.id] > 0)
            assert.ok(p.revised[b.id] > 0)
            revised.add(p.revised[a.id])
            revised.add(p.revised[b.id])
          } else assert.equal(p.revised, null)
          winners.add(p.winner)
          n++
        }
      if (winners.size > 1) changed++
    }
  assert.equal(n, 25650)
  assert.ok(changed > 100)
  assert.equal(revised.size, 36)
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
  assert.deepEqual(pick(1, 2).revised, { 1: 18, 2: 19 })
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
