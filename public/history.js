import { lookup } from './characters.js'
import { battleURL, head, icon, inks, matchURL, searchBar, searchKeys, selectBox, title } from './ui.js'
import { records, sources, versions } from './battle-data.js'

// Match by the identity on the page, including the person behind a borrowed
// name. A rematch uses the closest entry from the regular Versus Lab roster.
function fighter(key) {
  const [id, name, role] = versions[key] || [key]
  const person = lookup.get(id)
  const identity = person.identity
  const caption = identity === person.name || identity === 'Identity unknown' ? person.publisher : identity
  const label = person.name.startsWith('Flash (') ? 'Flash' : person.name
  return {
    key,
    person,
    name: name || label,
    role: role || caption,
    names: searchKeys([name || label, role || caption, person.name, identity]),
  }
}

export const battles = records.map(([slug, year, comic, left, right, result, finish, text, refs, event]) => {
  const a = fighter(left)
  const b = fighter(right)
  const winner = result === left ? a : result === right ? b : null
  const publisher = a.person.publisher === b.person.publisher ? a.person.publisher.toLowerCase() : 'cross'
  const keywords = [...a.names, ...b.names, ...searchKeys([comic, String(year), finish])]
  if (event === 'ko') keywords.push('dcko')
  return {
    slug,
    year,
    comic,
    a,
    b,
    winner,
    finish,
    text,
    publisher,
    event,
    keywords,
    result: winner ? 'win' : result,
    series: event === 'ko' ? 'ko' : event ? '1996' : '',
    citations: refs.split(' ').map((key) => sources[key]),
  }
})

const series = [
  ['all', 'All fights'],
  ['cross', 'Marvel vs. DC'],
  ['marvel', 'Marvel only'],
  ['dc', 'DC only'],
  ['1996', '1996 series'],
  ['ko', 'DC K.O.'],
]
const outcomes = {
  all: 'All outcomes',
  win: 'Winner named',
  draw: 'Draw',
  open: 'No decision',
  readers: 'Reader vote',
  writers: 'Writers’ pick',
}
const orders = { featured: 'Featured first', newest: 'Newest first', oldest: 'Oldest first' }
const pageSize = 12
const bySlug = new Map(battles.map((f) => [f.slug, f]))
const inSeries = (f, group) => group === 'all' || f.publisher === group || f.series === group
const contest = battles.filter((f) => f.series === '1996')
const wins = (publisher) => contest.filter((f) => f.winner.person.publisher === publisher).length
const years = battles.map((f) => f.year)

export function historyFilter(params = new URLSearchParams(), search = '') {
  const valid = (key, options, fallback) =>
    Object.hasOwn(options, params.get(key)) ? params.get(key) : fallback
  return {
    group: series.find(([v]) => v === params.get('series'))?.[0] || 'all',
    outcome: valid('outcome', outcomes, 'all'),
    order: valid('order', orders, 'featured'),
    page: Math.max(1, parseInt(params.get('p'), 10) || 1),
    search: typeof search === 'string' ? search.slice(0, 96) : '',
  }
}

function tokens(text) {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[’']/g, '')
    .replace(/\bd\.?\s*c\.?\s*k\.?\s*o\b\.?/g, 'dcko')
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !['v', 'vs', 'versus', 'the', 'and'].includes(w))
}

function includesWords(keys, words) {
  return words.every((w) => keys.some((k) => (/^\d+$/.test(w) ? w === k.match(/^\d+/)?.[0] : k.startsWith(w))))
}

function searchFor(search) {
  const words = tokens(search)
  if (['marveldc', 'dcmarvel'].includes(words.join(''))) return (f) => f.publisher === 'cross'
  const sides = search.split(/\s+(?:vs?\.?|versus)\s+/i).map(tokens)
  // A title can contain a fighter who wasn't in the bout. For an explicit
  // "X vs Y" query match the two people in either order, even in ensemble books.
  if (sides.length === 2 && sides.every((s) => s.length) && !words.some((w) => /^\d+$/.test(w))) {
    const fits = (a, b) => includesWords(a.names, sides[0]) && includesWords(b.names, sides[1])
    return (f) => fits(f.a, f.b) || fits(f.b, f.a)
  }
  return (f) => includesWords(f.keywords, words)
}

export function findBattles({ group, outcome, order, search }) {
  const matchesSearch = searchFor(search)
  const matches = battles.filter(
    (f) =>
      inSeries(f, group) &&
      (outcome === 'all' || outcome === f.result || outcome === f.event) &&
      matchesSearch(f)
  )
  if (order !== 'featured') matches.sort((a, b) => (order === 'oldest' ? 1 : -1) * (a.year - b.year))
  return matches
}

function board() {
  return `<button type="button" class="scoreboard" data-series="1996" aria-label="1996 tournament. Marvel ${wins('Marvel')}, DC ${wins('DC')}. Show all ${contest.length} fights.">
    <span>${head(lookup.get(4), true)} Marvel <b>${wins('Marvel')}</b></span>
    <span>1996 crossover<small>All ${contest.length} fights →</small></span>
    <span><b>${wins('DC')}</b> DC ${head(lookup.get(1), true)}</span>
  </button>`
}

const pairing = (f) => f.a.name + ' vs. ' + f.b.name
const decision = { readers: 'Reader vote', writers: 'Writers’ pick', ko: 'DC K.O.' }
function portrait(f) {
  const { person, name, role } = f
  const body = `${head(person)}<span>${name}<small>${role}</small></span>`
  // Levi Kamei is not Alec Holland, the Swamp Thing in the roster.
  if (f.key === 'levi') return `<span class="combatant" ${inks(person)}>${body}</span>`
  return `<button type="button" class="combatant" ${inks(person)} data-action="profile" data-id="${person.id}"
    aria-label="${name}, ${role}. Open ${person.name} profile">${body}</button>`
}

function battleCard(f, scene) {
  const { slug, a, b, winner, comic, year, finish, event, text, citations } = f
  const result = winner ? winner.name + ' won' : outcomes[f.result]
  const links = citations
    .map(([label, url]) => `<a target="_blank" rel="noopener noreferrer" href="${url}">${label} ↗</a>`)
    .join('')
  const rematch = a.person.name + ' vs. ' + b.person.name
  return `<article class="battle" aria-labelledby="bout-${slug}">
    <header><span>${year}</span><cite>${comic}</cite>${event ? `<b>${decision[event]}</b>` : ''}</header>
    <h2 id="bout-${slug}" class="sr-only">${pairing(f)} · ${comic}</h2>
    <div class="bout-pair">${portrait(a)}<i aria-hidden="true">VS</i>${portrait(b)}</div>
    <div class="bout-report">
      <h3><strong class="${f.result}">${result}</strong><span>${finish}</span></h3>
      <p>${text}</p>
    </div>
    <div class="bout-actions">
      <details><summary>Sources (${citations.length})</summary>${links}</details>
      <button type="button" data-share="${slug}" aria-label="Share ${pairing(f)} in ${comic}">${icon('share')}Share</button>
      <a data-duel href="${matchURL(a.person, b.person, scene)}" title="Vote on ${rematch} with the roster versions" aria-label="Rematch with ${rematch}">Rematch →</a>
    </div>
  </article>`
}

function controls(q) {
  const groups = series
    .map(
      ([v, name]) =>
        `<button type="button" data-series="${v}" aria-pressed="${v === q.group}">${name} <b>${battles.filter((f) => inSeries(f, v)).length}</b></button>`
    )
    .join('')
  return `<div class="bout-scopes" role="group" aria-label="Browse by publisher or event">${groups}</div>
    <div class="history-tools">
      ${searchBar('Try Superman vs. Hulk', 'Search by one or both fighters, comic, issue or year')}
      ${selectBox('Result or decision', 'outcome', outcomes, q.outcome)}
      ${selectBox('Sort battles', 'order', orders, q.order)}
    </div>
    <p class="bout-note"></p>
    <p class="bout-tally"></p>
    <div class="bout-count">
      <span role="status" aria-live="polite" tabindex="-1"></span>
      <button type="button" class="text-tool" data-reset>Clear filters</button>
    </div>
    <div class="bout-results"></div>`
}

function pager(current, pages) {
  if (pages <= 1) return ''
  return `<div class="bout-pager" role="group" aria-label="Battle history pages">
    <button data-step="-1" ${current === 1 ? 'disabled' : ''}>← Previous</button>
    <span>Page ${current} of ${pages}</span>
    <button data-step="1" ${current === pages ? 'disabled' : ''}>Next →</button>
  </div>`
}

const notes = {
  1996: 'Readers picked five winners in the 1996 tournament. The writers chose the other six. Only these eleven fights counted toward the final score.',
  cross:
    'This tally covers the crossover fights listed below. Select the 1996 series for the eleven tournament fights.',
  ko: 'In this round of DC K.O., fighters could change forms between rounds. The first to win two rounds advanced.',
}

function results(section, q, scene) {
  const matches = findBattles(q)
  const count = matches.length
  const pages = Math.max(1, Math.ceil(count / pageSize))
  q.page = Math.min(q.page, pages)
  const start = (q.page - 1) * pageSize
  const visible = matches.slice(start, start + pageSize)
  const prefix = pages > 1 ? `${start + 1}–${start + visible.length} of ` : ''
  section.querySelector('.bout-count span').textContent = prefix + count + (count === 1 ? ' fight' : ' fights')
  section.querySelector('.bout-note').textContent = notes[q.group] || ''
  const mixed = q.group === 'cross' || q.group === '1996'
  section.querySelector('.bout-tally').innerHTML =
    !mixed || !count
      ? ''
      : ['Marvel', 'DC', 'Draws', 'No decision']
          .map((label, index) => {
            const n = matches.filter((f) =>
              index < 2 ? f.winner?.person.publisher === label : f.result === (index === 2 ? 'draw' : 'open')
            ).length
            return `<span>${label} <b>${n}</b></span>`
          })
          .join('')
  for (const button of section.querySelectorAll('.bout-scopes button'))
    button.setAttribute('aria-pressed', button.dataset.series === q.group)
  section.querySelector('.bout-results').innerHTML = count
    ? `<div class="bout-grid">${visible.map((f) => battleCard(f, scene)).join('')}</div>${pager(q.page, pages)}`
    : '<div class="no-results"><p>No fights found. Try just one name or clear the filters.</p></div>'
}

function searchURL(q, scene) {
  const opts = {}
  if (q.group !== 'all') opts.series = q.group
  if (q.outcome !== 'all') opts.outcome = q.outcome
  if (q.order !== 'featured') opts.order = q.order
  if (q.page > 1) opts.p = q.page
  return battleURL(scene, opts)
}

function listen(section, q, scene) {
  const tools = section.querySelector('.history-tools')
  const input = tools.querySelector('input')
  input.maxLength = 96
  function redraw(scroll = false) {
    results(section, q, scene)
    // Keep free text local to this history entry, including on Back from a vote.
    history.replaceState({ battleSearch: q.search }, '', searchURL(q, scene))
    if (scroll) {
      const count = section.querySelector('.bout-count span')
      count.focus({ preventScroll: true })
      count.scrollIntoView({ block: 'start' })
    }
  }
  function update(event) {
    q[event.target.name] = event.target.value
    q.page = 1
    redraw()
  }
  input.value = q.search
  input.addEventListener('input', update)
  for (const select of tools.querySelectorAll('select')) select.addEventListener('change', update)
  section.addEventListener('click', (event) => {
    const button = event.target.closest('button')
    if (!button) return
    if (button.dataset.step) {
      q.page += Number(button.dataset.step)
      redraw(true)
    } else if (button.hasAttribute('data-reset') || button.dataset.series) {
      const feature = button.classList.contains('scoreboard')
      if (feature || !button.dataset.series) {
        Object.assign(q, historyFilter())
        input.value = ''
        for (const select of tools.querySelectorAll('select')) select.value = q[select.name]
      }
      q.group = button.dataset.series || 'all'
      q.page = 1
      redraw()
      if (feature) section.querySelector('.bout-scopes').scrollIntoView({ block: 'start' })
      if (!button.dataset.series) input.focus({ preventScroll: true })
    }
  })
  results(section, q, scene)
}

function otherMeetings(fight, scene) {
  const ids = new Set([fight.a.person.id, fight.b.person.id])
  const others = battles
    .filter((f) => f !== fight && ids.has(f.a.person.id) && ids.has(f.b.person.id))
    .sort((a, b) => a.year - b.year)
  if (!others.length) return ''
  return `<section class="other-bouts"><h2>Other meetings</h2>${others
    .map(
      (f) =>
        `<a data-duel href="${battleURL(scene, { fight: f.slug })}"><span>${f.year} · ${f.comic}</span><b>${f.finish} →</b></a>`
    )
    .join('')}</section>`
}

export function openHistory(root, params, scene, shareLink) {
  const fight = bySlug.get(params.get('fight'))
  const q = historyFilter(params, history.state?.battleSearch)
  const lead = `${battles.length} fights from the comics · ${Math.min(...years)}–${Math.max(...years)}`
  root.innerHTML = `<section class="library battle-page">
    ${title('Battle', 'History')}
    ${
      fight
        ? `<a class="history-back" data-duel href="${battleURL(scene)}">← Browse all ${battles.length} fights</a>`
        : `<p class="subheading">${lead}</p>${board()}`
    }
    <div class="browser">
      ${fight ? `<div class="one-bout">${battleCard(fight, scene)}${otherMeetings(fight, scene)}</div>` : controls(q)}
      <p class="bout-key">We count each bout separately, including rematches and races for a prize. “No decision” covers interruptions, truces and fights that end off the page. Dates use the year the issue went on sale. Rematches use the versions in our roster.</p>
    </div>
  </section>`
  const section = root.querySelector('.battle-page')
  if (!fight) listen(section, q, scene)
  section.addEventListener('click', (event) => {
    const bout = bySlug.get(event.target.closest('[data-share]')?.dataset.share)
    if (!bout) return
    const label = pairing(bout) + ' · ' + bout.comic
    shareLink({
      url: new URL(battleURL(null, { fight: bout.slug }), location.href).href,
      title: label + ' · Versus Lab',
      text: label,
      copied: 'Battle link copied.',
      heading: 'Share this battle',
      detail: 'this fight in Battle History.',
    })
  })
  return fight ? pairing(fight) + ' · ' + fight.comic : ''
}
