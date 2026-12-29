import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { roster, lookup, axes, portrait } from '../public/characters.js'
import { teams, teamWeights } from '../public/teams.js'
import { featured, matchup, result, openingMatch, morePicks, teamBattles } from '../public/arena.js'
import { guide, originStory, script2015 } from '../public/guide.js'
import { pages } from '../public/comic-pages.js'
import { quizPromo } from '../public/quiz.js'
import { counterparts } from '../public/counterparts.js'
import { filters, fillBrowser, filterRoster, profile, rankings } from '../public/library.js'
import { teamFile } from '../public/team-library.js'
import { baseScene, teamBoard, metricFrom, metricSlug } from '../public/charts.js'
import { attributeTotal } from '../public/ui.js'
import { forecast } from '../worker/predict.js'
import { tactics } from '../worker/tactics.js'
import { teamForecast } from '../worker/team-predict.js'

const contests = (html) => [...html.matchAll(/aria-label="Vote on ([^"]+)"/g)].map((m) => m[1])

test('the front page has a case for each fighter, shown only after the vote', () => {
  const rows = featured(baseScene) + Array.from({ length: 6 }, (_, i) => morePicks(baseScene, null, i)).join('')
  const matchups = new Set(['superman&b=hulk', ...Array.from(rows.matchAll(/\?a=([\w-]+&b=[\w-]+)/g), (m) => m[1])])
  let solo = 0
  for (const pair of matchups) {
    const [a, b] = pair.split('&b=').map((slug) => roster.find((c) => c.slug === slug))
    if (!a && !b) continue // Team battles have their own verdicts.
    assert.ok(a && b)
    solo++
    const before = matchup({ a, b, scene: baseScene })
    for (const prep of ['none', 'week', 'year']) {
      const ai = forecast(a, b, { ...baseScene, prep })
      const other = ai.winner === a.id ? b.id : a.id
      const reason = tactics.get(ai.winner + '-' + other)
      assert.ok(reason && ai.reason.startsWith(reason), pair)
      assert.equal(ai.counter, tactics.get(other + '-' + ai.winner))
      assert.ok(!before.includes(reason) && !before.includes(ai.counter))
    }
  }
  assert.equal(solo, 25)
})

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
  const pairs = contests(home)
  assert.deepEqual(
    pairs.slice(0, 3),
    [['Catwoman', 'Black Cat'], ...top.slice(1)].map((p) => p.join(' versus '))
  )
  assert.deepEqual(pairs.slice(3), [
    'Batman versus Captain America',
    'Scarlet Witch versus Raven',
    'Flash versus Silver Surfer',
    'Justice League versus Avengers',
    'X-Men versus Titans',
    'Legion of Super-Heroes versus Annihilators',
  ])
  assert.doesNotMatch(home, /quicksilver|poison-ivy|magneto/)
  assert.ok(home.includes(promo))
  assert.equal(home.indexOf(promo), home.lastIndexOf(promo))
  assert.ok(home.indexOf('Comic counterparts') < home.indexOf(promo))
  assert.ok(home.indexOf(promo) < home.indexOf('Featured matchups'))
  assert.ok(home.indexOf('Featured matchups') < home.indexOf('More matchups'))
  assert.ok(home.indexOf('More matchups') < home.indexOf('Team battles'))
  assert.match(home, /class="trio" aria-live="polite" aria-atomic="true"/)
  for (const slug of [
    'catwoman&b=black-cat',
    'batman&b=wolverine',
    'batman&b=captain-america',
    'flash&b=silver-surfer',
    'justice-league&b=avengers',
    'x-men&b=titans',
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

test('more matchups rotates through distinct contests and never links to the active fight', () => {
  const scene = { arena: 'ocean', prep: 'week' }
  const first = morePicks(scene)
  const pool = Array.from({ length: 6 }, (_, i) => morePicks(scene, null, i)).join('')
  assert.equal(new Set(contests(pool)).size, 18)
  assert.equal(pool.match(/&arena=ocean&prep=week/g).length, 18)
  assert.equal(morePicks(scene, null, 6), first)
  for (const [x, y] of [[11, 14], [14, 11]]) {
    const pair = { a: lookup.get(x), b: lookup.get(y) }
    for (let i = 0; i < 17; i++) {
      const choices = contests(morePicks(scene, pair, i))
      assert.equal(new Set(choices).size, 3)
      assert.ok(!choices.includes('Batman versus Captain America'))
    }
  }
  const shelf = contests(teamBattles(scene, { onRanking: true }))
  assert.deepEqual(shelf, contests(featured(scene)).slice(-3))
  const example = contests(featured(scene, true, { a: teams[1], b: teams[0] }))
  assert.deepEqual(example, [...shelf.slice(1), 'Fantastic Four versus Doom Patrol'])
})

test('unweighted grades and sums stay expanded while ballots continue to protect the verdict', () => {
  for (const [a, b, predict] of [[...openingMatch, forecast], [teams[0], teams[1], teamForecast]]) {
    const pair = { a, b, scene: baseScene }
    const before = matchup(pair)
    const after = result(pair, { choice: a.id, ai: predict(a, b, baseScene), others: { [a.id]: 1, [b.id]: 1 } })
    assert.doesNotMatch(before, /class="(prediction|fan-count|winner|my-pick|team-edges|reading)"/)
    assert.match(after, /class="fan-count"/)
    const chart = (html) => html.match(/<section class="stat-table"[^>]*>[\s\S]*?<\/section>/)?.[0]
    assert.ok(chart(before))
    assert.equal(chart(before), chart(after))
    assert.doesNotMatch(chart(before), /<summary|<details| hidden/)
    assert.equal(chart(before).match(/class="stat-row"/g).length, a.stats.length)
    for (const c of [a, b])
      assert.ok(chart(before).includes(c.name + ' </span>' + attributeTotal(c) + ' / ' + c.stats.length * 10))
    for (const html of [before, after])
      assert.match(html, /data-action="shuffle"><img src="\/art\/icons\/die.webp"/)
  }
})

test('the verdict leads with our pick and both cases even when no other fan has voted', () => {
  assert.match(guide(), /Our pick/)
  assert.doesNotMatch(guide(), /AI pick/i)
  for (const [left, right, predict] of [[...openingMatch, forecast], [teams[0], teams[1], teamForecast]]) {
    for (const [a, b] of [[left, right], [right, left]]) {
      const pair = { a, b, scene: baseScene }
      const ai = predict(a, b, baseScene)
      const [winner, other] = ai.winner === a.id ? [a, b] : [b, a]
      const before = matchup(pair)
      assert.doesNotMatch(before, /AI pick|Our pick|fight-cases|class="fans"/i)
      assert.ok(!before.includes(ai.reason) && !before.includes(ai.counter))
      const show = (n, m) => result(pair, { ai, choice: other.id, others: { [a.id]: n, [b.id]: m } })
      const first = show(0, 0)
      const pick = first.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1]
      assert.ok(pick.includes('Our pick') && pick.includes(winner.name) && pick.includes(ai.margin))
      assert.doesNotMatch(first, /AI pick/i)
      const cases = first.match(/<div class="fight-cases">([\s\S]*?)<\/div>/)[1]
      assert.ok(cases.includes(ai.reason))
      assert.ok(cases.includes(`How ${other.name} could win</h2><p>${ai.counter}</p>`))
      assert.doesNotMatch(cases, /<details|<summary|hidden/)
      assert.ok(first.indexOf(pick) < first.indexOf(cases))
      assert.ok(first.indexOf(cases) < first.indexOf('class="fans"'))
      const strip = (html) => html.match(/<aside class="fans"[^>]*>([\s\S]*?)<\/aside>/)[1]
      assert.match(strip(first), /No other votes yet/)
      assert.doesNotMatch(strip(first), /%|fan-count|class="head|<h\d/)
      assert.match(strip(show(1, 0)), /1 other vote<[\s\S]*>100%[\s\S]*>0%/)
      const split = show(1, 2)
      assert.ok(split.includes(pick) && split.includes(cases))
      assert.match(strip(split), /3 other votes[\s\S]*1 vote · <b>33%[\s\S]*2 votes · <b>67%/)
      for (const html of [first, split]) {
        assert.match(strip(html), /data-action="refresh"/)
        assert.match(strip(html), /data-action="share"/)
      }
    }
  }
})

test('attribute totals are independent of scene and rank within each publisher only', () => {
  assert.equal(metricSlug('total'), 'attribute-total')
  assert.equal(metricFrom('attribute-total'), 'total')
  assert.deepEqual(rankings('all', 'total'), [])
  for (const publisher of ['Marvel', 'DC']) {
    const rows = rankings(publisher, 'total')
    assert.equal(rows.length, 200)
    assert.deepEqual(rows, rankings(publisher, 'total', { arena: 'city', prep: 'year' }))
    let prev = Infinity
    for (const { c, rank } of rows) {
      const total = c.stats.reduce((s, v) => s + v, 0)
      assert.equal(attributeTotal(c), total)
      assert.ok(total <= prev)
      assert.equal(c.publisher, publisher)
      assert.equal(rank, 1 + rows.filter((r) => attributeTotal(r.c) > total).length)
      prev = total
    }
  }
  for (const team of teams) {
    const sum = team.stats.reduce((s, v) => s + v, 0)
    assert.ok(teamFile(team).includes('Attribute total</span><b>' + sum + ' / 60</b>'))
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
      assert.ok(html.includes('Attribute total</span><b>' + attributeTotal(c) + ' / 70</b>'))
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
    assert.doesNotMatch(matchup(pair), /team-edges|Bonus|<th scope="col">Total/)
    assert.match(matchup(pair), /Teamwork/)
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
test('the illustrated guide introduces the origin comic without giving away the tally', async () => {
  const how = guide(),
    pilot = originStory()
  assert.match(how, /data-action="origin"/)
  assert.match(pilot, /data-action="instructions"/)
  assert.match(pilot, /data-action="share-story"/)
  const intro = pilot.slice(pilot.indexOf('class="pilot-intro"'), pilot.indexOf('class="cover-tools"'))
  assert.match(intro, /collected all the data for Versus Lab by watching real fights/)
  assert.doesNotMatch(intro, /50 matchups|100 times|5,000|332 universes/i)
  assert.doesNotMatch(pilot, /unfilmed|class="credits"|Adapted from|is our origin story/i)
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
    'Full comic transcript',
    '/art/comic/cover.avif',
    '5,000 battles',
    '332 different universes',
  ])
    assert.ok(pilot.includes(value))
  const lines = [...pilot.matchAll(/<li class="voice-[JD]">(.+?)<\/li>/g)].map((match) =>
    match[1].replace(/<\/?[bi]>/g, '')
  )
  assert.equal(lines.length, 19)
  assert.equal(lines.join('\n'), script2015)
  assert.equal(lines[0], 'J: Hey Guys, I’m Jared')
  assert.match(lines.at(-2), /50 matchups, taken from 5,000 battles, in 332 different universes\./)
  assert.equal(lines.at(-1), 'J: nodding.')
  assert.doesNotMatch(pilot, /continuity|500 different battles/i)
  assert.equal(pages.length, 8)
  assert.ok(pages.every((p) => p.panels.length === 4))
  assert.equal(pilot.match(/class="balloon"/g).length, 31)
  assert.equal(pilot.match(/class="end-tag"/g).length, 1)
  assert.match(pilot, /name="comic-page"/)
  for (let i = 0; i < pages.length; i++) {
    assert.ok(pilot.includes('id="page-' + (i + 1) + '"'))
    assert.ok(pilot.includes('value="page-' + (i + 1) + '"'))
  }
  const art = [...pilot.matchAll(/src="(\/art\/comic\/[^"]+.avif)"/g)].map((m) => m[1])
  assert.equal(new Set(art).size, 33)
  for (const file of art) assert.ok((await readFile('public' + file)).length > 1024)
  const pdf = 'editions/Versus-Lab-Issue-1.pdf'
  assert.ok(pilot.includes('/main/' + pdf))
  assert.equal((await readFile(pdf)).subarray(0, 5).toString(), '%PDF-')
})
