import { pages } from './comic-pages.js'

// Consecutive panels by the same person continue a single turn in the script.
// D is Andrew's original cue. Keep both readings of the story in sync.
export const script2015 = pages.flatMap((page) => page.panels).reduce((text, [voice, lines]) => {
  if (text.at(-1)?.startsWith(voice + ': ')) text[text.length - 1] += ' ' + lines.join(' ')
  else text.push(voice + ': ' + lines.join(' '))
  return text
}, []).join('\n')

const height = 730
const strip = height - 600
const ink = '#10111a'
const colors = ['#ffce31', '#35c2ef', '#f96e4c', '#5ecac4']

// Vector lettering and ink remain sharp on zoom. Use one geometry definition
// for the speech bubbles in the mobile reader and the print edition.
export function lettering(panel) {
  const [, lines, bottom, size, width, x, pointX, pointY] = panel
  if (!size) return null
  const h = Math.round(size * 1.02 * lines.length + 50)
  const edge = Math.max(17, 172 - h)
  const y = bottom ? height - edge - h : edge
  const dir = bottom ? -1 : 1
  const mid = y + h / 2
  const lip = mid + (dir * h) / 2
  const anchor = x + Math.max(-0.23 * width, Math.min(0.23 * width,
    0.35 * (pointX - x) + (pointX >= x ? 45 : -45)))
  const base = mid + dir * h * 0.23
  const length = (pointY + (bottom ? 0 : strip) - lip) * dir
  const factor = Math.min(1, 133 / Math.max(1, length))
  const tx = anchor + (pointX - anchor) * factor
  const ty = lip + dir * Math.min(133, Math.max(54, length))
  const bend = (tx - anchor) * 0.14
  const tail = [
    ['M', anchor - 25, base],
    ['C', anchor - 22, lip, anchor - 11 + bend, lip + 0.46 * (ty - lip), tx, ty],
    ['C', anchor + 17 + bend, lip + 0.58 * (ty - lip), anchor + 24, lip, anchor + 25, base],
    ['Z'],
  ]
  const l = x - width / 2, r = x + width / 2, b = y + h
  const inset = Math.round(width * (width > 440 ? 0.09 : 0.14))
  const d = Math.round(h * 0.04)
  const oval = [
    ['M', x, y],
    ['C', r - inset, y, r, y + d, r, mid],
    ['C', r, b - d, r - inset, b, x, b],
    ['C', l + inset, b, l, b - d, l, mid],
    ['C', l, y + d, l + inset, y, x, y],
    ['Z'],
  ]
  const baselines = lines.map((line, i) =>
    [line.toUpperCase(), x, mid + size * ((i - (lines.length - 1) / 2) * 1.02 + 0.335)])
  return { tail, oval, baselines }
}

function words(panel) {
  const layer = lettering(panel)
  if (!layer) return '<span class="end-tag">The end?</span>'
  const path = (d) => d.map((part) => part.map((v) => typeof v === 'number' ? Math.round(v) : v).join(' ')).join(' ')
  const shapes = `<path d="${path(layer.tail)}"/><path d="${path(layer.oval)}"/>`
  return `<svg class="balloon" viewBox="0 0 600 ${height}" fill="white" stroke-linejoin="round" aria-hidden="true">
    <g stroke="${ink}" stroke-width="10">${shapes}</g>${shapes}
    <g fill="${ink}" text-anchor="middle" font-family="Comic, sans-serif" font-size="${panel[3]}" font-weight="700">
      ${layer.baselines.map(([value, x, y]) => `<text x="${x}" y="${Math.round(y)}">${value}</text>`).join('')}
    </g>
  </svg>`
}

function comicPanel(panel, index) {
  const [who, lines, bottom, size] = panel
  const alt = panel.at(-1)
  const say = size ? `${who === 'J' ? 'Jared' : 'Andrew'} says “${lines.join(' ')}”` : 'The end?'
  const file = String(index + 1).padStart(2, '0')
  return `<figure class="comic-panel ${bottom ? 'below' : 'above'}" style="--band:${colors[index % 4]}">
    <img src="/art/comic/${file}.avif" width="496" height="496" ${index > 1 ? 'loading="lazy"' : ''} alt="${alt}">
    ${words(panel)}
    <figcaption class="sr-only">${say}</figcaption>
  </figure>`
}
export function comicBook() {
  return `<div class="comic-pages" aria-label="The Blackman-Reser Bridge">
    ${pages.map(({title, panels}, i) => `<section class="comic-page" tabindex="-1" id="page-${i+1}" aria-labelledby="chapter-${i+1}">
      <h4 id="chapter-${i+1}"><span>${title}</span><small>Page ${i+1} / ${pages.length}</small></h4>
      <div class="panels-grid">${panels.map((panel, j) => comicPanel(panel, i*4+j)).join('')}</div>
    </section>`).join('')}
  </div>`
}
