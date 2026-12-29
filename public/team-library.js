import { teams, representatives, teamAxes, teamCriteria, teamWeights } from './teams.js'
import { meter } from './library.js'
import { teamBoard, winCell, rankingRules, chartTools, winNote, syncRules, baseScene } from './charts.js'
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
  attributeFooter,
} from './ui.js'

const searches = new Map(
  teams.map((t) => [
    t.id,
    clean(
      [
        t.name,
        t.era,
        t.scope,
        ...representatives(t).flatMap((c) => [c.name, c.identity, ...(c.aliases || [])]),
      ].join(' ')
    ),
  ])
)
const publishers = { all: 'Both publishers', Marvel: 'Marvel', DC: 'DC' }
export function teamFilters() {
  return { search: '', publisher: 'all', order: 'power' }
}
function teamBrowser(q, scene) {
  return `<div class="browser">
    <div class="filters">${searchBar('Team, era or name', 'Search teams, eras and roster notes')}
      ${selectBox('Team publisher', 'publisher', publishers, q.publisher)}
      ${scene ? selectBox('Rank by', 'order', { power: 'Team power', wins: 'Match wins' }, q.order, 'rank-by') : ''}</div>
    ${scene ? rankingRules(scene) : ''}
    <div class="roster-meta"></div>
    <div class="browse-results"></div>
  </div>`
}
export function teamPage(q, scene) {
  return `<section class="library ranking teams-page">
    ${title('Team', 'rankings')}
    <p class="subheading">We ranked ${teams.length} full teams. Tap a name to see who was on the team at the time and how we scored them.</p>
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
function rankNote({ c, rank, power, wins, possible }, scene) {
  const plan = scene.prep === 'none' ? c.gamePlan : c.setup
  return `<aside class="rank-note">
    <div>
      <h2>#${rank} ${c.name}</h2>
      <p>${power} power · ${wins} of ${possible} wins</p>
    </div>
    <div><p>${plan}</p><button type="button" data-action="profile" data-id="${c.id}" class="text-tool">Why this rank?</button></div>
  </aside>`
}
function teamStrip(t) {
  const faces = representatives(t)
  if (!faces.length) return ''
  return `<span class="team-strip" aria-hidden="true">${faces
    .slice(0, 6)
    .map((c) => head(c))
    .join('')}${faces.length > 6 ? `<b>+${faces.length - 6}</b>` : ''}</span>`
}
export function fillTeams(root, q, scene, { choosing = false, skip = [], featured = teams } = {}) {
  const term = clean(q.search)
  const rows = choosing
    ? teams.map((c) => ({ c })).sort((a, b) => a.c.name.localeCompare(b.c.name, 'en'))
    : teamBoard(scene, q.order)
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
    <span>${choosing ? 'Pick a team' : q.order === 'wins' ? winNote(scene) : scene.prep === 'none' ? 'Power score' : 'Power · change vs. no prep'}</span>`
  const rowsHTML = results
    .map((item, i) => {
      const { c, rank } = item
      return `<li ${choosing ? '' : 'value="' + rank + '"'}><button type="button" class="rank-item squad ${rank <= 3 ? 'podium pos-' + rank : ''}" data-action="${choosing ? 'choose' : 'profile'}" data-id="${c.id}" ${inks(c)}>
      ${choosing ? '' : `<span class="rank-num">#${rank}</span>`}
      ${head(c, i < 2)}
      <span class="who">${nameplate(c)}<small><span class="team-source">${c.publisher} · </span>${c.era}</small>${teamStrip(c)}</span>
      <span class="team-stamp ${c.publisher.toLowerCase()}">${c.publisher}</span>
      ${choosing ? '' : q.order === 'wins' ? winCell(item, scene) : winCell({ wins: item.power, possible: 100, change: item.change }, scene, 'power')}
    </button></li>`
    })
    .join('')
  root.querySelector('.browse-results').innerHTML = results.length
    ? `${choosing ? '' : rankNote(results[0], scene)}<ol class="rank-list squad-list" aria-label="${choosing ? 'Team choices' : 'Team standings'}">${rowsHTML}</ol>`
    : noMatches()
}
function teamRecord(t, scene) {
  const rows = Object.entries(prepTimes).map(([prep, { label }]) => {
    const { rank, power, wins, possible, narrow } = teamBoard({ arena: scene.arena, prep }).find(
      ({ c }) => c === t
    )
    return `<tr ${prep === scene.prep ? 'aria-current="true"' : ''}><th scope="row">${label}</th><td>#${rank}</td><td>${power}</td><td>${wins} / ${possible}</td><td>${narrow}</td></tr>`
  })
  return `<div class="team-record"><table>
    <caption>Predictions · ${arenas[scene.arena].label}</caption>
    <thead><tr><th scope="col">Prep</th><th scope="col">Power rank</th><th scope="col">Power</th><th scope="col">Wins</th><th scope="col">Narrow wins</th></tr></thead>
    <tbody>${rows.join('')}</tbody>
  </table>
  <p>Team power sets the rank above. For match wins, we also check how each team’s strengths play against its ${teams.length - 1} rivals. Wins by three points or less count as narrow.</p></div>`
}
function teamGrades(t, scene, score) {
  const weights = teamWeights[scene.prep]
  const location = t.terrain[scene.arena]
  return `<div class="team-grades">
    <h3>How they score</h3>
    <p>${t.assessment}</p>
    <p>${prepTimes[scene.prep].label} · Grades are out of 10. The weight tells you how many points a perfect 10 earns.</p>
    <dl>${teamAxes
      .map(
        (axis, i) => `<div>
        <dt>${axis}</dt><dd>${meter(t.stats[i], i)}<b>${t.stats[i]}</b></dd>
        <dd>${(t.stats[i] * weights[i]) / 10} / ${weights[i]} pts</dd>
        <dd>${teamCriteria[i]}</dd>
      </div>`
      )
      .join('')}</dl>
    ${attributeFooter(t)}
    <div class="team-total"><span>Weighted base <b>${score - location}</b></span><span>${arenas[scene.arena].label} <b>${location > 0 ? '+' : ''}${location}</b></span><span>Power <b>${score}</b></span></div>
  </div>`
}
export function teamFile(t, scene = baseScene) {
  const { rank, power } = teamBoard(scene).find(({ c }) => c === t)
  const faces = representatives(t)
  return `${modalTop('Team profile', 'cards')}
    <article class="profile squad-file" ${inks(t)}>
      <header class="squad-title">
        ${head(t, true)}<div><h3>${nameplate(t)}</h3>
        <p class="squad-sub">${t.publisher} · ${t.era}</p>
        <p class="file-rank">#${rank} in team power · <span>${power} / 100</span></p></div>
      </header>
      <div class="story">
        <h3>Who fights</h3><p>${t.scope}</p>
        <h3>In the comics</h3><p>${t.feat}</p>
        <h3>What holds them back</h3><p>${t.limit}</p>
        <div class="sources">
          <h3>Reading list</h3><p>${t.reading}</p>
          <ul>${t.links.map(({ url, label }) => `<li><a href="${url.replaceAll('&', '&amp;')}" target="_blank" rel="noopener noreferrer">${icon('link')}<span>${label}</span></a></li>`).join('')}</ul>
        </div>
        <h3>With no warning</h3><p>${t.gamePlan}</p>
        <h3>With preparation</h3><p>${t.setup}</p>
      </div>
      ${teamGrades(t, scene, power)}
      ${teamRecord(t, scene)}
      ${
        faces.length
          ? `<div class="squad-gallery">
        <h3>In the gallery</h3>
        <p>Here are a few members with their own profiles. Some portraits show them at a different point in their careers. We scored the whole team.</p>
        <div class="members">${faces.map((m) => `<button type="button" data-id="${m.id}" data-team="${t.id}" data-action="profile">${head(m)}${nameplate(m)}</button>`).join('')}</div>
      </div>`
          : ''
      }
      <div class="dialog-actions">
        <button data-action="share-team" data-id="${t.id}" class="text-tool">${icon('share')} Share team</button>
        <button data-action="opponent" data-id="${t.id}" class="big-button">Choose opponent</button>
      </div>
    </article>`
}
