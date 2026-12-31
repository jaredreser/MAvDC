import { portrait } from './characters.js'
import { isTeam } from './teams.js'

// All icon paths and illustrated labels are authored here. Search strings and
// pasted URLs never become HTML, and the SVG controls have text alternatives.
const paths = {
  sliders:
    '<path d="M3 7h4m5 0h9M3 17h9m5 0h4"/><circle cx="9.5" cy="7" r="2.5"/><circle cx="14.5" cy="17" r="2.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/>',
  change: '<path d="M3 12a9 9 0 0 1 15.6-6L21 9M21 4v5h-5M21 12a9 9 0 0 1-15.6 6L3 15M3 20v-5h5"/>',
  close: '<path d="m5 5 14 14M19 5 5 19"/>',
  ballot: '<path d="M19.8 12.5V21H3V4.2h11"/><path stroke-width="3.4" d="m7.1 10.8 4.3 4.3L21 3.5"/>',
  tick: '<path d="m4 12 5 5L20 6"/>',
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  link: '<path d="M10 14a5 5 0 0 0 7.1 0l3.2-3.2a5 5 0 1 0-7.1-7.1l-1.7 1.7M14 10a5 5 0 0 0-7.1 0l-3.2 3.2a5 5 0 1 0 7.1 7.1l1.7-1.7"/>',
  share:
    '<circle cx="5" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8 10.6 7-4M8 13.4l7 4"/>',
}
export const icon = (key) =>
  `<svg viewBox="0 0 24 24" class="icon" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">${paths[key]}</svg>`
export const sticker = (key) => `<img src="/art/icons/${key}.webp" alt="" class="sticker">`
export const attributeTotal = (c) => c.stats.reduce((sum, grade) => sum + grade, 0)
export const attributeFooter = (c) =>
  `<span class="attribute-total"><span>Attribute total</span><b>${attributeTotal(c)} / ${c.stats.length * 10}</b></span>`
export const inks = (c) => `style="--plate:${c.palette[0]};--letter:${c.palette[1]};--accent:${c.palette[2]}"`
export function head(c, eager = false) {
  if (isTeam(c))
    return `<img class="head team-head" src="/art/teams/${c.id}.avif" width="276" height="276" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`
  const url = portrait(c) + ([125, 128, 140].includes(c.id) ? '?v=6' : c.id === 86 ? '?v=4' : '')
  return `<img class="head" width="416" height="416" src="${url}" alt="" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'}>`
}
export const nameplate = (c) => `<strong class="nameplate ${sizeName(c)}" ${inks(c)}>${c.name}</strong>`
export const searchBar = (placeholder, label) =>
  `<label class="search">${icon('search')}<input name="search" aria-label="${label}" type="search" placeholder="${placeholder}" spellcheck="false" autocomplete="off"></label>`
export const noMatches = (text = 'No matches with these filters.') =>
  `<div class="no-results"><p>${text}</p><button data-action="reset-search" class="small-button">Clear filters</button></div>`
export const clean = (value) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]/g, '')
// Preserve word starts while allowing punctuation-free queries like
// "MODOK" and "SpiderMan". "Ice" can find Iceman without finding Justice.
export function searchKeys(labels) {
  return labels.flatMap((label) => {
    const words = label.normalize('NFKD').replace(/\p{M}/gu, '').split(/[^a-z0-9]+/i).filter(Boolean)
    return words.map((_, i) => words.slice(i).join('').toLowerCase())
  })
}
export const badge = (c) => `<span class="badge ${c.publisher.toLowerCase()}">${c.publisher}</span>`
export function title(first, last) {
  return `<h1 class="headline"><span>${first} <em>${last}</em></span></h1>`
}
export function modalTop(label, art, tools = '') {
  return `<header class="modal-top"><h2 id="dialog-title">${art ? sticker(art) : ''}${label}</h2>${tools}<button type="button" data-action="close" class="close" aria-label="Close">${icon('close')}</button></header>`
}
export function battleURL(scene, options = {}) {
  const q = new URLSearchParams({ view: 'history', ...options })
  if (scene?.arena && scene.arena !== 'neutral') q.set('arena', scene.arena)
  if (scene?.prep && scene.prep !== 'none') q.set('prep', scene.prep)
  return '/?' + q
}
export function matchURL(a, b, scene) {
  const q = new URLSearchParams({ a: a.slug, b: b.slug })
  if (scene.arena !== 'neutral') q.set('arena', scene.arena)
  if (scene.prep !== 'none') q.set('prep', scene.prep)
  return '/?' + q
}
export const countWord = (n, word = 'vote') => `${n.toLocaleString('en-US')} ${word}${n === 1 ? '' : 's'}`
export function variant(c) {
  if (isTeam(c)) return c.era
  if (c.id === 86) return 'Ranked as an adult'
  return c.identity === c.name || c.name.endsWith('(' + c.identity + ')') ? c.version : c.identity
}
export const sizeName = (c) => (c.name.length > 14 ? 'wide-name' : c.name.length > 10 ? 'long-name' : '')
export const action = (
  id,
  label,
  art,
  color = 'gold'
) => `<button class="vl-button ${color}" type="button" data-action="${id}">
  <span class="vl-ink"><span class="vl-plate"></span>${sticker(art)}<span class="vl-letter">${label}</span></span>
</button>`
export const selectBox = (label, name, options, selection, caption = 'sr-only') => `<label class="select-box">
  <span class="${caption}">${label}</span>
  <select name="${name}">${Object.entries(options)
    .map(([val, text]) => `<option value="${val}" ${val === selection ? 'selected' : ''}>${text}</option>`)
    .join('')}</select>${icon('down')}
</label>`
