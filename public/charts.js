import { axes, roster } from './characters.js'
import { teams, isTeam, teamPower, teamAxes, teamWeights, teamTieOrder, teamBonus } from './teams.js'
import { arenas, prepTimes } from './scenes.js'
import { standings, teamSummaries } from './standings.js'
import { icon, selectBox } from './ui.js'

export const metrics = {
  wins: 'Match wins',
  popularity: 'Popularity',
  alphabetical: 'Alphabetical',
  total: 'Attribute total',
  overall: 'Editorial order',
  ...Object.fromEntries(axes.map((s, i) => ['stat-' + i, s])),
}
const slugs = Object.fromEntries(
  Object.entries(metrics).map(([k, v]) => [
    k,
    k === 'wins' ? 'wins' : k === 'overall' ? 'editorial' : v.toLowerCase().replaceAll(' ', '-'),
  ])
)
export const metricSlug = (order) => slugs[order]
export const metricFrom = (str) => Object.keys(slugs).find((k) => slugs[k] === str) || 'wins'
export const baseScene = { arena: 'neutral', prep: 'none' }

const abilityKeys = axes.map((_, i) => 'stat-' + i)
export const canPair = (order, plus) =>
  order !== plus && abilityKeys.includes(order) && abilityKeys.includes(plus)
export const chartLabel = (order, plus) =>
  canPair(order, plus) ? metrics[order] + ' + ' + metrics[plus] : metrics[order]

// A second ability has its own controls, so either choice can be changed
// independently. Keep buttons in place across updates to preserve focus.
export function rankControls() {
  const abilities = (action) => abilityKeys.map((key, i) =>
    `<button type="button" data-action="${action}" data-axis="${i}" value="${key}">${axes[i]}</button>`
  ).join('')
  return `<div class="rank-options">
    <div class="rank-modes" role="group" aria-label="Rank by">
      ${Object.keys(metrics).filter((key) => !abilityKeys.includes(key)).map((key) =>
        `<button type="button" data-action="rank-by" value="${key}"${key === 'alphabetical' ? ' aria-label="A–Z (alphabetical)"' : ''}>${key === 'alphabetical' ? 'A–Z' : metrics[key]}</button>`
      ).join('')}
      <button type="button" data-action="rank-combine" aria-controls="second-ability">Combine two</button>
    </div>
    <div class="ability-bank" role="group" aria-label="First ability">
      ${abilities('rank-by')}
    </div>
    <div class="ability-bank" id="second-ability" role="group" aria-label="Second ability" hidden>
      ${abilities('rank-plus')}
    </div>
  </div>`
}
export function syncRankControls(root, { order, plus }) {
  const panel = root.querySelector('.rank-options')
  const paired = canPair(order, plus)
  panel.querySelector('#second-ability').hidden = !paired
  panel.querySelector('[data-action="rank-combine"]').setAttribute('aria-pressed', String(paired))
  for (const button of panel.querySelectorAll('button[value]')) {
    const second = button.dataset.action === 'rank-plus'
    button.setAttribute('aria-pressed', String(button.value === (second ? plus : order)))
    button.disabled = paired && button.value === (second ? order : plus)
  }
}

// A chart consumes aggregate win totals only. Apply search and role filters
// after ranking to keep the position and the number of opponents stable.
export function leagueTable(field, scene = baseScene) {
  if (!field.length) return []
  const group = isTeam(field[0])
  const complete = group ? teams : roster.filter((c) => c.publisher === field[0].publisher)
  // Never sort a joint character gallery or give filtered totals a new denominator.
  if (
    field.length !== complete.length ||
    new Set(field).size !== field.length ||
    field.some((c) => !complete.includes(c))
  )
    return []
  const key = scene.arena + '-' + scene.prep
  const scores = standings[key]
  if (!scores) return []
  const normal = standings[scene.arena + '-none']
  const rows = field.map((c) => ({
    c,
    wins: scores[c.id],
    possible: field.length - 1,
    ...(group ? teamSummaries[key][c.id] : {}),
  }))
  const fresh = rows.map(({ c }) => normal[c.id])
  const sorted = rows.sort((a, b) => b.wins - a.wins || a.c.name.localeCompare(b.c.name, 'en'))
  let rank = 0
  return sorted.map((r, i) => {
    if (!i || r.wins !== sorted[i - 1].wins) rank = i + 1
    const starting = 1 + fresh.filter((n) => n > normal[r.c.id]).length
    return { ...r, rank, change: starting - rank }
  })
}

// The power board grades a team in isolation. Match wins include opponent-specific counters.
export function teamBoard(scene = baseScene, order = 'power') {
  const rows = leagueTable(teams, scene).map((row) => ({ ...row, power: teamPower(row.c, scene) }))
  if (order === 'wins') return rows
  rows.sort((a, b) => b.power - a.power || a.c.name.localeCompare(b.c.name, 'en'))
  const initial = new Map(teams.map((t) => [t.id, teamPower(t, { ...scene, prep: 'none' })]))
  const flat = [...initial.values()]
  let rank = 0
  return rows.map((r, i) => {
    if (!i || r.power !== rows[i - 1].power) rank = i + 1
    const start = 1 + flat.filter((n) => n > initial.get(r.c.id)).length
    return { ...r, rank, change: start - rank }
  })
}

export function winCell({ wins, possible, change }, scene, unit = 'wins') {
  const move = change > 0 ? 'up' : change < 0 ? 'down' : 'even'
  const delta = change ? move + ' ' + Math.abs(change) : 'no change'
  return `<span class="record">
    <span class="win-total">${wins}<small> / ${possible}</small></span>
    <span class="win-label ${scene.prep === 'none' ? '' : move}">${scene.prep === 'none' ? unit : delta}</span>
  </span>`
}
export function chartTools(forTeams = false) {
  return `<div class="method-tools"><details class="method">
    <summary><span>How we rank</span></summary>
    ${
      forTeams
        ? `<p><b>Who fights?</b> Each entry covers a team as it operated in a named comic run. We count the force it could deploy on one mission, including members without portraits. No outside help or one-off boosts. A side wins by incapacitation, surrender or removal from the fight.</p>
        <p><b>Team power.</b> We read the team’s record and grade six abilities from 1 to 10. A 5 is competent, an 8 exceptional, and a 10 among the best in this field. These are Versus Lab judgments. Open a team for its evidence, limitations and issue references.</p>
        <table class="weight-table"><caption>How much each ability counts</caption><thead><tr><th scope="col">Ability</th>${Object.values(
          prepTimes
        )
          .map(({ label }) => `<th scope="col">${label}</th>`)
          .join('')}</tr></thead><tbody>
        ${teamAxes
          .map(
            (label, i) =>
              `<tr><th scope="row">${label}</th>${Object.values(teamWeights)
                .map((w) => `<td>${w[i]}%</td>`)
                .join('')}</tr>`
          )
          .join('')}</tbody></table>
        <p>Multiply each grade by its weight and add the results on a 100-point scale. A 9 in Impact earns 27 of 30 points with no prep. Neutral ground adds zero. A city or open ocean can shift the result by −8 to +4 points depending on cover, mobility and access to resources.</p>
        <p><b>Match wins.</b> Each team faces all ${teams.length - 1} rivals. Each side gets up to one +${teamBonus} bonus when a tactic exploits a specific weakness, such as magic against physical defenses. Prepared traps require planning time. Equal fight totals go to the higher grade in ${teamTieOrder.map((i) => teamAxes[i].toLowerCase()).join(', then ')}. A win by three points or less is narrow.</p>`
        : `<p>Each character faces all ${roster.filter((c) => c.publisher === 'Marvel').length - 1} others in the same universe. Match wins counts how often our model picks that character under the selected conditions. A win can be a knockout, surrender or removal from the fight.</p>
       <p><b>Ability ranks.</b> For each ability we place every character once within their publisher, from #1 to #${roster.filter((c) => c.publisher === 'Marvel').length}. We use the version on the card and its regular equipment. In close calls, repeated feats under pressure carry more weight than a single exceptional showing. These are our editorial judgments. Open the notes on each chart for examples and sources.</p>
       <p><b>Grades.</b> Many characters can earn the same grade out of 10. Their ranks show the order within that grade. Attribute total adds all seven grades with equal weight, up to 70. The matchup model also considers how opponents counter one another.</p>
       <p><b>Combine two.</b> Pick one ability in each row. We add the two places, with the lowest sum first. If sums match, we favor the more balanced pair, then use editorial order.</p>
       <p><b>Popularity.</b> We weigh reader polls, lasting fan interest and reach in films and TV. Each version has its own place. The popularity chart includes sources. A–Z sorts by the name on the card.</p>
       <p>Editorial order is our assessment of the comic versions shown, with standard gear on neutral ground.</p>`
    }
    <p>No prep means a surprise encounter. With a week or a year, both sides get advance knowledge and time to plan. Movement is relative to no prep at the same location.</p>
    <p>${forTeams ? 'Equal totals share a rank.' : 'Only match wins and grade totals can tie.'} Filters keep the original positions. Fan votes stay separate.</p>
  </details>
  ${forTeams ? '' : '<button type="button" class="layout-switch" data-action="rank-layout">All 7 ranks</button>'}
  <button class="text-tool share-chart" data-action="share">${icon('share')} Share rankings</button></div>`
}
export function rankingRules(scene, visible = true) {
  const a = Object.fromEntries(Object.entries(arenas).map(([key, value]) => [key, value.label]))
  return `<div class="chart-rules" ${visible ? '' : 'hidden'}>
    <div class="prep-options" role="group" aria-label="Preparation time">
      ${Object.entries(prepTimes)
        .map(
          ([key, o]) =>
            `<button type="button" data-action="prep" data-prep="${key}" aria-pressed="${scene.prep === key}">${o.label}</button>`
        )
        .join('')}
    </div>
    ${selectBox('Fight location', 'arena', a, scene.arena)}
  </div>`
}
export function syncRules(root, scene, visible = true) {
  const part = root.querySelector('.chart-rules')
  part.hidden = !visible
  part.querySelector('[name="arena"]').value = scene.arena
  for (const b of part.querySelectorAll('[data-prep]'))
    b.setAttribute('aria-pressed', String(b.dataset.prep === scene.prep))
}
export const winNote = (scene) => (scene.prep === 'none' ? 'Predicted wins' : 'Wins · change vs. no prep')
