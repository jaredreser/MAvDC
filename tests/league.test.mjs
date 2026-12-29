import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { axes, roster, lookup } from '../public/characters.js'
import {
  teams,
  isTeam,
  representatives,
  teamPower,
  teamAxes,
  teamWeights,
  teamTieOrder,
  teamBonus,
  findContender,
  findSlug,
} from '../public/teams.js'
import { arenas, prepTimes } from '../public/scenes.js'
import { nameplate, matchURL } from '../public/ui.js'
import { standings } from '../public/standings.js'
import { rankings, filters, filterRoster } from '../public/library.js'
import {
  chartTools,
  metrics,
  metricFrom,
  metricSlug,
  leagueTable,
  rankingRules,
  teamBoard,
} from '../public/charts.js'
import { counterparts, pairFilter, findPairs, related, pairFor, twinPanel } from '../public/counterparts.js'
import { teamFile } from '../public/team-library.js'
import { matchup, result } from '../public/arena.js'
import { tactics } from '../worker/tactics.js'
import { forecast, matchupScore } from '../worker/predict.js'
import { teamForecast } from '../worker/team-predict.js'

const scenes = Object.keys(arenas).flatMap((arena) => Object.keys(prepTimes).map((prep) => ({ arena, prep })))
const normal = { arena: 'neutral', prep: 'none' }
const all = [...roster, ...teams]

function luminance(hex) {
  const [r, g, b] = hex
    .slice(1)
    .match(/../g)
    .map((h) => Number.parseInt(h, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

test('each profile and team has its own color treatment with legible lettering', () => {
  for (const c of all) {
    const p = c.palette
    assert.equal(new Set(p).size, 3, c.name)
    for (const color of p) assert.match(color, /^#[0-9a-f]{6}$/i)
    const [bg, fg] = p.map(luminance)
    assert.ok((Math.max(bg, fg) + 0.05) / (Math.min(bg, fg) + 0.05) >= 4.5, c.name)
    const html = nameplate(c)
    assert.ok(p.every((s) => html.includes(s)) && html.includes(c.name))
    assert.equal(findSlug(c.slug), c)
    assert.equal(findContender(c.id), c)
    for (const privateKey of ['overall', 'launchOrder', 'revised36', 'globalRank', 'band'])
      assert.ok(!Object.hasOwn(c, privateKey), c.name)
  }
  assert.equal(filterRoster({ ...filters(), edition: 'recent' }).length, 50)
  assert.ok(filterRoster({ ...filters(), search: 'Spider-Man' }).some((c) => c.id === 201))
  assert.ok(filterRoster({ ...filters(), search: 'Virgil Hawkins' }).some((c) => c.id === 225))
  assert.ok(filterRoster({ ...filters(), search: 'Ms Marvel' }).some((c) => c.id === 202))
  assert.deepEqual(filterRoster({ ...filters(), edition: 'original' }).length, 36)
})

test('the new home links, chart types and rule controls are addressable', async () => {
  const markup = await readFile('public/index.html', 'utf8')
  for (const link of ['teams', 'counterparts', 'rankings&amp;publisher=marvel', 'rankings&amp;publisher=dc'])
    assert.ok(markup.includes('href="/?view=' + link + '"'))
  assert.ok(markup.includes('href="/edition.css"'))
  assert.deepEqual(axes, [
    'Strength',
    'Speed',
    'Durability',
    'Power',
    'Combat skill',
    'Intelligence',
    'Agility',
  ])
  for (const key of Object.keys(metrics)) assert.equal(metricFrom(metricSlug(key)), key)
  for (const bad of ['combined', '__proto__', 'constructor', 'toString', 'speed x', ''])
    assert.equal(metricFrom(bad), 'wins')
  assert.match(chartTools(), /199 others/)
  assert.match(chartTools(true), /all 39 rivals/)
  assert.match(rankingRules(normal, false), /hidden/)
  for (const scene of scenes) {
    const rules = rankingRules(scene)
    assert.equal(rules.match(/aria-pressed="true"/g).length, 1)
    assert.ok(rules.includes('data-prep="' + scene.prep + '" aria-pressed="true"'))
    assert.ok(rules.includes('value="' + scene.arena + '" selected'))
  }
  for (const field of [
    roster,
    [lookup.get(11), lookup.get(12)],
    [teams[0], lookup.get(7)],
    [],
    teams.slice(0, 4),
  ])
    assert.deepEqual(leagueTable(field), [])
  for (const p of ['all', 'DC/Marvel', '', undefined]) assert.deepEqual(rankings(p, 'wins'), [])
})

test('all published win totals and rank changes match a fresh round robin', () => {
  assert.equal(Object.keys(standings).length, 9)
  let teamCount = 0
  for (const league of ['DC', 'Marvel', 'teams']) {
    const group = league === 'teams'
    const field = group ? teams : roster.filter((c) => c.publisher === league)
    const baseline = {}
    let changes = 0
    for (const scene of scenes) {
      const key = scene.arena + '-' + scene.prep
      assert.equal(Object.keys(standings[key]).length, all.length)
      const table = group ? leagueTable(field, scene) : rankings(league, 'wins', scene)
      const counts = new Map(field.map((c) => [c.id, 0]))
      const narrow = new Map(field.map((c) => [c.id, 0]))
      for (const a of field)
        for (const b of field) {
          if (a.id >= b.id) continue
          const pick = (group ? teamForecast : forecast)(a, b, scene)
          assert.ok(pick.winner === a.id || pick.winner === b.id)
          counts.set(pick.winner, 1 + counts.get(pick.winner))
          if (group) {
            teamCount++
            if (pick.margin === 'Narrow edge') narrow.set(pick.winner, 1 + narrow.get(pick.winner))
            for (const [team, opponent] of [
              [a, b],
              [b, a],
            ]) {
              const edge = pick.edges[team.id]
              assert.equal(edge.score, teamPower(team, scene))
              const bonus = team.attacks.some(
                (tag) => opponent.risks.includes(tag) && (tag !== 'trap' || scene.prep !== 'none')
              )
                ? teamBonus
                : 0
              assert.equal(edge.bonus, bonus)
              assert.equal(Boolean(edge.label), Boolean(bonus))
              assert.equal(edge.total, edge.score + edge.bonus)
            }
            const diff = pick.edges[a.id].total - pick.edges[b.id].total
            assert.equal(pick.margin === 'Narrow edge', Math.abs(diff) <= 3)
            const index = teamTieOrder.find((i) => a.stats[i] !== b.stats[i])
            assert.equal(pick.edges.tieBreak, diff ? null : teamAxes[index])
            assert.equal(pick.winner, (diff || a.stats[index] - b.stats[index]) > 0 ? a.id : b.id)
            assert.deepEqual(teamForecast({ ...a, faces: [] }, { ...b, faces: [1] }, scene), pick)
            assert.deepEqual(teamForecast(b, a, scene), pick)
            assert.ok(pick.margin && pick.counter && pick.reason)
            assert.doesNotMatch(pick.reason + pick.counter, /undefined|NaN/)
          } else assert.equal(pick.winner, matchupScore(a, b, scene) >= 0 ? a.id : b.id)
        }
      assert.equal(new Set(table.map(({ c }) => c.id)).size, field.length)
      assert.equal(
        table.reduce((n, r) => n + r.wins, 0),
        (field.length * (field.length - 1)) / 2
      )
      if (scene.prep === 'none') baseline[scene.arena] = new Map(table.map((r) => [r.c.id, r.rank]))
      if (group)
        for (const row of table) {
          assert.equal(row.narrow, narrow.get(row.c.id))
          assert.equal(Object.hasOwn(row, 'memberEdges'), false)
        }
      let previous = Infinity
      for (const { c, rank, wins, possible, change } of table) {
        assert.equal(wins, counts.get(c.id), key + ' ' + c.name)
        assert.ok(wins <= previous && wins >= 0 && wins <= possible)
        assert.equal(possible, field.length - 1)
        assert.equal(rank, 1 + table.filter((r) => r.wins > wins).length)
        assert.equal(change, baseline[scene.arena].get(c.id) - rank)
        if (change) changes++
        previous = wins
      }
    }
    assert.ok(changes > 0, league)
  }
  assert.equal(teamCount, 7020)
})

test('each team has its own era, research, artwork and whole-team grades', async () => {
  assert.equal(teams.length, 40)
  assert.deepEqual(
    teams.map((t) => t.id),
    Array.from({ length: 40 }, (_, i) => 2001 + i)
  )
  assert.equal(teams.filter((t) => t.publisher === 'DC').length, 20)
  assert.equal(teams.filter((t) => t.publisher === 'Marvel').length, 20)
  assert.equal(new Set(teams.map((t) => t.stats.join())).size, 40)
  const badges = new Set()
  for (const team of teams) {
    const people = representatives(team)
    const file = teamFile(team)
    assert.ok(isTeam(team))
    assert.equal(new Set(people).size, people.length)
    assert.ok(people.every((c) => c && !isTeam(c) && c.publisher === team.publisher))
    assert.ok(people.every((c) => file.includes(c.name)))
    assert.equal(team.stats.length, teamAxes.length)
    assert.ok(team.stats.every((n) => Number.isInteger(n) && n >= 1 && n <= 10))
    assert.ok(Object.values(team.terrain).every((n) => Number.isInteger(n) && n >= -8 && n <= 4))
    for (const field of ['gamePlan', 'setup', 'limit', 'scope', 'assessment', 'feat', 'reading', 'era'])
      assert.ok(team[field] && file.includes(team[field]), team.name + ' ' + field)
    assert.ok(new Set(team.links.map((ref) => ref.url)).size >= 2, team.name)
    for (const ref of team.links) {
      assert.equal(new URL(ref.url).protocol, 'https:')
      assert.ok(ref.label && file.includes(ref.label) && file.includes(ref.url.replaceAll('&', '&amp;')))
    }
    const art = '/art/teams/' + team.id + '.avif'
    assert.ok(file.includes(art))
    const bytes = await readFile('public' + art)
    assert.ok(bytes.length > 1024)
    assert.equal(bytes.toString('ascii', 4, 12), 'ftypavif')
    badges.add(bytes.toString('base64'))
    assert.doesNotMatch(file, /undefined|NaN|four-person|memberEdges/)
  }
  assert.equal(badges.size, 40)
  assert.ok(teams.some((t) => t.faces.length === 0))
  assert.ok(teams.some((t) => t.faces.length > 10))
})
test('team power, match wins and movement use the complete 40-team field', () => {
  for (const scene of scenes) {
    const board = teamBoard(scene)
    const starting = teamBoard({ ...scene, prep: 'none' })
    const winOrder = teamBoard(scene, 'wins')
    const weights = teamWeights[scene.prep]
    assert.equal(
      weights.reduce((n, x) => n + x),
      100
    )
    assert.equal(board.length, 40)
    assert.deepEqual(
      winOrder.map((r) => r.c),
      leagueTable(teams, scene).map((r) => r.c)
    )
    let prev = Infinity
    for (const { c, rank, power, change, possible, wins } of board) {
      assert.ok(power <= prev && power >= 0 && power <= 100)
      assert.equal(power, c.stats.reduce((n, v, i) => n + v * weights[i], 0) / 10 + c.terrain[scene.arena])
      assert.equal(rank, 1 + board.filter((r) => r.power > power).length)
      assert.equal(change, starting.find((r) => r.c === c).rank - rank)
      assert.equal(possible, 39)
      assert.equal(wins, winOrder.find((r) => r.c === c).wins)
      prev = power
    }
  }
})
test('whole-team matchups show their era and protect the verdict until the vote', () => {
  const [a, b] = teams,
    scene = normal
  const before = matchup({ a, b, scene })
  assert.equal(before.match(/<img class="head team-head"/g).length, 2)
  assert.ok(before.includes(a.era) && before.includes(b.era))
  assert.equal(before.match(/data-action="vote"/g).length, 2)
  assert.doesNotMatch(before, /Our pick<|my-pick|fan-count|class="winner"/)
  const ai = teamForecast(a, b, scene)
  const after = result({ a, b, scene }, { ai, choice: a.id, others: { [a.id]: 0, [b.id]: 1 } })
  assert.ok(after.includes(ai.reason) && after.includes(ai.counter))
  assert.match(after, /Team ratings/)
  assert.match(after, /All team rankings/)
  assert.equal(matchURL(a, b, scene), '/?a=justice-league&b=avengers')
})

test('counterparts include both examples and separate influences from similarities', () => {
  assert.equal(counterparts.length, 100)
  assert.equal(tactics.size, 2 * (counterparts.length + 18))
  const documented = findPairs({ ...pairFilter(), kind: 'inspiration' })
  assert.equal(documented.length, 5)
  assert.ok(documented.every((p) => p.source && p.url?.startsWith('https://')))
  assert.equal(findPairs({ ...pairFilter(), kind: 'parallel' }).length, 95)
  assert.equal(findPairs({ ...pairFilter(), search: 'Vision vs Red Tornado' })[0].a.id, 181)
  assert.equal(findPairs({ ...pairFilter(), search: 'Kings of Atlantis' })[0].b.id, 15)
  assert.equal(findPairs({ ...pairFilter(), search: 'Riri Williams' }).length, 2)
  const pairs = new Set()
  for (const p of counterparts) {
    const { a, b } = p
    const key = [a.id, b.id].sort((x, y) => x - y).join('-')
    assert.ok(!pairs.has(key), key)
    pairs.add(key)
    assert.notEqual(a.publisher, b.publisher)
    assert.equal(pairFor(a, b), p)
    assert.equal(pairFor(b, a), p)
    assert.ok(related(a).includes(b) && related(b).includes(a))
    if (p.source) assert.equal(new URL(p.url).protocol, 'https:')
    for (const scene of scenes) {
      const panel = twinPanel(a, b, scene)
      const ai = forecast(a, b, scene)
      const other = ai.winner === a.id ? b.id : a.id
      const path = tactics.get(ai.winner + '-' + other)
      assert.ok(path && ai.reason.startsWith(path))
      assert.ok(ai.counter && ai.counter === tactics.get(other + '-' + ai.winner))
      assert.ok(panel.includes(matchURL(a, b, scene)))
      assert.ok(!panel.includes(path) && !panel.includes(ai.counter))
    }
  }
  for (const pair of ['38-181', '15-188', '23-250', '47-254', '13-252', '165-256']) assert.ok(pairs.has(pair))
  const duel = (arena) => forecast(lookup.get(15), lookup.get(188), { arena, prep: 'none' })
  assert.notEqual(duel('neutral').winner, duel('ocean').winner)
  assert.ok(duel('ocean').encounter)
  assert.doesNotMatch(duel('ocean').reason, /dry ground/)
})

test('new counterpart links preserve the rules and distinguish parallels from documented influences', () => {
  const latest = { ...pairFilter(), kind: 'recent' }
  const entries = findPairs(latest)
  assert.equal(entries.length, 21)
  assert.deepEqual(entries[0], pairFor(lookup.get(353), lookup.get(376)))
  assert.ok(entries.every((p) => p.kind === 'parallel' && p.source && p.url.startsWith('https://')))
  assert.ok(entries.every((p) => p.a.id > 350 || p.b.id > 350))
  const scene = { arena: 'city', prep: 'year' }
  for (const pair of entries) {
    const { a, b } = pair
    assert.ok(findPairs({ ...latest, search: a.name }).includes(pair))
    assert.ok(findPairs({ ...latest, search: b.name }).includes(pair))
    assert.ok(twinPanel(a, b, scene).includes(matchURL(a, b, scene)))
  }
  assert.deepEqual(findPairs({ ...pairFilter(), search: 'MODOK' }), [pairFor(lookup.get(324), lookup.get(288))])
  assert.deepEqual(findPairs({ ...latest, search: 'Hank Pym' }), [383, 384].map((id) => pairFor(lookup.get(357), lookup.get(id))))
  assert.ok(counterparts.includes(pairFor(lookup.get(307), lookup.get(329))))
  assert.deepEqual(findPairs({ ...latest, search: 'Red Tornado' }), [])
})
