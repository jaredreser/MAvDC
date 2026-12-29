import { lookup } from './characters.js'
import { clean, head, icon, searchBar } from './ui.js'
import { entries, topics } from './mind-conditions.js'
import { mindOrder, mindURL } from './mind-links.js'
import { esc, ref } from './mind-references.js'

const publishers = { all: 'All', marvel: 'Marvel', dc: 'DC' }
const evidence = {
  all: 'All sources',
  named: 'Comic or publisher',
  creator: 'Creator comment',
  reading: 'Our reading',
}
const byTopic = new Map(topics.map((t) => [t.slug, t]))
const traits = topics.filter((t) => t.chapter === 'traits')
const clinical = topics.filter((t) => t.chapter !== 'traits')

// A character can occur on many lists. Store the reasons together, but keep
// continuity and evidence attached to each entry, even on a two-list view.
const byId = new Map()
for (const row of entries) {
  const c = lookup.get(row.id)
  if (!byId.has(row.id)) {
    const name = row.name || c.name
    const identity = row.identity || c.identity
    byId.set(row.id, {
      c,
      name,
      identity,
      rows: [],
      terms: [name, identity, ...(row.aliases || [])].map(clean),
    })
  }
  byId.get(row.id).rows.push(row)
}
const people = Array.from(byId.values()).sort((a, b) => a.name.localeCompare(b.name, 'en'))
export const listCount = topics.length
const personURL = (scene, c) => mindURL(scene, { section: 'dsm', character: c.slug })
const label = (topic) =>
  topic === 'multiple' ? 'On two or more lists' : byTopic.get(topic)?.name || 'All characters'
const plural = (count, noun) => count + ' ' + noun + (count === 1 ? '' : 's')
const group = (t) => (t.chapter === 'traits' ? 'Traits & behavior' : t.chapter)

export function readConditions(params, publisher) {
  const person = people.find(({ c }) => c.slug === params.get('character'))
  if (person) return { person, publisher: 'all', basis: 'all', title: person.name + ' · Conditions & traits' }
  const basis = Object.hasOwn(evidence, params.get('basis')) ? params.get('basis') : 'all'
  const primary = params.get('topic')
  const topic = byTopic.has(primary) || primary === 'multiple' ? primary : ''
  const secondary = params.get('also')
  const also = byTopic.has(topic) && byTopic.has(secondary) && topic !== secondary ? secondary : ''
  const title = (topic ? label(topic) : 'Conditions & traits') + (also ? ' + ' + label(also) : '')
  return { topic, also, publisher, basis, title }
}

export function conditionURL(scene, { person, topic, also, publisher, basis }) {
  if (person) return personURL(scene, person.c)
  return mindURL(scene, {
    section: 'dsm',
    topic,
    also,
    publisher: publisher === 'all' ? '' : publisher,
    basis: basis === 'all' ? '' : basis,
  })
}

export function conditionRows({ topic, also, publisher = 'all', basis = 'all' } = {}) {
  const result = []
  for (const p of people) {
    if (publisher !== 'all' && p.c.publisher !== publishers[publisher]) continue
    const rows = basis === 'all' ? p.rows : p.rows.filter((r) => r.basis === basis)
    if (!rows.length) continue
    if (topic === 'multiple' && rows.length < 2) continue
    if (topic && topic !== 'multiple' && !rows.some((r) => r.topic === topic)) continue
    if (also && !rows.some((r) => r.topic === also)) continue
    result.push({ ...p, rows })
  }
  return result
}

export function conditionsCSV() {
  const columns = [
    'Character',
    'Identity',
    'Publisher',
    'List',
    'Group',
    'Basis',
    'Key detail',
    'Version',
    'Evidence',
    'Sources',
    'Background reading',
  ]
  const rows = people.flatMap((p) =>
    p.rows.map((r) => {
      const t = byTopic.get(r.topic)
      return [
        p.name,
        p.identity,
        p.c.publisher,
        t.name,
        group(t),
        evidence[r.basis],
        r.signal,
        r.version,
        r.note,
        r.refs.map(([, url]) => url).join(' | '),
        t.refs.map(([, url]) => url).join(' | '),
      ]
    })
  )
  return (
    [columns, ...rows]
      .map((row) => row.map((field) => '"' + field.replaceAll('"', '""') + '"').join(','))
      .join('\r\n') + '\r\n'
  )
}

function tally(rows) {
  const counts = new Map()
  for (const p of rows) for (const entry of p.rows) counts.set(entry.topic, (counts.get(entry.topic) || 0) + 1)
  return counts
}

function listMenu(state, scene) {
  const { topic, publisher, basis } = state
  const all = conditionRows({ publisher, basis })
  const counts = tally(all)
  const marvel = tally(all.filter((p) => p.c.publisher === 'Marvel'))
  const max = Math.max(1, ...counts.values())
  const item = (key, n) => {
    const m = marvel.get(key) || 0
    const split = byTopic.has(key)
      ? `<i class="condition-meter" aria-hidden="true" style="--m:${(m / max) * 100}%;--sum:${(n / max) * 100}%"></i>`
      : ''
    const name = esc(label(key))
    const description = split
      ? `title="${m} Marvel · ${n - m} DC" aria-label="${name}, ${n} total, ${m} Marvel, ${n - m} DC"`
      : ''
    return `<a data-duel href="${conditionURL(scene, { topic: key, publisher, basis })}#condition-results" ${description}
    ${key === topic ? 'aria-current="page"' : ''}><span>${name}${split}</span><b>${n}</b></a>`
  }
  const block = (title, group) =>
    `<h3>${title}</h3><div>${group.map((t) => item(t.slug, counts.get(t.slug) || 0)).join('')}</div>`
  return `<nav class="condition-menu" id="condition-lists" aria-label="Condition and trait lists" tabindex="-1">
    <div>${item('', all.length)}${item('multiple', all.filter((p) => p.rows.length > 1).length)}</div>
    <p class="condition-key"><span>Marvel</span><span>DC</span><span>Characters</span></p>
    ${block('Traits &amp; behavior', traits)}
    ${block('DSM-5-TR topics', clinical)}
    ${publisher === 'all' && basis === 'all' ? '' : `<a class="clear-choices" data-duel href="${conditionURL(scene, { topic })}#condition-results">Clear filters</a>`}
  </nav>`
}

function intersections(state, scene) {
  const { topic, also } = state
  if (!byTopic.has(topic)) return ''
  const counts = tally(conditionRows({ ...state, also: '' }))
  const others = topics
    .filter((t) => t.slug !== topic && (counts.has(t.slug) || t.slug === also))
    .sort((a, b) => (counts.get(b.slug) || 0) - (counts.get(a.slug) || 0))
  if (!others.length) return ''
  return `<div class="condition-overlap" role="group" aria-label="Show characters on both lists">
    <strong>Also listed under</strong>${others
      .map((t) => {
        const on = t.slug === also
        return `<a data-duel href="${conditionURL(scene, { ...state, also: on ? '' : t.slug })}#condition-results"
        ${on ? 'aria-current="true"' : ''}>${esc(t.name)} <b>${counts.get(t.slug) || 0}</b>${on ? '<span class="sr-only">Remove second list</span>' + icon('close') : ''}</a>`
      })
      .join('')}
  </div>`
}

function picks(state, t, scene) {
  if (!t?.picks || state.also || state.publisher !== 'all' || state.basis !== 'all') return ''
  return `<div class="condition-picks">
    <strong class="mind-kicker">Our clearest picks</strong>
    <div>${t.picks
      .map((id) => {
        const { c, name } = byId.get(id)
        return `<a data-duel href="${personURL(scene, c)}#condition-results">${head(c, true)}<span>${esc(name)}</span></a>`
      })
      .join('')}</div>
  </div>`
}

function listHeader(state, scene) {
  const t = byTopic.get(state.topic)
  const definition =
    t?.definition ||
    (state.topic === 'multiple'
      ? 'Each character appears on at least two lists. Pick a name to see which versions we used.'
      : 'Pick a name to see the evidence, or choose a list to see who else is on it.')
  return `<div class="condition-title">
    <a class="mind-text condition-jump" href="#condition-lists">Choose a list</a>
    ${t ? `<p class="mind-kicker">${esc(group(t))}</p>` : ''}
    <h3>${esc(label(state.topic))}${state.also ? ` <span>+ ${esc(label(state.also))}</span>` : ''}</h3>
    <p>${esc(definition)}</p>
    ${t ? `<div class="condition-refs">${t.refs.map(ref).join('')}</div>` : ''}
    ${picks(state, t, scene)}
    ${intersections(state, scene)}
  </div>`
}

function filters(state, scene) {
  const full = conditionRows({ ...state, publisher: 'all' })
  const counts = { all: full.length, marvel: full.filter((p) => p.c.publisher === 'Marvel').length }
  counts.dc = counts.all - counts.marvel
  return `<div class="condition-controls">
    <div class="condition-publishers" role="group" aria-label="Characters by publisher">
      ${Object.entries(publishers)
        .map(
          ([key, title]) =>
            `<a id="condition-${key}" data-duel data-stay href="${conditionURL(scene, { ...state, publisher: key })}"
          ${state.publisher === key ? 'aria-current="true"' : ''}>${title} <b>${counts[key]}</b></a>`
        )
        .join('')}
    </div>
    <div class="condition-tools">
      ${byTopic.has(state.topic) ? searchBar('Name or identity', 'Search these characters by name or identity') : searchBar('Name, identity or topic', 'Search these characters by name, identity or topic')}
    </div>
    <div class="condition-bases" role="group" aria-label="Filter by source">
      ${Object.entries(evidence)
        .map(
          ([key, title]) =>
            `<a data-duel data-stay id="evidence-${key}" class="source-choice ${key}" href="${conditionURL(scene, { ...state, basis: key })}" ${state.basis === key ? 'aria-current="true"' : ''}>${title}</a>`
        )
        .join('')}
    </div>
  </div>`
}

function evidenceRow(row, scene, full = false, showList = false) {
  const info = `<div class="condition-evidence">
    <p>${esc(row.note)}</p>
    ${row.refs.map(ref).join('')}
  </div>`
  return `<div class="condition-reason">
    ${full || showList ? `<a class="condition-tag" data-duel href="${conditionURL(scene, { topic: row.topic })}#condition-results">${esc(label(row.topic))}</a>` : ''}
    <div><span class="condition-kind ${row.basis}">${evidence[row.basis]}</span><strong>${esc(row.signal)}</strong></div>
    <small>${esc(row.version)}</small>
    ${full ? info : `<details><summary>Why &amp; sources<span class="sr-only"> for ${esc(byId.get(row.id).name)} · ${esc(label(row.topic))}</span></summary>${info}</details>`}
  </div>`
}

function personLine(p, state, scene) {
  const { c, name, identity, rows } = p
  const details = byTopic.has(state.topic)
  const line = details
    ? [state.topic, state.also]
        .filter(Boolean)
        .map((slug) =>
          evidenceRow(
            rows.find((r) => r.topic === slug),
            scene,
            false,
            !!state.also
          )
        )
        .join('')
    : rows
        .map(
          (r) =>
            `<a class="condition-tag" data-duel href="${conditionURL(scene, { topic: r.topic, publisher: state.publisher, basis: state.basis })}#condition-results">${esc(label(r.topic))}</a>`
        )
        .join('')
  const topics = details ? '' : rows.map((r) => r.topic).join(' ')
  return `<li class="condition-row" data-character-id="${c.id}" data-lists="${topics}">
    <a data-duel href="${personURL(scene, c)}#condition-results" class="condition-person" aria-label="${esc(name)} · ${plural(p.rows.length, 'list')} with sources">
      ${head(c)}
      <span><strong>${esc(name)}</strong><small>${c.publisher}${identity === name ? '' : ' · ' + esc(identity)}</small>
      <span class="condition-count">${plural(p.rows.length, 'list')} →</span></span>
    </a>
    <div class="${details ? 'condition-reasons' : 'condition-tags'}">${line}</div>
  </li>`
}

function personFile(person, scene) {
  const { c, name, identity, rows } = person
  return `<div class="condition-file">
    <div class="condition-heading">
      ${head(c, true)}<div><p class="mind-kicker">${c.publisher}${identity === name ? '' : ' · ' + esc(identity)} · ${plural(rows.length, 'list')}</p>
      <h3>${esc(name)}</h3><div>
        ${mindOrder.includes(c.id) ? `<a data-duel class="mind-text" href="${mindURL(scene, { profile: c.slug })}">Psychology profile</a>` : ''}
        <button class="mind-text" data-action="profile" data-id="${c.id}">${c.id === 37 ? 'Justice League biography' : c.id === 13 ? 'Main universe biography' : 'Biography &amp; powers'}</button>
      </div></div>
    </div>
    ${rows.map((r) => evidenceRow(r, scene, true)).join('')}
  </div>`
}

const searchTopics = new Map(topics.map((t) => [t.slug, [t.name, ...t.terms.split(',')].map(clean)]))

export function searchConditions(root, value) {
  const term = clean(value)
  const lines = root.querySelectorAll('.condition-row')
  let hits = 0
  for (const line of lines) {
    const p = byId.get(Number(line.dataset.characterId))
    const match = (t) => t.includes(term)
    const matchesList = (line.dataset.lists || '')
      .split(' ')
      .some((slug) => searchTopics.get(slug)?.some(match))
    line.hidden = !!term && !p.terms.some(match) && !matchesList
    if (!line.hidden) hits++
  }
  root.querySelector('.condition-status').textContent = term
    ? hits + ' of ' + plural(lines.length, 'character')
    : plural(lines.length, 'character')
  root.querySelector('.condition-empty').hidden = hits > 0
}

function results(state, scene) {
  if (state.person)
    return `<a class="mind-text" data-duel href="${conditionURL(scene, {})}#condition-results">← All characters</a>${personFile(state.person, scene)}`
  const rows = conditionRows(state)
  return `${listHeader(state, scene)}${filters(state, scene)}
    <div class="condition-summary">
      <span class="condition-status" role="status">${plural(rows.length, 'character')}</span>
      <span>Alphabetical</span>
    </div>
    <ul class="condition-rows" aria-label="${esc(state.title)}">${rows.map((p) => personLine(p, state, scene)).join('')}</ul>
    <div class="condition-empty" ${rows.length ? 'hidden' : ''}>
      <p>${rows.length ? 'No matches for this search.' : 'No characters match these filters.'}</p>
      ${
        rows.length
          ? '<button class="mind-text" data-action="condition-clear">Clear search</button>'
          : `<a class="mind-text" data-duel href="${conditionURL(scene, { topic: state.topic })}#condition-results">Reset filters</a>`
      }
    </div>
    <a class="mind-text" href="#condition-lists">Back to lists ↑</a>`
}

export function conditionsPage(state, scene) {
  const home = !state.person && !state.topic && state.basis === 'all' && state.publisher === 'all'
  return `<section class="conditions" aria-labelledby="conditions-title">
    <div class="mind-section-head"><h2 id="conditions-title">Conditions &amp; traits</h2>
      <button class="mind-text" data-action="condition-csv">Download all ${entries.length} entries · CSV</button>
    </div>
    <div class="condition-intro">
      <p><b>${people.length} characters</b> · <b>${people.filter((p) => p.rows.length > 1).length} on multiple lists</b>. Each entry covers a specific portrayal. We don’t diagnose characters.</p>
      ${home ? '<a class="mind-text condition-jump" href="#condition-results">Find a character</a>' : ''}
      <details><summary>How we chose</summary>
        <p><b>Comic or publisher</b> means the book or publisher mentions the condition or symptom. That includes tentative suggestions. <b>Creator comment</b> covers what a writer or editor told readers. <b>Our reading</b> is a judgment you can check against the sources.</p>
        <p>We group conditions by the <a class="mind-text" href="https://www.psychiatry.org/psychiatrists/practice/dsm/about-dsm" target="_blank" rel="noopener noreferrer">DSM-5-TR</a>. The three lists under traits and behavior are our own. We don’t use mental health to predict violence or decide who wins a fight.</p>
        <p>We count each character once per list. The bars show how many come from each publisher. Pick a second list under <b>Also listed under</b> to see who appears on both. Two entries can cover different versions of a character.</p>
      </details>
    </div>
    <div class="condition-grid${home ? ' condition-home' : ''}">
      ${listMenu(state, scene)}
      <section tabindex="-1" id="condition-results" aria-label="${esc(state.title)}">${results(state, scene)}</section>
    </div>
  </section>`
}
