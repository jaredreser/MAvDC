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
  searchKeys,
  searchBar,
  noMatches,
  matchURL,
  attributeFooter,
  attributeTotal,
} from './ui.js'
import {
  baseScene,
  metrics,
  canPair,
  chartLabel,
  rankControls,
  syncRankControls,
  leagueTable,
  winCell,
  winNote,
  chartTools,
  rankingRules,
  syncRules,
} from './charts.js'
import { related } from './counterparts.js'
import { arrivals, priorArrivals, previousArrivals } from './arrivals.js'
import { abilityTable, rankLink, popularityLink, syncAbilityView } from './ability-views.js'
import { popularityRank } from './popularity.js'
import { indexedIds, mindOrder, mindURL } from './mind-links.js'

// The classic founding seven are a reading list. The team chart covers the
// 1997 lineup, which has different people behind two of these mantles.
const founders = [1, 11, 3, 330, 346, 15, 37]
const searchIndex = new Map(
  roster.map((c) => [
    c.id,
    searchKeys([
      c.name, c.identity, c.version, ...(c.aliases || []), ...c.abilities,
      founders.includes(c.id) ? 'Justice League founders JLA' : '',
    ]),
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
  minds: 'Great minds',
  prior: 'Previous 44',
  previous: 'Fantastic Four collection',
  original: 'Original 36',
  founders: 'Justice League founders',
}
const fromIds = (ids) => Array.from(ids, (id) => lookup.get(id))
// A reading list in alphabetical order. Intelligence ranks stay publisher-specific.
const minds = fromIds([
  351, 352, 353, 354, 355, 356, 357, 358, 359, 360, 361, 362, 363, 364, 365,
  376, 377, 378, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390,
]).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))
const shelves = new Map([
  ['recent', fromIds(arrivals.keys())],
  ['minds', minds],
  ['prior', fromIds(priorArrivals.keys())],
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
  const groups = ['recent', 'prior', 'previous'].map((key) => shelves.get(key))
  const collected = new Set(groups.flat())
  groups.push(rest.filter((c) => c.id > 200 && !collected.has(c)))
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
  return { search: '', publisher, role: 'all', order: 'wins', plus: '', edition: 'all', table: false }
}
export function filterRoster(query, skip = []) {
  const find = clean(query.search)
  const matches = (shelves.get(query.edition) || catalog).filter(
    (c) =>
      !skip.includes(c.id) &&
      (query.publisher === 'all' || query.publisher === c.publisher) &&
      (query.role === 'all' || query.role === c.role) &&
      (!(query.original || query.edition === 'original') || c.original) &&
      (!find || searchIndex.get(c.id).some((key) => key.startsWith(find)))
  )
  if (!find) return matches
  const priority = (c) => clean(c.name) === find ? 0 : clean(c.identity) === find ? 1 : 2
  return matches.sort((a, b) => priority(a) - priority(b))
}
const byName = new Intl.Collator('en', { sensitivity: 'base', ignorePunctuation: true, numeric: true })

// Filter by publisher before sorting or assigning ranks. No mixed chart.
export function rankings(publisher, order = 'overall', scene = baseScene, plus = '') {
  if (publisher !== 'Marvel' && publisher !== 'DC') return []
  const series = roster.filter((c) => c.publisher === publisher)
  if (order === 'overall') return series.sort((a, b) => a.rank - b.rank).map((c) => ({ c, rank: c.rank }))
  if (order === 'wins') return leagueTable(series, scene)
  if (order === 'popularity')
    return series.map((c) => ({ c, rank: popularityRank(c) })).sort((a, b) => a.rank - b.rank)
  if (order === 'alphabetical')
    return series.sort((a, b) => byName.compare(a.name, b.name) || a.id - b.id)
      .map((c, i) => ({ c, rank: i + 1 }))
  if (!Object.hasOwn(metrics, order)) return []
  if (order.startsWith('stat-')) {
    const i = Number(order.slice(5))
    if (canPair(order, plus)) {
      const j = Number(plus.slice(5))
      // Favor the better weaker rank for equal sums. Reversing the
      // selected abilities must leave the entire ranking unchanged.
      return series.map((c) => {
        const first = c.abilityRanks[i], second = c.abilityRanks[j]
        return { c, first, second, sum: first + second }
      }).sort((a, b) => a.sum - b.sum ||
        Math.max(a.first, a.second) - Math.max(b.first, b.second) || a.c.rank - b.c.rank)
        .map((entry, i) => ({ ...entry, rank: i + 1 }))
    }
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
  return `${ranking ? rankControls() : ''}<div class="filters">
    ${searchBar(ranking ? 'Name or power' : 'Name, identity or power', 'Search characters')}
    ${ranking ? '' : selectBox('Publisher', 'publisher', publishers, f.publisher)}
    ${selectBox('Role', 'role', roles, f.role)}
    ${ranking ? '' : selectBox('Edition', 'edition', editions, f.edition)}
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
    recent: arrivals.size + ' new arrivals. Tap a face to see what they can do and who we’d put them up against.',
    minds: '30 inventors and strategists, listed by name. Tap the number next to Intelligence in any profile to see the rankings.',
    prior: 'The 44 characters we added after the Fantastic Four, from Spider-Gwen to Firefly.',
    previous: '50 profiles, starting with the four founding members of the Fantastic Four.',
    founders: 'The seven founding members of the original Justice League of America.',
    original: 'The 36 names on Jared and Andrew’s original list.',
  }[edition] || 'Tap any of the ' + roster.length + ' portraits to see powers, stats and reading picks.'
  const action = showAll ? 'Browse the full roster' : 'See the ' + arrivals.size + ' new arrivals'
  return lead + ' <a class="new-link" data-duel href="/?' + next + '">' + action + '</a>'
}
export function library(ranking, f, scene = baseScene) {
  const publisher = f.publisher === 'DC' ? 'DC' : 'Marvel'
  return `<section class="library ${ranking ? 'ranking ' + publisher.toLowerCase() + '-chart' : ''}">
    ${ranking ? title(publisher, 'rankings') : title('Character', 'roster')}
    <p class="subheading">${
      ranking
        ? 'Rank all ' + roster.filter((c) => c.publisher === publisher).length +
          ' characters by one ability or combine two.'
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
function rowData(entry, order, plus, scene) {
  const { c, first, second, sum } = entry
  if (order === 'wins') return winCell(entry, scene)
  if (sum !== undefined) return `<span class="rank-sum">
    <span data-axis="${order.slice(5)}"><span class="sr-only">${metrics[order]} </span>#${first}</span> +
    <span data-axis="${plus.slice(5)}"><span class="sr-only">${metrics[plus]} </span>#${second}</span> =
    <strong>${sum}</strong></span>`
  if (order === 'overall' || order === 'popularity' || order === 'alphabetical')
    return `<span class="signature">${c.abilities[0]}</span><span class="role">${c.role}</span>`
  const total = order === 'total'
  const score = total ? attributeTotal(c) : c.stats[Number(order.slice(5))]
  return `${total ? meter(score / axes.length, 'total') : meter(score, Number(order.slice(5)))}<strong class="score">${score}<span>/${total ? axes.length * 10 : 10}</span></strong>`
}
function row(entry, order, plus, scene) {
  const { c, rank } = entry
  const az = order === 'alphabetical'
  return `<li value="${rank}" id="rank-${c.id}"><button class="rank-item ${!az && rank <= 3 ? 'podium pos-' + rank : ''}" data-action="profile" data-id="${c.id}" ${inks(c)}>
    <span class="rank-num">${az ? c.name[0].toUpperCase() : '#' + rank}</span>${head(c, rank <= 4)}
    <span class="who">${nameplate(c)}<small>${variant(c)}</small></span>
    ${rowData(entry, order, plus, scene)}
  </button></li>`
}
function rankInfo(order, scene) {
  if (order === 'wins') return winNote(scene)
  if (order === 'overall') return metrics[order]
  return metrics[order] + ' out of ' + (order === 'total' ? axes.length * 10 : 10)
}
export function fillBrowser(el, f, { choosing = false, ranking = false, skip = [], scene = baseScene } = {}) {
  const show = filterRoster(f, skip)
  const rows = ranking ? rankings(f.publisher, f.order, scene, f.plus) : []
  const visible = ranking && new Set(show)
  const matches = ranking ? rows.filter(({ c }) => visible.has(c)) : show
  const table = ranking && f.table && f.order.startsWith('stat-')
  const exportable = ranking && (table || canPair(f.order, f.plus) || f.order === 'popularity' || f.order === 'alphabetical')
  const n = matches.length
  const charts = f.charts ?? !choosing
  const info = ranking
    ? exportable
      ? `<button type="button" class="rank-export" data-action="rank-csv">Download all ${rows.length} · CSV</button>`
      : `<span>${rankInfo(f.order, scene)}</span>`
    : `<span class="shelf-switch" role="group" aria-label="Roster display">
      <button type="button" data-action="shelf" value="ratings" aria-pressed="${charts}">Abilities</button>
      <button type="button" data-action="shelf" value="faces" aria-pressed="${!charts}">Portraits</button>
    </span>`
  if (ranking) {
    syncRankControls(el, f)
    syncRules(el, scene, f.order === 'wins')
    syncAbilityView(el, f, rows, scene)
  } else if (!choosing) {
    const note = el.querySelector('.subheading')
    if (note) note.innerHTML = shelfNote(f.edition, scene)
  }
  const label = chartLabel(f.order, f.plus)
  el.querySelector('.roster-meta').innerHTML =
    `<span aria-live="polite">${n} character${n === 1 ? '' : 's'}${exportable ? ' · ' + label : ''}</span>${info}`
  const results = el.querySelector('.browse-results')
  if (!n) results.innerHTML = noMatches()
  else if (table) results.innerHTML = abilityTable(f.publisher, f.order, matches, f.plus)
  else if (ranking)
    results.innerHTML = `<ol class="rank-list" aria-label="${f.publisher} · ${label}">${matches.map((obj) => row(obj, f.order, f.plus, scene)).join('')}</ol>`
  else
    results.innerHTML = `<div class="${charts ? 'card-grid' : 'thumb-grid'}">${matches.map((c) => item(c, choosing, charts)).join('')}</div>`
}

function connections(c, scene) {
  const suggestion = arrivals.get(c.id) || priorArrivals.get(c.id) || previousArrivals.get(c.id)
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
export function profile(c, scene = baseScene, back, places = '') {
  return `${modalTop('Character file', 'cards')}
  <div class="profile" ${inks(c)}>
    <div class="id-card">
      <div class="id-head">${head(c, true)}${badge(c)}</div>
      <div>
        <h3 class="nameplate">${c.name}</h3>
        <strong>${c.identity}</strong>
        <p>${c.role} · ${c.id === 86 ? 'Pictured as a child. We ranked his future adult self.' : c.version}</p>
        ${popularityLink(c, scene)}
        <div class="tags">${c.abilities.map((a) => `<span>${a}</span>`).join('')}</div>
      </div>
    </div>
    ${places ? `<section class="file-places"><h3>Intelligence ranks</h3>${places}</section>` : ''}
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
    ${mindOrder.includes(c.id)
      ? `<a class="mind-file-link" data-duel href="${mindURL(scene, { profile: c.slug })}">
         ${sticker('book')}<span>Minds of the Multiverse<small>Read the psychology profile${c.id === 37 ? ' for John Jones in the Absolute universe' : ''}</small></span></a>`
      : indexedIds.has(c.id)
        ? `<a class="mind-file-link" data-duel href="${mindURL(scene, { section: 'dsm', character: c.slug })}">
           ${sticker('book')}<span>Minds of the Multiverse<small>See conditions, traits and sources</small></span></a>`
        : ''}
    ${connections(c, scene)}
    <div class="issue">${sticker('book')}<div><span>Suggested reading</span><strong>${c.reading}</strong>
        <a class="source" target="_blank" rel="noopener noreferrer" href="${escapeRef(c.sourceURL)}">${escapeRef(c.sourceTitle)}</a></div></div>
    <div class="dialog-actions">${back ? `<button data-action="profile" data-id="${back.id}" class="text-tool">Back to team</button>` : '<button data-action="close" class="text-tool">Close file</button>'}
      <button data-action="opponent" class="big-button" data-id="${c.id}">Choose opponent</button>
    </div>
  </div>`
}
