import { axes, lookup } from './characters.js'
import { abilityCriteria, abilityNotes } from './ability-notes.js'
import { head, inks, variant } from './ui.js'
import { metricSlug, canPair, chartLabel } from './charts.js'
import { popularityRank, popularityNotes } from './popularity.js'
import { mindURL } from './mind-links.js'

const short = ['Str', 'Spd', 'Dur', 'Pwr', 'Skl', 'Int', 'Agi']
const escape = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function chartURL(c, order, scene) {
  const params = new URLSearchParams({
    view: 'rankings',
    publisher: c.publisher.toLowerCase(),
    by: metricSlug(order),
  })
  if (scene.arena !== 'neutral') params.set('arena', scene.arena)
  if (scene.prep !== 'none') params.set('prep', scene.prep)
  return `/?${params}#rank-${c.id}`
}
export function rankLink(c, i, scene) {
  const rank = c.abilityRanks[i]
  return `<a class="ability-rank" data-duel data-publisher="${c.publisher}" href="${chartURL(c, 'stat-' + i, scene)}"
    aria-label="${c.publisher} ${axes[i]} rank ${rank}, open chart">#${rank}</a>`
}

export function popularityLink(c, scene) {
  return `<a class="popularity-rank" data-duel data-publisher="${c.publisher}" href="${chartURL(c, 'popularity', scene)}">
    #${popularityRank(c)} in ${c.publisher} popularity</a>`
}

function popularityContext(publisher, leader) {
  const { rationale, sources } = popularityNotes[publisher]
  return `<div class="rank-notes popularity-notes">
    <p><strong>Popularity</strong> Our estimate blends comic reader polls with lasting fan interest and reach on screen.
      We use more editorial judgment where polls are scarce. Matchup votes stay separate.</p>
    <details>
      <summary>Why ${leader.name} ranks #1 <span>· ${sources.length} sources</span></summary>
      <p>${escape(rationale)}</p>
      <ul>${sources.map(({ note, label, url }) =>
        `<li>${escape(note)} <a href="${escape(url)}" rel="noopener noreferrer" target="_blank">${escape(label)}</a></li>`
      ).join('')}</ul>
    </details>
  </div>`
}

function pairContext(order, plus) {
  return `<div class="rank-notes pair-notes">
    <p><strong>${chartLabel(order, plus)}</strong> Pick one ability in each row. We add the two ranks. Lowest sum wins.</p>
    <details><summary>How we break ties</summary>
      <p>We favor the better balance. For example, #7 and #8 beat #1 and #14 even though both add up to 15.
      If two characters have the same two places in reverse, editorial order decides.</p>
    </details>
  </div>`
}

function reasoning(publisher, axis, leader, scene) {
  const name = axes[axis]
  const { call, evidence } = abilityNotes[publisher][name]
  return `<div class="rank-notes" data-axis="${axis}">
    <p><strong>${name}</strong> ${escape(abilityCriteria[name])}</p>
    ${name === 'Intelligence' ? `<a class="mind-jump" data-duel href="${mindURL(scene, { section:'intelligence' })}">Explore the top 25 in 12 kinds of intelligence</a>` : ''}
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
export function syncAbilityView(root, query, rows, scene) {
  const { order, plus, table, publisher } = query
  const single = order.startsWith('stat-')
  const toggle = root.querySelector('[data-action="rank-layout"]')
  toggle.textContent = table ? (canPair(order, plus) ? 'Ranked list' : 'Single ranking') : 'All 7 ranks'
  const context = root.querySelector('.rank-context')
  const key = publisher + '/' + chartLabel(order, plus)
  if (context.dataset.order !== key) {
    context.dataset.order = key
    if (canPair(order, plus)) context.innerHTML = pairContext(order, plus)
    else if (order === 'popularity' && rows.length) context.innerHTML = popularityContext(publisher, rows[0].c)
    else context.innerHTML = single && rows.length ? reasoning(publisher, Number(order.slice(5)), rows[0].c, scene) : ''
  }
}

export function abilityTable(publisher, order, rows, plus = '') {
  const i = Number(order.slice(5))
  const paired = canPair(order, plus)
  const active = paired ? [i, Number(plus.slice(5))] : [i]
  const headings = axes.map((axis, j) =>
    `<th scope="col" data-axis="${j}"${active.includes(j) ? paired ? ' class="paired"' : ' aria-sort="ascending"' : ''}>
      <button type="button" data-action="rank-axis" value="stat-${j}" aria-label="Sort by ${axis}" title="${axis}">
        <span>${axis}</span><span aria-hidden="true">${short[j]}</span>
      </button></th>`
  ).join('')
  const body = rows.map(({ c, rank, sum }, index) =>
    `<tr id="rank-${c.id}">
       <th scope="row"><button type="button" data-action="profile" data-id="${c.id}" ${inks(c)}>
        ${head(c, index < 4)}<span>${c.name}${paired ? `<b class="pair-place">#${rank} · Sum ${sum}</b>` : `<small>${variant(c)}</small>`}</span>
       </button></th>
       ${c.abilityRanks.map((rank, j) =>
         `<td${active.includes(j) ? ' class="sorted"' : ''}>${rank === 1 ? '<strong>1</strong>' : rank}</td>`
       ).join('')}
     </tr>`
  ).join('')
  return `<div class="rank-grid">
    <table class="ability-table">
      <caption class="sr-only">${publisher} ability ranks, ordered by ${chartLabel(order, plus)}. Choose any ability to sort.</caption>
      <thead><tr><th scope="col">Character</th>${headings}</tr></thead>
      <tbody>${body}</tbody>
    </table>
  </div>`
}

// All fields are editorial data. Queries and reader input never enter the file.
export function rankCSV(rows, order, plus) {
  const paired = canPair(order, plus)
  const extra = paired ? ['Combined rank', chartLabel(order, plus) + ' sum'] :
    order === 'popularity' || order === 'alphabetical' ? ['Popularity rank'] : []
  const header = ['Character', 'Identity', 'Version', 'Publisher', ...extra, ...axes]
  const values = rows.map(({ c, rank, sum }) => [
    c.name, c.identity, c.version, c.publisher,
    ...(paired ? [rank, sum] : extra.length ? [popularityRank(c)] : []),
    ...c.abilityRanks,
  ])
  const cell = (s) => typeof s === 'number' ? s : '"' + s.replaceAll('"', '""') + '"'
  return [header, ...values].map((r) => r.map(cell).join(',')).join('\r\n') + '\r\n'
}
