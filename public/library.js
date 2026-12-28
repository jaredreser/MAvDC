import { axes, roster } from './characters.js'
import { badge, head, icon, modalTop, selectBox, sizeName, sticker, title, variant } from './ui.js'

const clean = (value) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]/g, '')
const searchIndex = new Map(
  roster.map((c) => [
    c.id,
    clean([c.name, c.identity, c.version, ...(c.aliases || []), ...c.abilities].join(' ')),
  ])
)
const orders = { overall: 'Overall power', ...Object.fromEntries(axes.map((s, i) => ['stat-' + i, s])) }
const publishers = { all: 'All publishers', DC: 'DC', Marvel: 'Marvel' }
const roles = {
  all: 'All roles',
  Hero: 'Heroes',
  Villain: 'Villains',
  Antihero: 'Antiheroes',
  Cosmic: 'Cosmic beings',
}

export function filters(publisher = 'all') {
  return { search: '', publisher, role: 'all', order: 'overall', original: false }
}
export function filterRoster(query, skip = []) {
  const find = clean(query.search)
  return roster.filter(
    (c) =>
      !skip.includes(c.id) &&
      (query.publisher === 'all' || query.publisher === c.publisher) &&
      (query.role === 'all' || query.role === c.role) &&
      (!query.original || c.original) &&
      (!find || searchIndex.get(c.id).includes(find))
  )
}
// Filter by publisher BEFORE sorting or assigning ranks. The gallery may show
// both publishers together. A chart never can, even for a malformed link.
export function rankings(publisher, order = 'overall') {
  if (publisher !== 'Marvel' && publisher !== 'DC') return []
  const series = roster.filter((c) => c.publisher === publisher)
  if (order === 'overall') return series.sort((a, b) => a.rank - b.rank).map((c) => ({ c, rank: c.rank }))
  if (!Object.hasOwn(orders, order)) return []
  const i = Number(order.slice(5))
  series.sort((a, b) => b.stats[i] - a.stats[i] || a.name.localeCompare(b.name, 'en'))
  let rank = 0
  return series.map((c, index) => {
    if (!index || series[index - 1].stats[i] !== c.stats[i]) rank = index + 1
    return { c, rank }
  })
}

function tools(f, ranking) {
  return `<div class="filters">
    <label class="search">${icon('search')}<input name="search" aria-label="Search characters" type="search" placeholder="Name, identity or power" spellcheck="false" autocomplete="off"></label>
    ${ranking ? '' : selectBox('Publisher', 'publisher', publishers, f.publisher)}
    ${selectBox('Role', 'role', roles, f.role)}
    ${
      ranking
        ? selectBox('Rank by', 'order', orders, f.order)
        : `<label class="original"><input type="checkbox" name="original" ${f.original ? 'checked' : ''}> Original 36</label>`
    }
  </div><div class="roster-meta"></div><div class="browse-results"></div>`
}
export function library(ranking, f) {
  const publisher = f.publisher === 'DC' ? 'DC' : 'Marvel'
  return `<section class="library ${ranking ? 'ranking ' + publisher.toLowerCase() + '-chart' : ''}">
      ${ranking ? title(publisher, 'Top 100') : title('Character', 'roster')}
      <p class="subheading">${ranking ? 'Power rankings for a one-on-one fight on neutral ground.' : 'Explore all 200 profiles. Tap a portrait for the story, powers and a comic to read.'}</p>
      ${
        ranking
          ? `<div class="method-tools"><details class="method">
        <summary>How we rank</summary>
        <p>We ask who could beat the widest range of opponents in a surprise encounter. Each character gets the version and standard gear on their card, with no prep, outside help or home advantage.</p>
        <p>Published feats, limits, speed and ways to bypass a defense all matter. A win can mean a knockout, surrender or removal from the fight. A telepath can beat a stronger foe without throwing a punch.</p>
        <p>These are Versus Lab’s editorial picks. Fan votes stay separate. Choose an ability to see just that skill, or open any profile for the version and reading notes.</p>
      </details>
        <button type="button" class="text-tool share-chart" data-action="share" aria-label="Share ${publisher} Top 100">${icon('share')} Share Top 100</button></div>`
          : ''
      }
      <div class="browser">${tools(f, ranking)}</div>
    </section>`
}
export function picker(heading, f, against) {
  return `${modalTop(heading, 'cards')}<div class="browser">
      ${against ? `<p class="opponent">${head(against, true)}<span>Facing <strong>${against.name}</strong></span></p>` : ''}
      ${tools(f, false)}</div>`
}

function item(c, choosing) {
  return `<button class="thumbnail ${sizeName(c)}" data-id="${c.id}" data-action="${choosing ? 'choose' : 'profile'}">
    <span>${head(c)}${badge(c)}</span>
    <strong>${c.name}</strong><small>${variant(c)}</small>
  </button>`
}
function row({ c, rank }, order) {
  const score = order === 'overall' ? null : c.stats[Number(order.slice(5))]
  return `<li value="${rank}"><button class="rank-item ${rank <= 3 ? 'podium pos-' + rank : ''}" data-action="profile" data-id="${c.id}">
    <span class="rank-num">#${rank}</span>${head(c, rank <= 4)}
    <span class="who"><strong>${c.name}</strong><small>${variant(c)}</small></span>
    ${
      score === null
        ? `<span class="signature">${c.abilities[0]}</span><span class="role">${c.role}</span>`
        : `<span class="meter"><span style="width:${score * 10}%"></span></span><strong class="score">${score}<span>/10</span></strong>`
    }
  </button></li>`
}

export function fillBrowser(el, f, { choosing = false, ranking = false, skip = [] } = {}) {
  const show = filterRoster(f, skip)
  const matches = ranking ? rankings(f.publisher, f.order).filter(({ c }) => show.includes(c)) : show
  const n = matches.length
  const meta = el.querySelector('.roster-meta')
  const info = ranking
    ? f.order === 'overall'
      ? f.publisher + ' · Overall power'
      : 'Rated out of 10 · Ties share a rank'
    : ''
  meta.innerHTML = `<span aria-live="polite">${n} character${n === 1 ? '' : 's'}</span><span>${info}</span>`
  const results = el.querySelector('.browse-results')
  if (!n) {
    results.innerHTML = `<div class="no-results"><p>No matches with these filters.</p><button data-action="reset-search" class="small-button">Clear filters</button></div>`
  } else if (ranking) {
    results.innerHTML = `<ol class="rank-list" aria-label="${f.publisher} · ${orders[f.order]}">${matches.map((obj) => row(obj, f.order)).join('')}</ol>`
  } else {
    results.innerHTML = `<div class="thumb-grid">${matches.map((c) => item(c, choosing)).join('')}</div>`
  }
}

const escapeRef = (value) =>
  value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
export function profile(c) {
  return `${modalTop('Character file', 'cards')}
  <div class="profile">
    <div class="id-card">
      <div class="id-head">${head(c, true)}${badge(c)}</div>
      <div>
        <h3>${c.name}</h3>
        <strong>${c.identity}</strong>
        <p>${c.role} · ${c.version}</p>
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
    <div class="issue">${sticker('book')}<div><span>Suggested reading</span><strong>${c.reading}</strong>
        <a class="source" target="_blank" rel="noopener noreferrer" href="${escapeRef(c.sourceURL)}">${escapeRef(c.sourceTitle)}</a></div></div>
    <div class="dialog-actions"><button data-action="close" class="text-tool">Close file</button>
      <button data-action="opponent" class="big-button" data-id="${c.id}">Choose opponent</button>
    </div>
  </div>`
}
