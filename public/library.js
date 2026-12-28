import { axes, roster, lookup } from './characters.js'
import {
  badge,
  head,
  icon,
  modalTop,
  selectBox,
  sizeName,
  sticker,
  title,
  variant,
  inks,
  nameplate,
  clean,
  searchBar,
  noMatches,
  matchURL,
} from './ui.js'
import {
  baseScene,
  metrics,
  leagueTable,
  winCell,
  winNote,
  chartTools,
  rankingRules,
  syncRules,
} from './charts.js'
import { related } from './counterparts.js'

const searchIndex = new Map(
  roster.map((c) => [
    c.id,
    clean([c.name, c.identity, c.version, ...(c.aliases || []), ...c.abilities].join(' ')),
  ])
)
const publishers = { all: 'All publishers', DC: 'DC', Marvel: 'Marvel' }
const roles = {
  all: 'All roles',
  Hero: 'Heroes',
  Villain: 'Villains',
  Antihero: 'Antiheroes',
  Cosmic: 'Cosmic beings',
}
const editions = { all: 'Full roster', recent: 'New arrivals', original: 'Original 36' }
// This is a shelf of featured faces, independent of the rankings.
const featuredIds = [201, 225, 4, 206, 234, 202, 1, 2, 230, 205, 227, 16, 3, 209, 210, 237]
const catalog = [
  ...featuredIds.map((id) => lookup.get(id)),
  ...roster.filter((c) => !featuredIds.includes(c.id)),
]

export function filters(publisher = 'all') {
  return { search: '', publisher, role: 'all', order: 'wins', edition: 'all' }
}
export function filterRoster(query, skip = []) {
  const find = clean(query.search)
  return catalog.filter(
    (c) =>
      !skip.includes(c.id) &&
      (query.publisher === 'all' || query.publisher === c.publisher) &&
      (query.role === 'all' || query.role === c.role) &&
      (!(query.original || query.edition === 'original') || c.original) &&
      (query.edition !== 'recent' || c.id > 200) &&
      (!find || searchIndex.get(c.id).includes(find))
  )
}
// Filter by publisher before sorting or assigning ranks. No mixed chart.
export function rankings(publisher, order = 'overall', scene = baseScene) {
  if (publisher !== 'Marvel' && publisher !== 'DC') return []
  const series = roster.filter((c) => c.publisher === publisher)
  if (order === 'overall') return series.sort((a, b) => a.rank - b.rank).map((c) => ({ c, rank: c.rank }))
  if (order === 'wins') return leagueTable(series, scene)
  if (!Object.hasOwn(metrics, order)) return []
  const i = Number(order.slice(5))
  series.sort((a, b) => b.stats[i] - a.stats[i] || a.name.localeCompare(b.name, 'en'))
  let rank = 0
  return series.map((c, index) => {
    if (!index || series[index - 1].stats[i] !== c.stats[i]) rank = index + 1
    return { c, rank }
  })
}
function tools(f, ranking, scene) {
  return `<div class="filters">
    ${searchBar('Name, identity or power', 'Search characters')}
    ${ranking ? '' : selectBox('Publisher', 'publisher', publishers, f.publisher)}
    ${selectBox('Role', 'role', roles, f.role)}
    ${ranking ? selectBox('Rank by', 'order', metrics, f.order, 'rank-by') : selectBox('Edition', 'edition', editions, f.edition)}
  </div>
  ${ranking ? rankingRules(scene, f.order === 'wins') : ''}
  <div class="roster-meta"></div><div class="browse-results"></div>`
}
export function library(ranking, f, scene = baseScene) {
  const publisher = f.publisher === 'DC' ? 'DC' : 'Marvel'
  return `<section class="library ${ranking ? 'ranking ' + publisher.toLowerCase() + '-chart' : ''}">
    ${ranking ? title(publisher, 'rankings') : title('Character', 'roster')}
    <p class="subheading">${
      ranking
        ? 'Choose match wins, an ability or editorial order.'
        : 'Explore all ' +
          roster.length +
          ' profiles. Tap a portrait for powers, a biography and a comic to read.'
    }</p>
    ${ranking ? chartTools() : ''}
    <div class="browser">${tools(f, ranking, scene)}</div>
  </section>`
}
export function picker(heading, f, against) {
  return `${modalTop(heading, 'cards')}<div class="browser">
    ${against ? `<p class="opponent">${head(against, true)}<span>Facing <strong>${against.name}</strong></span></p>` : ''}
    ${tools(f, false)}</div>`
}
function item(c, choosing) {
  return `<button class="thumbnail ${sizeName(c)}" data-id="${c.id}" data-action="${choosing ? 'choose' : 'profile'}" ${inks(c)}>
    <span>${head(c)}${badge(c)}</span>
    ${nameplate(c)}<small>${variant(c)}</small>
  </button>`
}
function row(entry, order, scene) {
  const { c, rank } = entry
  const score = c.stats[Number(order.slice(5))]
  const data =
    order === 'wins'
      ? winCell(entry, scene)
      : order === 'overall'
        ? `<span class="signature">${c.abilities[0]}</span><span class="role">${c.role}</span>`
        : `<span class="meter"><span style="width:${score * 10}%"></span></span><strong class="score">${score}<span>/10</span></strong>`
  return `<li value="${rank}"><button class="rank-item ${rank <= 3 ? 'podium pos-' + rank : ''}" data-action="profile" data-id="${c.id}" ${inks(c)}>
    <span class="rank-num">#${rank}</span>${head(c, rank <= 4)}
    <span class="who">${nameplate(c)}<small>${variant(c)}</small></span>
    ${data}
  </button></li>`
}
export function fillBrowser(el, f, { choosing = false, ranking = false, skip = [], scene = baseScene } = {}) {
  const show = filterRoster(f, skip)
  const matches = ranking ? rankings(f.publisher, f.order, scene).filter(({ c }) => show.includes(c)) : show
  const n = matches.length
  const info = !ranking
    ? ''
    : f.order === 'wins'
      ? winNote(scene)
      : f.order === 'overall'
        ? 'Editorial order'
        : metrics[f.order] + ' out of 10'
  if (ranking) syncRules(el, scene, f.order === 'wins')
  el.querySelector('.roster-meta').innerHTML =
    `<span aria-live="polite">${n} character${n === 1 ? '' : 's'}</span><span>${info}</span>`
  const results = el.querySelector('.browse-results')
  if (!n) results.innerHTML = noMatches()
  else if (ranking)
    results.innerHTML = `<ol class="rank-list" aria-label="${f.publisher} · ${metrics[f.order]}">${matches.map((obj) => row(obj, f.order, scene)).join('')}</ol>`
  else results.innerHTML = `<div class="thumb-grid">${matches.map((c) => item(c, choosing)).join('')}</div>`
}

function connections(c, scene) {
  const options = related(c)
  if (!options.length) return ''
  return `<div class="connections">
    <h3>Comic counterparts</h3>
    ${options.map((m) => `<a class="text-tool" data-duel href="${matchURL(c, m, scene)}">${head(m)}<span>Face ${m.name}</span></a>`).join('')}
  </div>`
}

export function bothFiles(a, b, scene) {
  return `${modalTop('Meet the pair', 'cards')}<div class="profile two-files">
    ${[a, b]
      .map(
        (
          c
        ) => `<article><button data-action="profile" data-id="${c.id}">${head(c, true)}${nameplate(c)}</button>
      <div><p>${c.powers}</p><button class="text-tool" data-action="profile" data-id="${c.id}">Open profile</button></div>
    </article>`
      )
      .join('')}
    <div class="dialog-actions"><button data-action="close" class="text-tool">Close</button><a class="big-button" data-duel href="${matchURL(a, b, scene)}">Open matchup</a></div>
  </div>`
}
const escapeRef = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
export function profile(c, scene = baseScene, back) {
  return `${modalTop('Character file', 'cards')}
  <div class="profile" ${inks(c)}>
    <div class="id-card">
      <div class="id-head">${head(c, true)}${badge(c)}</div>
      <div>
        <h3 class="nameplate">${c.name}</h3>
        <strong>${c.identity}</strong>
        <p>${c.role} · ${c.id === 86 ? 'Pictured as a child. Ranked as his future adult self.' : c.version}</p>
        <div class="tags">${c.abilities.map((a) => `<span>${a}</span>`).join('')}</div>
      </div>
    </div>
    <div class="story">
      <h3>Biography</h3><p>${c.bio}</p>
      <h3>Powers &amp; abilities</h3><p>${c.powers}</p>
    </div>
    <div class="profile-body">
      <div class="ratings">
        <h3>Ability ratings</h3>
        ${axes.map((name, i) => `<div class="rating"><span>${name}</span><span class="meter"><span style="width:${c.stats[i] * 10}%"></span></span><b>${c.stats[i]}</b></div>`).join('')}
        <small>Editorial ratings out of 10</small>
      </div>
      <div class="notes">
        <h3>Best move</h3><p>${c.edge}</p>
        <h3>Weak spot</h3><p>${c.limit}</p>
      </div>
    </div>
    ${connections(c, scene)}
    <div class="issue">${sticker('book')}<div><span>Suggested reading</span><strong>${c.reading}</strong>
        <a class="source" target="_blank" rel="noopener noreferrer" href="${escapeRef(c.sourceURL)}">${escapeRef(c.sourceTitle)}</a></div></div>
    <div class="dialog-actions">${back ? `<button data-action="profile" data-id="${back.id}" class="text-tool">Back to lineup</button>` : '<button data-action="close" class="text-tool">Close file</button>'}
      <button data-action="opponent" class="big-button" data-id="${c.id}">Choose opponent</button>
    </div>
  </div>`
}
