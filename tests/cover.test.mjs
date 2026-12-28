import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { roster, lookup, axes, portrait } from '../public/characters.js'
import { teams, pairingPercent } from '../public/teams.js'
import { featured, matchup, result, openingMatch } from '../public/arena.js'
import { quizPromo } from '../public/quiz.js'
import { counterparts } from '../public/counterparts.js'
import { filters, fillBrowser, filterRoster, profile } from '../public/library.js'
import { teamFile } from '../public/team-library.js'
import { baseScene, leagueTable } from '../public/charts.js'
import { teamForecast } from '../worker/team-predict.js'

test('home highlights, gallery order and the counterpart index agree', () => {
  const [a, b] = openingMatch
  assert.deepEqual([a.name, b.name], ['Superman', 'Hulk'])
  const hero = matchup({ a, b, scene: baseScene })
  assert.ok(hero.indexOf('Vote for Superman') < hero.indexOf('Vote for Hulk'))
  assert.doesNotMatch(hero, /prediction-body|my-pick|fan-count/)
  const promo = quizPromo()
  const faces = [...promo.matchAll(/src="(\/portraits\/[^"]+)"/g)].map((m) => m[1])
  assert.deepEqual(
    faces,
    [8, 28, 4].map((id) => portrait(lookup.get(id)))
  )
  const top = [
    ['Flash', 'Quicksilver'],
    ['Thanos', 'Darkseid'],
    ['Deadpool', 'Deathstroke'],
  ]
  assert.deepEqual(
    counterparts.slice(0, 3).map(({ a, b }) => [a.name, b.name]),
    top
  )
  const home = featured({ arena: 'ocean', prep: 'week' })
  const pairs = [...home.matchAll(/aria-label="Vote on ([^"]+)"/g)].map((m) => m[1])
  assert.deepEqual(
    pairs.slice(0, 3),
    top.map((p) => p.join(' versus '))
  )
  assert.ok(pairs.indexOf('Static versus Miles Morales') >= 3)
  for (const { a, b } of counterparts.slice(0, 3))
    assert.ok(home.includes(`?a=${a.slug}&b=${b.slug}&arena=ocean&prep=week`))
  const shelf = filterRoster(filters())
  assert.deepEqual(new Set(shelf), new Set(roster))
  assert.deepEqual(
    shelf.slice(0, 6).map((c) => c.name),
    ['Superman', 'Hulk', 'Batman', 'Spider-Man', 'Wonder Woman', 'Thor']
  )
  for (let i = 24; i < shelf.length; i += 12) {
    const group = shelf.slice(i, i + 12)
    assert.ok(group.some((c) => c.id > 200) && group.some((c) => c.id <= 200))
  }
})

test('all gallery entries show seven labeled ratings with consistent colors and a compact option', async () => {
  const css = await readFile('public/lab.css', 'utf8')
  const colors = axes.map(
    (_, index) =>
      css.match(new RegExp("\\[data-axis='" + index + "'\\]\\s*\\{\\s*--ability:\\s*(#[\\da-f]+)"))?.[1]
  )
  assert.ok(colors.every(Boolean))
  assert.equal(new Set(colors).size, axes.length)
  const nodes = { '.browse-results': {}, '.roster-meta': {} }
  const gallery = { querySelector: (key) => nodes[key] }
  const markup = () => nodes['.browse-results'].innerHTML
  fillBrowser(gallery, filters())
  const entries = markup().split('<button class="file-card').slice(1)
  assert.equal(entries.length, roster.length)
  for (const row of entries) {
    const c = lookup.get(Number(row.match(/data-id="(\d+)"/)[1]))
    assert.ok(row.includes(portrait(c)))
    for (const html of [row, profile(c)]) {
      assert.equal(html.match(/class="rating"/g).length, axes.length)
      for (const [i, axis] of axes.entries()) {
        assert.ok(html.includes('>' + axis + '</span>'))
        assert.ok(
          html.includes(
            `data-axis="${i}"><span style="width:${10 * c.stats[i]}%"></span></span><b>${c.stats[i]}</b>`
          )
        )
      }
    }
  }
  fillBrowser(gallery, { ...filters(), charts: false })
  assert.equal(markup().match(/class="thumbnail /g).length, roster.length)
  assert.doesNotMatch(markup(), /class="rating"/)
  fillBrowser(gallery, { ...filters(), charts: true, search: 'Clark Kent' }, { choosing: true })
  assert.match(markup(), /data-action="choose"/)
  assert.match(markup(), /card-bars/)
})

test('team files compare prep times, with fight-specific edges disclosed on the verdict only', () => {
  const [a, b] = teams
  const leaders = ['Green Lantern Corps', 'Defenders', 'Justice Society']
  for (const [prep, weight] of Object.entries(pairingPercent)) {
    const scene = { ...baseScene, prep }
    const top = leagueTable(teams, scene)[0]
    assert.equal(top.c.name, leaders.shift())
    if (prep === 'none') {
      assert.equal(top.wins, 19)
      assert.equal(top.narrow, 3)
      assert.deepEqual(top.memberEdges, [67, 55, 55, 74])
    }
    const file = teamFile(top.c, scene)
    assert.equal(file.match(/aria-current="true"/g).length, 1)
    assert.equal(file.match(/class="solo-count"/g).length, 4)
    assert.match(file, /Narrow wins/)
    const pair = { a, b, scene }
    assert.doesNotMatch(matchup(pair), /team-edges|Teamwork bonus/)
    const ai = teamForecast(a, b, scene)
    const shown = result(pair, { choice: b.id, others: { [a.id]: 1, [b.id]: 2 }, ai })
    assert.ok(shown.includes('All 16 matchups · ' + (100 - weight) + '%'))
    assert.ok(shown.includes('Best pairings · ' + weight + '%'))
    assert.match(shown, /Teamwork bonus/)
    assert.deepEqual(
      [...shown.matchAll(/<dd>([^<]+)<\/dd>/g)].map((m) => m[1]),
      Object.values(ai.edges).map((id) => teams.find((t) => t.id === id)?.name || 'Even')
    )
  }
})
