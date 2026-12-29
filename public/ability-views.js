import { axes, lookup } from './characters.js'
import { abilityCriteria, abilityNotes } from './ability-notes.js'
import { head, inks, variant } from './ui.js'
import { metricSlug } from './charts.js'

const short = ['Str', 'Spd', 'Dur', 'Pwr', 'Skl', 'Int', 'Agi']
const escape = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export function rankLink(c, i, scene) {
  const params = new URLSearchParams({
    view: 'rankings',
    publisher: c.publisher.toLowerCase(),
    by: metricSlug('stat-' + i),
  })
  if (scene.arena !== 'neutral') params.set('arena', scene.arena)
  if (scene.prep !== 'none') params.set('prep', scene.prep)
  const rank = c.abilityRanks[i]
  return `<a class="ability-rank" data-duel data-publisher="${c.publisher}" href="/?${params}#rank-${c.id}"
    aria-label="${c.publisher} ${axes[i]} rank ${rank}, open chart">#${rank}</a>`
}

function reasoning(publisher, axis, leader) {
  const name = axes[axis]
  const { call, evidence } = abilityNotes[publisher][name]
  return `<div class="rank-notes" data-axis="${axis}">
    <p><strong>${name}</strong> ${escape(abilityCriteria[name])}</p>
    <details>
      <summary>Why ${leader.name} ranks #1 <span>· ${evidence.length} source notes</span></summary>
      <p>${escape(call)}</p>
      <ul>${evidence.map(({ id, note, label, url }) => {
        const c = lookup.get(id)
        return `<li><strong>#${c.abilityRanks[axis]} ${c.name}</strong> ${escape(note)}
          <a href="${escape(url)}" rel="noopener noreferrer" target="_blank">${escape(label)}</a></li>`
      }).join('')}</ul>
    </details>
  </div>`
}

// The context belongs to the full publisher chart. A name or role search
// must not change the leader or close source notes the reader is consulting.
export function syncAbilityView(root, query, rows) {
  const { order, table, publisher } = query
  const single = order.startsWith('stat-')
  const toggle = root.querySelector('[data-action="rank-layout"]')
  toggle.textContent = table ? 'Single ranking' : 'All 7 ranks'
  const context = root.querySelector('.rank-context')
  if (context.dataset.order !== order) {
    context.dataset.order = order
    context.innerHTML = single && rows.length ? reasoning(publisher, Number(order.slice(5)), rows[0].c) : ''
  }
}

export function abilityTable(publisher, order, rows) {
  const i = Number(order.slice(5))
  const headings = axes.map((axis, j) =>
    `<th scope="col" data-axis="${j}"${i === j ? ' aria-sort="ascending"' : ''}>
      <button type="button" data-action="rank-axis" value="stat-${j}" aria-label="Sort by ${axis}" title="${axis}">
        <span>${axis}</span><span aria-hidden="true">${short[j]}</span>
      </button></th>`
  ).join('')
  const body = rows.map(({ c }, index) =>
    `<tr id="rank-${c.id}">
       <th scope="row"><button type="button" data-action="profile" data-id="${c.id}" ${inks(c)}>
        ${head(c, index < 4)}<span>${c.name}<small>${variant(c)}</small></span>
       </button></th>
       ${c.abilityRanks.map((rank, j) =>
         `<td${j === i ? ' class="sorted"' : ''}>${rank === 1 ? '<strong>1</strong>' : rank}</td>`
       ).join('')}
     </tr>`
  ).join('')
  return `<div class="rank-grid">
    <table class="ability-table">
      <caption class="sr-only">${publisher} ability ranks, ordered by ${axes[i]}. Choose any ability to sort.</caption>
      <thead><tr><th scope="col">Character</th>${headings}</tr></thead>
      <tbody>${body}</tbody>
    </table>
  </div>`
}

// All fields are editorial data. Queries and reader input never enter the file.
export function rankCSV(rows) {
  const header = ['Character', 'Identity', 'Version', 'Publisher', ...axes]
  const values = rows.map(({ c }) => [c.name, c.identity, c.version, c.publisher, ...c.abilityRanks])
  const cell = (s) => typeof s === 'number' ? s : '"' + s.replaceAll('"', '""') + '"'
  return [header, ...values].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n'
}
