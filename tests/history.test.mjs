import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { lookup } from '../public/characters.js'
import { battleURL } from '../public/ui.js'
import { battles, historyFilter, findBattles } from '../public/history.js'
import { records, sources, versions } from '../public/battle-data.js'
import { matchup, result } from '../public/arena.js'
import { encounters } from '../worker/encounters.js'
import { forecast } from '../worker/predict.js'

const search = (query, term) => findBattles(historyFilter(new URLSearchParams(query), term))
const count = (list, field) =>
  Object.fromEntries(Object.entries(Object.groupBy(list, field)).map(([k, v]) => [k, v.length]))
const slugs = new Map(battles.map((f) => [f.slug, f]))

test('Battle History is a separate public destination with a deferred archive', async () => {
  const html = await readFile('public/index.html', 'utf8')
  assert.match(
    html,
    /<nav[^>]*>[\s\S]*href="\/\?view=history" data-page="history">Battle History<\/a>[\s\S]*<\/nav>/
  )
  assert.ok(html.includes('href="/history.css"'))
  assert.doesNotMatch(html, /href="[^"]+\/(history|battle-data)\.js"/)
  assert.equal(battleURL(), '/?view=history')
  assert.equal(
    battleURL({ arena: 'city', prep: 'week' }, { fight: 'superman-thor' }),
    '/?view=history&fight=superman-thor&arena=city&prep=week'
  )
})

test('Each fight has two known opponents, a specific edition, a finish and independent reference links', () => {
  assert.equal(slugs.size, records.length)
  assert.equal(battles.length, 100)
  const today = new Date().getFullYear()
  const used = new Set()
  for (const [i, f] of battles.entries()) {
    const row = records[i],
      key = f.slug
    assert.match(key, /^[a-z0-9]+(-[a-z0-9]+)*$/)
    assert.ok(Number.isInteger(f.year) && f.year > 1937 && f.year <= today, key)
    assert.ok(f.comic && f.finish && f.text.length > 75, key)
    assert.notEqual(f.a.person.id, f.b.person.id)
    for (const side of [f.a, f.b]) {
      assert.equal(lookup.get(side.person.id), side.person)
      assert.ok(side.name && side.role)
      if (typeof side.key === 'string') assert.ok(Object.hasOwn(versions, side.key))
    }
    assert.ok([f.a.key, f.b.key, 'draw', 'open'].includes(row[5]), key)
    assert.ok(!f.winner || [f.a, f.b].includes(f.winner))
    assert.equal(f.winner?.key ?? f.result, row[5])
    assert.ok([undefined, 'ko', 'readers', 'writers'].includes(f.event))
    assert.ok(f.citations.length >= 2, key)
    const urls = new Set()
    for (const [name, url] of f.citations) {
      assert.ok(name.length > 2)
      const ref = new URL(url)
      assert.equal(ref.protocol, 'https:')
      assert.equal(ref.username + ref.password, '')
      assert.doesNotMatch(name + url, /[<>"]/)
      urls.add(url)
      used.add(url)
    }
    assert.equal(urls.size, f.citations.length, key)
  }
  assert.deepEqual(used, new Set(Object.values(sources).map((s) => s[1])))
  assert.deepEqual(
    count(battles, (f) => f.publisher),
    { cross: 50, marvel: 25, dc: 25 }
  )
  assert.deepEqual(
    count(battles, (f) => f.result),
    { win: 83, draw: 3, open: 14 }
  )
})

test('The 1996 score counts only the eleven tournament bouts, with the five reader decisions identified', () => {
  const matches = search('series=1996')
  assert.equal(matches.length, 11)
  assert.ok(
    matches.every((f) => f.year === 1996 && f.publisher === 'cross' && /^Marvel vs\. DC #[23]$/.test(f.comic))
  )
  assert.deepEqual(
    count(matches, (f) => f.winner.person.publisher),
    { Marvel: 6, DC: 5 }
  )
  assert.deepEqual(
    search('outcome=readers')
      .map((f) => f.winner.name)
      .sort(),
    ['Batman', 'Spider-Man', 'Storm', 'Superman', 'Wolverine']
  )
  assert.deepEqual(
    count(search('series=1996&outcome=writers'), (f) => f.winner.person.publisher),
    { Marvel: 3, DC: 3 }
  )
  assert.equal(search('series=ko').length, 8)
  assert.equal(search('series=ko&outcome=readers').length, 0)
  assert.equal(slugs.get('joker-red-hood').winner.name, 'Joker')
  assert.equal(slugs.get('aquaman-hawkman').finish, 'Won 2–0')
})

test('Search matches either order, distinguishes namesakes, and includes rematches without adding unrelated stories', () => {
  assert.deepEqual(
    search('order=oldest', 'Hulk vs. Superman').map((f) => f.year),
    [1981, 1996, 1999, 2026]
  )
  assert.equal(search('order=newest', 'Clark Kent vs Bruce Banner')[0].year, 2026)
  assert.equal(search('', 'Superman #75')[0].result, 'draw')
  assert.equal(search('', 'DC K.O.').length, 8)
  assert.equal(search('', 'DC vs. Marvel').length, 50)
  assert.equal(search('', 'Marvel vs DC #2').length, 3)
  assert.deepEqual(search('', 'black widow vs hulk'), [])
  assert.deepEqual(
    search('', 'Spider-Man vs Batman').map((f) => f.slug),
    ['batman-spider-man']
  )
  assert.deepEqual(
    search('', 'Bane vs Batman').map((f) => f.a.role),
    ['Bruce Wayne', 'Jean-Paul Valley']
  )
  assert.equal(search('series=1996', 'Ben Reilly')[0].winner.name, 'Spider-Man')
  assert.equal(search('series=1996', 'Kyle Rayner')[0].b.name, 'Green Lantern')
  assert.equal(search('', 'Green Lantern vs John Stewart').length, 0)
  assert.equal(search('outcome=open', 'Batman vs Captain America')[0].slug, 'batman-cap-metropolis')
  assert.equal(search('outcome=draw', 'Batman vs Captain America')[0].slug, 'batman-cap-1940s')
  assert.equal(search('', 'Ra’s al Ghul').length, 1)
  assert.equal(search('', 'Ras al Ghul').length, 1)
  assert.deepEqual(
    search('', 'Flash Quicksilver').map((f) => f.winner.name),
    ['Flash', 'Flash', 'Flash', 'Quicksilver']
  )
  assert.equal(search('series=__proto__&outcome=constructor&order=bad').length, 100)
  assert.equal(historyFilter(new URLSearchParams('p=-11')).page, 1)
  assert.equal(historyFilter(undefined, '*'.repeat(150)).search.length, 96)
})

test('Verdicts point to real accounts, with no winner or story link before voting', () => {
  const scene = { arena: 'ocean', prep: 'year' }
  let n = 0
  for (const [pair, note] of Object.entries(encounters)) {
    const [a, b] = pair.split('-').map((id) => lookup.get(+id))
    if (!note[3]) continue
    const fight = slugs.get(note[3])
    assert.ok(fight, note[3])
    assert.ok(note[0].includes('(' + fight.year + ')'), pair)
    const before = matchup({ a, b, scene })
    assert.doesNotMatch(before, /view=history&fight=|class="reading"|class="bout-report"/)
    const after = result(
      { a, b, scene },
      { choice: a.id, ai: forecast(a, b, scene), others: { [a.id]: 1, [b.id]: 1 } }
    )
    assert.ok(after.includes(battleURL(scene, { fight: fight.slug })), note[0])
    if (note[2]) assert.ok(after.includes(note[2]))
    n++
  }
  assert.equal(n, 27)
})
