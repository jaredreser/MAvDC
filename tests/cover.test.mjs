import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { roster, lookup, axes, portrait } from '../public/characters.js'
import { teams, teamWeights } from '../public/teams.js'
import { featured, matchup, result, openingMatch } from '../public/arena.js'
import { guide, originStory, script2015 } from '../public/guide.js'
import { quizPromo } from '../public/quiz.js'
import { counterparts } from '../public/counterparts.js'
import { filters, fillBrowser, filterRoster, profile } from '../public/library.js'
import { teamFile } from '../public/team-library.js'
import { baseScene, teamBoard } from '../public/charts.js'
import { teamForecast } from '../worker/team-predict.js'

test('the cover has its own counterpart picks and keeps the gallery order', () => {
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
    [['Catwoman', 'Black Cat'], ...top.slice(1)].map((p) => p.join(' versus '))
  )
  assert.ok(pairs.indexOf('Static versus Miles Morales') >= 3)
  assert.doesNotMatch(home, /quicksilver|poison-ivy|magneto/)
  assert.ok(home.indexOf('Comic counterparts') < home.indexOf('Featured matchups'))
  assert.ok(home.indexOf('Featured matchups') < home.indexOf('More matchups'))
  for (const slug of [
    'catwoman&b=black-cat',
    'batman&b=wolverine',
    'nightwing&b=spider-man',
    'wonder-woman&b=storm',
    'superman&b=thor',
  ])
    assert.ok(home.includes('?a=' + slug + '&arena=ocean&prep=week'))
  for (const { a, b } of counterparts.slice(1, 3))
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
  assert.deepEqual(
    teamBoard()
      .slice(0, 5)
      .map(({ c, rank, power }) => [c.name, rank, power]),
    [
      ['Quintessence', 1, 96],
      ['Avengers', 2, 94.5],
      ['Justice League', 2, 94.5],
      ['New Gods', 4, 93],
      ['Legion of Super-Heroes', 5, 92],
    ]
  )
  const corps = teamBoard().find(({ c }) => c.slug === 'green-lantern-corps')
  assert.equal(corps.rank, 8)
  assert.equal(corps.wins, 29)
  for (const prep of Object.keys(teamWeights)) {
    const scene = { ...baseScene, prep }
    const top = teamBoard(scene)[0]
    const file = teamFile(top.c, scene)
    assert.equal(file.match(/aria-current="true"/g).length, 1)
    assert.equal(file.match(/class="meter"/g).length, 6)
    assert.match(file, /Narrow wins/)
    assert.match(file, /Reading list/)
    const pair = { a, b, scene }
    assert.doesNotMatch(matchup(pair), /team-edges|Bonus|Total|Teamwork/)
    const ai = teamForecast(a, b, scene)
    const shown = result(pair, { choice: b.id, others: { [a.id]: 1, [b.id]: 2 }, ai })
    assert.match(shown, /How the model scored this fight/)
    for (const c of [a, b]) {
      const { score, bonus, label, total } = ai.edges[c.id]
      assert.ok(shown.includes(`<td>${score}</td><td>+${bonus}</td><td><b>${total}</b>`))
      if (label) assert.ok(shown.includes(label))
    }
  }
})
test('the illustrated guide and the complete 2015 unfilmed pilot are both available', async () => {
  const how = guide(),
    pilot = originStory()
  assert.match(how, /data-action="origin"/)
  assert.match(pilot, /data-action="instructions"/)
  assert.match(pilot, /data-action="share-story"/)
  for (const slug of ['host', 'pick', 'vote', 'scene', 'compare', 'bridge']) {
    const path = '/art/guide/' + slug + '.avif'
    assert.ok(how.includes(path))
    assert.ok((await readFile('public' + path)).length > 1024)
  }
  for (const value of [
    'Jared Reser',
    'Andrew Blackman',
    'Multiversus',
    'Warner Bros.',
    '2015',
    'unfilmed',
    '/art/guide/bridge.avif',
    '5,000 battles',
    '500 different battles',
    '332 different universes',
  ])
    assert.ok(pilot.includes(value))
  const lines = [...pilot.matchAll(/<li class="voice-[JD]">(.+?)<\/li>/g)].map((match) =>
    match[1].replace(/<\/?[bi]>/g, '')
  )
  assert.equal(lines.length, 19)
  assert.equal(lines.join('\n'), script2015)
  assert.equal(lines[0], 'J: Hey Guys, I’m Jared')
  assert.equal(lines.at(-1), 'J: nodding.')
})
