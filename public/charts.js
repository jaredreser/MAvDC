import { axes, roster } from './characters.js'
import { teams, isTeam } from './teams.js'
import { arenas, prepTimes } from './scenes.js'
import { standings } from './standings.js'
import { icon, selectBox } from './ui.js'

export const metrics = {
  wins: 'Match wins',
  ...Object.fromEntries(axes.map((s, i) => ['stat-' + i, s])),
  overall: 'Editorial order',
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
  const scores = standings[scene.arena + '-' + scene.prep]
  if (!scores) return []
  const normal = standings[scene.arena + '-none']
  const rows = field.map((c) => ({ c, wins: scores[c.id], possible: field.length - 1 }))
  const fresh = rows.map(({ c }) => normal[c.id])
  const sorted = rows.sort((a, b) => b.wins - a.wins || a.c.name.localeCompare(b.c.name, 'en'))
  let rank = 0
  return sorted.map((r, i) => {
    if (!i || r.wins !== sorted[i - 1].wins) rank = i + 1
    const starting = 1 + fresh.filter((n) => n > normal[r.c.id]).length
    return { ...r, rank, change: starting - rank }
  })
}

export function winCell({ wins, possible, change }, scene) {
  const move = change > 0 ? 'up' : change < 0 ? 'down' : 'even'
  const delta = change ? move + ' ' + Math.abs(change) : 'no change'
  return `<span class="record">
    <span class="win-total">${wins}<small> / ${possible}</small></span>
    <span class="win-label ${scene.prep === 'none' ? '' : move}">${scene.prep === 'none' ? 'wins' : delta}</span>
  </span>`
}
export function chartTools(forTeams = false) {
  return `<div class="method-tools"><details class="method">
    <summary>How we rank</summary>
    ${
      forTeams
        ? `<p>Each team faces the other ${teams.length - 1} in a four-on-four fight. These are our selected lineups across comic eras. Open a row to see who’s on the team or challenge another lineup.</p>
       <p>The model checks all 16 individual matchups. It weighs how well each side can pair off, cover teammates and set up a plan. A single powerhouse can’t earn more than one win per opposing team.</p>`
        : `<p>Each character faces all ${roster.filter((c) => c.publisher === 'Marvel').length - 1} others in the same universe. Match wins counts how often our model picks that character under the selected conditions. A win can be a knockout, surrender or removal from the fight.</p>
       <p>Editorial order is our assessment of the comic versions shown, with standard gear on neutral ground. An ability chart ranks just one attribute out of 10. Speed measures pace and reaction time. Agility measures balance, dodging and changes of direction.</p>`
    }
    <p>No prep means a surprise encounter. With a week or a year, both sides get advance knowledge and time to plan. Movement is relative to no prep at the same location.</p>
    <p>Equal totals share a rank. Filters keep the original positions. Fan votes stay separate.</p>
  </details>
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
