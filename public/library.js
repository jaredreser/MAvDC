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
  attributeFooter,
  attributeTotal,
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
import { arrivals, previousArrivals } from './arrivals.js'
import { abilityTable, rankLink, syncAbilityView } from './ability-views.js'

// The classic founding seven are a reading list. The team chart covers the
// 1997 lineup, which has different people behind two of these mantles.
const founders = [1, 11, 3, 330, 346, 15, 37]
const searchIndex = new Map(
  roster.map((c) => [
    c.id,
    clean(
      [
        c.name, c.identity, c.version, ...(c.aliases || []), ...c.abilities,
        founders.includes(c.id) ? 'Justice League founders JLA' : '',
      ].join(' ')
    ),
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
export const editions = {
  all: 'Full roster',
  recent: 'New arrivals',
  previous: 'Previous 50',
  original: 'Original 36',
  founders: 'Justice League founders',
}
const fromIds = (ids) => Array.from(ids, (id) => lookup.get(id))
const shelves = new Map([
  ['recent', fromIds(arrivals.keys())],
  ['previous', fromIds(previousArrivals.keys())],
  ['founders', fromIds(founders)],
])
// This is a shelf of featured faces, independent of the rankings.
const featuredIds = [
  1, 40, 11, 12, 3, 2, 8, 26, 4, 13, 16, 14, 28, 254, 6, 15, 201, 30, 7, 55, 56, 45, 202, 36,
]
function browseOrder() {
  const opening = featuredIds.map((id) => lookup.get(id))
  const rest = roster.filter((c) => !featuredIds.includes(c.id))
  const early = rest.filter((c) => c.id <= 200)
  // Interleave editions in a stable order after the headliners.
  const middle = rest.filter((c) => c.id > 200 && !arrivals.has(c.id) && !previousArrivals.has(c.id))
  const groups = [shelves.get('recent'), shelves.get('previous'), middle]
  const expansion = groups
    .flatMap((group) => group.map((c, i) => ({ c, position: i / group.length })))
    .sort((a, b) => a.position - b.position)
    .map(({ c }) => c)
  // Space later additions evenly through the remaining catalog. Filtering
  // uses this same order in both the full gallery and the opponent picker.
  let i = 0,
    j = 0
  return opening.concat(
    rest.map((_, k) => ((k + 1) * expansion.length >= (j + 1) * rest.length ? expansion[j++] : early[i++]))
  )
}
const catalog = browseOrder()

export function filters(publisher = 'all') {
  return { search: '', publisher, role: 'all', order: 'wins', edition: 'all', table: false }
}
export function filterRoster(query, skip = []) {
  const find = clean(query.search)
  return (shelves.get(query.edition) || catalog).filter(
    (c) =>
      !skip.includes(c.id) &&
      (query.publisher === 'all' || query.publisher === c.publisher) &&
      (query.role === 'all' || query.role === c.role) &&
      (!(query.original || query.edition === 'original') || c.original) &&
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
  if (order.startsWith('stat-')) {
    const i = Number(order.slice(5))
    return series.map((c) => ({ c, rank: c.abilityRanks[i] })).sort((a, b) => a.rank - b.rank)
  }
  series.sort((a, b) => attributeTotal(b) - attributeTotal(a) || a.name.localeCompare(b.name, 'en'))
  let rank = 0
  return series.map((c, index) => {
    if (!index || attributeTotal(series[index - 1]) !== attributeTotal(c)) rank = index + 1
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
  ${ranking ? rankingRules(scene, f.order === 'wins') + '<div class="rank-context"></div>' : ''}
  <div class="roster-meta"></div><div class="browse-results"></div>`
}
function shelfNote(edition, scene) {
  const next = new URLSearchParams({ view: 'characters' })
  const showAll = edition !== 'all' && edition !== 'original'
  if (!showAll) next.set('edition', 'recent')
  if (scene.arena !== 'neutral') next.set('arena', scene.arena)
  if (scene.prep !== 'none') next.set('prep', scene.prep)
  const lead = {
    recent: arrivals.size + ' new arrivals. Pick a portrait to see powers and a suggested fight.',
    previous: 'The previous 50 arrivals, starting with the Fantastic Four.',
    founders: 'The seven founding members of the original Justice League of America.',
    original: 'The 36 characters on the list that started Versus Lab.',
  }[edition] || 'Explore all ' + roster.length + ' profiles.'
  const action = showAll ? 'Browse the full roster' : 'See the ' + arrivals.size + ' new arrivals'
  return lead + ' <a class="new-link" data-duel href="/?' + next + '">' + action + '</a>'
}
export function library(ranking, f, scene = baseScene) {
  const publisher = f.publisher === 'DC' ? 'DC' : 'Marvel'
  return `<section class="library ${ranking ? 'ranking ' + publisher.toLowerCase() + '-chart' : ''}">
    ${ranking ? title(publisher, 'rankings') : title('Character', 'roster')}
    <p class="subheading">${
      ranking
        ? 'Each ability ranks everyone from #1 to #' + roster.filter((c) => c.publisher === publisher).length +
          '. Grades can match, but every rank is unique.'
        : shelfNote(f.edition, scene)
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
// Each axis keeps the same ink on the shelf, in a file and in both columns of a verdict.
export function meter(value, i) {
  return `<span class="meter" aria-hidden="true" data-axis="${i}"><span style="width:${value * 10}%"></span></span>`
}
function abilityBars(c, scene) {
  const bars = axes
    .map(
      (name, i) =>
        `<span class="rating"><span>${name}</span>${meter(c.stats[i], i)}<b>${c.stats[i]}</b>${scene ? rankLink(c, i, scene) : ''}</span>`
    )
    .join('')
  return bars + attributeFooter(c)
}
function item(c, choosing, charts) {
  if (charts)
    return `<button class="file-card ${sizeName(c)}" data-id="${c.id}" data-action="${choosing ? 'choose' : 'profile'}" ${inks(c)}>
    <span class="card-identity">
      <span class="card-art">${head(c)}${badge(c)}</span>
      ${nameplate(c)}<small>${variant(c)}</small>
    </span>
    <span class="card-bars">${abilityBars(c)}</span>
  </button>`
  return `<button class="thumbnail ${sizeName(c)}" data-id="${c.id}" data-action="${choosing ? 'choose' : 'profile'}" ${inks(c)}>
    <span>${head(c)}${badge(c)}</span>
    ${nameplate(c)}<small>${variant(c)}</small>
  </button>`
}
function row(entry, order, scene) {
  const { c, rank } = entry
  const total = order === 'total'
  const score = total ? attributeTotal(c) : c.stats[Number(order.slice(5))]
  const data =
    order === 'wins'
      ? winCell(entry, scene)
      : order === 'overall'
        ? `<span class="signature">${c.abilities[0]}</span><span class="role">${c.role}</span>`
        : `${total ? meter(score / axes.length, 'total') : meter(score, Number(order.slice(5)))}<strong class="score">${score}<span>/${total ? axes.length * 10 : 10}</span></strong>`
  return `<li value="${rank}" id="rank-${c.id}"><button class="rank-item ${rank <= 3 ? 'podium pos-' + rank : ''}" data-action="profile" data-id="${c.id}" ${inks(c)}>
    <span class="rank-num">#${rank}</span>${head(c, rank <= 4)}
    <span class="who">${nameplate(c)}<small>${variant(c)}</small></span>
    ${data}
  </button></li>`
}
export function fillBrowser(el, f, { choosing = false, ranking = false, skip = [], scene = baseScene } = {}) {
  const show = filterRoster(f, skip)
  const rows = ranking ? rankings(f.publisher, f.order, scene) : []
  const matches = ranking ? rows.filter(({ c }) => show.includes(c)) : show
  const table = ranking && f.table && f.order.startsWith('stat-')
  const n = matches.length
  const charts = f.charts ?? !choosing
  const info = !ranking
    ? `<span class="shelf-switch" role="group" aria-label="Roster display">
      <button type="button" data-action="shelf" value="ratings" aria-pressed="${charts}">Abilities</button>
      <button type="button" data-action="shelf" value="faces" aria-pressed="${!charts}">Portraits</button>
    </span>`
    : f.order === 'wins'
      ? winNote(scene)
      : f.order === 'overall'
        ? 'Editorial order'
        : metrics[f.order] + ' out of ' + (f.order === 'total' ? axes.length * 10 : 10)
  if (ranking) {
    syncRules(el, scene, f.order === 'wins')
    syncAbilityView(el, f, rows)
  } else if (!choosing) {
    const note = el.querySelector('.subheading')
    if (note) note.innerHTML = shelfNote(f.edition, scene)
  }
  el.querySelector('.roster-meta').innerHTML =
    `<span aria-live="polite">${n} character${n === 1 ? '' : 's'}${table ? ' · By ' + metrics[f.order] : ''}</span>` +
    (table
      ? `<button type="button" class="rank-export" data-action="rank-csv">Download all ${rows.length} · CSV</button>`
      : `<span>${info}</span>`)
  const results = el.querySelector('.browse-results')
  if (!n) results.innerHTML = noMatches()
  else if (table) results.innerHTML = abilityTable(f.publisher, f.order, matches)
  else if (ranking)
    results.innerHTML = `<ol class="rank-list" aria-label="${f.publisher} · ${metrics[f.order]}">${matches.map((obj) => row(obj, f.order, scene)).join('')}</ol>`
  else
    results.innerHTML = `<div class="${charts ? 'card-grid' : 'thumb-grid'}">${matches.map((c) => item(c, choosing, charts)).join('')}</div>`
}

function connections(c, scene) {
  const suggestion = arrivals.get(c.id) || previousArrivals.get(c.id)
  const rival = suggestion && lookup.get(suggestion.rival)
  const options = related(c).filter((m) => m !== rival)
  const suggested = rival ? `<div class="connections suggested">
    <h3>Suggested matchup</h3>
    <a class="text-tool" data-duel href="${matchURL(c, rival, scene)}">${head(rival)}<span>Face ${rival.name}</span></a>
    <p>${suggestion.question}</p>
  </div>` : ''
  if (!options.length) return suggested
  return suggested + `<div class="connections">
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
        <small>Grade out of 10 · ${c.publisher} rank</small>
        ${abilityBars(c, scene)}
        <small>Select a rank to see the full chart.</small>
      </div>
      <div class="notes">
        <h3>Best move</h3><p>${c.edge}</p>
        <h3>Weak spot</h3><p>${c.limit}</p>
      </div>
    </div>
    ${connections(c, scene)}
    <div class="issue">${sticker('book')}<div><span>Suggested reading</span><strong>${c.reading}</strong>
        <a class="source" target="_blank" rel="noopener noreferrer" href="${escapeRef(c.sourceURL)}">${escapeRef(c.sourceTitle)}</a></div></div>
    <div class="dialog-actions">${back ? `<button data-action="profile" data-id="${back.id}" class="text-tool">Back to team</button>` : '<button data-action="close" class="text-tool">Close file</button>'}
      <button data-action="opponent" class="big-button" data-id="${c.id}">Choose opponent</button>
    </div>
  </div>`
}
