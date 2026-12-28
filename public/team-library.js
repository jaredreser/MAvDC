import { teams, teamMembers } from './teams.js'
import { leagueTable, winCell, rankingRules, chartTools, winNote, syncRules, baseScene } from './charts.js'
import { arenas, prepTimes } from './scenes.js'
import {
  head,
  clean,
  icon,
  title,
  inks,
  nameplate,
  modalTop,
  noMatches,
  selectBox,
  searchBar,
  matchURL,
} from './ui.js'

const searches = new Map(
  teams.map((t) => [
    t.id,
    clean([t.name, ...teamMembers(t).flatMap((c) => [c.name, c.identity, ...(c.aliases || [])])].join(' ')),
  ])
)
const publishers = { all: 'Both publishers', Marvel: 'Marvel', DC: 'DC' }
export function teamFilters() {
  return { search: '', publisher: 'all' }
}
function teamBrowser(q, scene) {
  return `<div class="browser">
    <div class="filters">${searchBar('Team or member', 'Find a team or a team member')}
      ${selectBox('Team publisher', 'publisher', publishers, q.publisher)}</div>
    ${scene ? rankingRules(scene) : ''}
    <div class="roster-meta"></div>
    <div class="browse-results"></div>
  </div>`
}
export function teamPage(q, scene) {
  return `<section class="library ranking teams-page">
    ${title('Team', 'rankings')}
    <p class="subheading">Only the four members shown compete. The model ranks each lineup by predicted wins against the other ${teams.length - 1} teams.</p>
    <div class="team-spotlight"></div>
    <button type="button" data-action="pick-teams" class="small-button choose-teams">${icon('change')} Choose two teams</button>
    ${chartTools(true)}${teamBrowser(q, scene)}
  </section>`
}
export function teamSpotlight(a, b, scene) {
  return `<a class="feature-duel" href="${matchURL(a, b, scene)}" data-duel>
    <span>${head(a, true)}<b>${a.name}</b></span>
    <img src="/art/vs.webp?v=6" alt="vs">
    <span><b>${b.name}</b>${head(b, true)}</span>
    <strong class="small-button">${icon('ballot')} Open</strong>
  </a>`
}
export function teamPicker(heading, q, against) {
  return `${modalTop(heading, 'fists')}
    ${against ? `<p class="opponent">${head(against, true)}<span>Facing <strong>${against.name}</strong></span></p>` : ''}
    ${teamBrowser(q)}`
}
function rankNote({ c, rank, wins, possible, narrow, memberEdges }, scene) {
  const plan = scene.prep === 'none' ? c.gamePlan : c.setup
  const split = `${wins} / ${possible} wins · ${narrow} narrow`
  const high = Math.max(...memberEdges)
  const standout = teamMembers(c)[memberEdges.indexOf(high)]
  const example =
    high > 0
      ? `The model favors ${standout.name} in ${high} of ${possible * c.members.length} individual matchups.`
      : ''
  return `<aside class="rank-note">
    <div>
      <h2>#${rank} ${c.name}</h2>
      <p>${split}</p>
    </div>
    <div><p>${plan} ${example}</p><button type="button" data-action="profile" data-id="${c.id}" class="text-tool">Compare prep times</button></div>
  </aside>`
}
export function fillTeams(root, q, scene, { choosing = false, skip = [], featured = teams } = {}) {
  const term = clean(q.search)
  const rows = choosing
    ? teams.map((c) => ({ c })).sort((a, b) => a.c.name.localeCompare(b.c.name, 'en'))
    : leagueTable(teams, scene)
  const results = rows.filter(
    ({ c }) =>
      !skip.includes(c.id) &&
      (q.publisher === 'all' || c.publisher === q.publisher) &&
      (!term || searches.get(c.id).includes(term))
  )
  if (!choosing) {
    syncRules(root, scene)
    root.querySelector('.team-spotlight').innerHTML = teamSpotlight(featured[0], featured[1], scene)
  }
  root.querySelector('.roster-meta').innerHTML =
    `<span aria-live="polite">${results.length} ${results.length === 1 ? 'team' : 'teams'}</span>
    <span>${choosing ? 'Pick a lineup' : winNote(scene)}</span>`
  const rowsHTML = results
    .map((item, i) => {
      const { c, rank } = item
      return `<li ${choosing ? '' : 'value="' + rank + '"'}><button type="button" class="rank-item squad ${rank <= 3 ? 'podium pos-' + rank : ''}" data-action="${choosing ? 'choose' : 'profile'}" data-id="${c.id}" ${inks(c)}>
      ${choosing ? '' : `<span class="rank-num">#${rank}</span>`}
      ${head(c, i < 2)}
      <span class="who">${nameplate(c)}<small>${teamMembers(c)
        .map((m) => m.name)
        .join(' · ')}</small></span>
      <span class="team-stamp ${c.publisher.toLowerCase()}">${c.publisher}</span>
      ${choosing ? '' : winCell(item, scene)}
    </button></li>`
    })
    .join('')
  root.querySelector('.browse-results').innerHTML = results.length
    ? `${choosing ? '' : rankNote(results[0], scene)}<ol class="rank-list squad-list" aria-label="${choosing ? 'Team choices' : 'Team standings'}">${rowsHTML}</ol>`
    : noMatches()
}
function teamRecord(t, scene) {
  const rows = Object.entries(prepTimes).map(([prep, { label }]) => {
    const { rank, wins, possible, narrow } = leagueTable(teams, { arena: scene.arena, prep }).find(
      ({ c }) => c === t
    )
    return `<tr ${prep === scene.prep ? 'aria-current="true"' : ''}><th scope="row">${label}</th><td>#${rank}</td><td>${wins} / ${possible}</td><td>${narrow}</td></tr>`
  })
  return `<div class="team-record"><table>
    <caption>Predictions · ${arenas[scene.arena].label}</caption>
    <thead><tr><th scope="col">Prep</th><th scope="col">Rank</th><th scope="col">Wins</th><th scope="col">Narrow wins</th></tr></thead>
    <tbody>${rows.join('')}</tbody>
  </table>
  <p>Wins include close calls. Each team gets one fight against each of the ${teams.length - 1} other four-person lineups. Fan votes stay separate.</p></div>`
}
export function teamFile(t, scene = baseScene) {
  const { memberEdges, possible } = leagueTable(teams, scene).find(({ c }) => c === t)
  return `${modalTop('Team lineup', 'cards')}
    <div class="profile squad-file" ${inks(t)}>
      <h3>${nameplate(t)}</h3>
      <p class="squad-sub">${t.publisher} · Versus Lab selection</p>
      <div class="members">${teamMembers(t)
        .map(
          (m, i) =>
            `<button type="button" data-id="${m.id}" data-team="${t.id}" data-action="profile">${head(m, true)}${nameplate(m)}<span class="solo-count">${memberEdges[i]} / ${possible * t.members.length}</span></button>`
        )
        .join('')}</div>
      <p class="member-key">${arenas[scene.arena].label} · ${prepTimes[scene.prep].label}. Each count shows how often the model favors that member one on one against the other teams’ fighters.</p>
      ${teamRecord(t, scene)}
      <div class="story">
        <h3>Working together</h3><p>${t.gamePlan}</p>
        <h3>With preparation</h3><p>${t.setup}</p>
        <h3>How to stop them</h3><p>${t.limit}</p>
      </div>
      <div class="dialog-actions">
        <button data-action="close" class="text-tool">Close lineup</button>
        <button data-action="opponent" data-id="${t.id}" class="big-button">Choose opponent</button>
      </div>
    </div>`
}
