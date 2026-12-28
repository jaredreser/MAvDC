import { axes, roster } from './characters.js'
import { badge, head, icon, modalTop, selectBox, sizeName, sticker, title, variant } from './ui.js'

const clean = (value) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]/g, '')
const searchIndex = new Map(
  roster.map((c) => [c.id, clean([c.name, c.identity, c.version, ...c.abilities].join(' '))])
)
const orders = Object.fromEntries([...axes.map((s, i) => [String(i), s]), ['original', 'Original 36']])
const publishers = { all: 'All publishers', DC: 'DC', Marvel: 'Marvel' }
const roles = {
  all: 'All roles',
  Hero: 'Heroes',
  Villain: 'Villains',
  Antihero: 'Antiheroes',
  Cosmic: 'Cosmic beings',
}

export function filters() {
  return { search: '', publisher: 'all', role: 'all', order: '0', original: false }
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
export function rankings(order) {
  if (order === 'original')
    return roster
      .filter((c) => c.original)
      .sort((a, b) => a.original - b.original)
      .map((c) => ({ c, rank: c.original }))
  const sorted = roster
    .slice()
    .sort((a, b) => b.stats[order] - a.stats[order] || a.name.localeCompare(b.name, 'en'))
  return sorted.map((c) => ({ c, rank: sorted.findIndex((v) => v.stats[order] === c.stats[order]) + 1 }))
}

function tools(f, ranking) {
  return `<div class="filters">
    <label class="search">${icon('search')}<input name="search" aria-label="Search characters" type="search" placeholder="Name, identity or power" spellcheck="false" autocomplete="off"></label>
    ${selectBox('Publisher', 'publisher', publishers, f.publisher)}
    ${selectBox('Role', 'role', roles, f.role)}
    ${
      ranking
        ? selectBox('Rank by', 'order', orders, f.order)
        : `<label class="original"><input type="checkbox" name="original" ${f.original ? 'checked' : ''}> Original 36</label>`
    }
  </div><div class="roster-meta"></div><div class="browse-results"></div>`
}
export function library(ranking, f) {
  return `<section class="library ${ranking ? 'ranking' : ''}">
      ${ranking ? title('Power', 'rankings') : title('Character', 'roster')}
      <p class="subheading">${ranking ? 'Compare one ability at a time or revisit the original 36.' : 'Open a file for powers, weak spots and a comic to read.'}</p>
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
  const score = c.stats[Number(order)]
  return `<li><button class="rank-item" data-action="profile" data-id="${c.id}">
    <span class="rank-num">#${rank}</span>${head(c)}
    <span class="who"><strong>${c.name}</strong><small>${variant(c)}</small></span>
    ${badge(c)}
    ${
      order === 'original'
        ? `<span class="role">${c.role}</span>`
        : `<span class="meter"><span style="width:${score * 10}%"></span></span><strong class="score">${score}<span>/10</span></strong>`
    }
  </button></li>`
}

export function fillBrowser(el, f, { choosing = false, ranking = false, skip = [] } = {}) {
  const show = filterRoster(f, skip)
  const matches = ranking ? rankings(f.order).filter(({ c }) => show.includes(c)) : show
  const n = matches.length
  const meta = el.querySelector('.roster-meta')
  const info = ranking
    ? f.order === 'original'
      ? 'Original list order'
      : 'Rated out of 10 · Ties share a rank'
    : ''
  meta.innerHTML = `<span aria-live="polite">${n} character${n === 1 ? '' : 's'}</span><span>${info}</span>`
  const results = el.querySelector('.browse-results')
  if (!n) {
    results.innerHTML = `<div class="no-results"><p>No matches with these filters.</p><button data-action="reset-search" class="small-button">Clear filters</button></div>`
  } else if (ranking) {
    results.innerHTML = `<ol class="rank-list" aria-label="${orders[f.order]}">${matches.map((obj) => row(obj, f.order)).join('')}</ol>`
  } else {
    results.innerHTML = `<div class="thumb-grid">${matches.map((c) => item(c, choosing)).join('')}</div>`
  }
}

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
    <div class="issue">${sticker('book')}<div><span>Suggested reading</span><strong>${c.reading}</strong></div></div>
    <div class="dialog-actions"><button data-action="close" class="text-tool">Close file</button>
      <button data-action="opponent" class="big-button" data-id="${c.id}">Choose opponent</button>
    </div>
  </div>`
}
