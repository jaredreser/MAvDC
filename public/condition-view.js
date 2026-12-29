import { lookup } from './characters.js'
import { clean, head, icon, searchBar } from './ui.js'
import { entries, guests, topics } from './mind-conditions.js'
import { mindOrder, mindURL } from './mind-links.js'
import { esc, ref } from './mind-references.js'

const publishers = { all: 'All', marvel: 'Marvel', dc: 'DC' }
const evidence = {
  all: 'All sources',
  named: 'Comic or publisher',
  creator: 'Creator comment',
  reading: 'Interpretation',
}
const byTopic = new Map(topics.map((t) => [t.slug, t]))
const traits = topics.filter((t) => t.chapter === 'traits')
const clinical = topics.filter((t) => t.chapter !== 'traits')

// A character can occur on many lists. Store the reasons together, but keep
// continuity and evidence attached to each entry, even on a two-list view.
const extraPeople = new Map(guests.map((person) => [person.id, person]))
const portrait = (c, eager) => (extraPeople.has(c.id) ? '' : head(c, eager))
const byId = new Map()
for (const row of entries) {
  const c = lookup.get(row.id) || extraPeople.get(row.id)
  if (!byId.has(row.id)) {
    const name = row.name || c.name
    const identity = row.identity || c.identity
    byId.set(row.id, {
      c,
      name,
      identity,
      rows: [],
      terms: [name, identity].map(clean),
    })
  }
  const person = byId.get(row.id)
  if (row.aliases) person.terms.push(...row.aliases.map(clean))
  person.rows.push(row)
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
  const layout = !topic && params.get('layout') === 'characters' ? 'characters' : 'traits'
  const title = topic
    ? label(topic) + (also ? ' + ' + label(also) : '')
    : layout === 'characters'
      ? 'Conditions & traits by character'
      : 'Conditions & traits'
  return { layout, topic, also, publisher, basis, title }
}

export function conditionURL(scene, { person, layout, topic, also, publisher, basis }) {
  if (person) return personURL(scene, person.c)
  return mindURL(scene, {
    section: 'dsm',
    layout: !topic && layout === 'characters' ? layout : '',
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
  return `<div role="navigation" class="condition-menu" id="condition-lists" aria-label="Condition and trait lists" tabindex="-1">
    <div>${item('multiple', all.filter((p) => p.rows.length > 1).length)}</div>
    <p class="condition-key"><span>Marvel</span><span>DC</span><span>Characters</span></p>
    ${block('Traits &amp; behavior', traits)}
    ${block('DSM-5-TR topics', clinical)}
    ${publisher === 'all' && basis === 'all' ? '' : `<a class="clear-choices" data-duel href="${conditionURL(scene, { layout: state.layout, topic })}#condition-results">Clear filters</a>`}
  </div>`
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
        return `<a data-duel href="${personURL(scene, c)}#condition-results">${portrait(c, true)}<span>${esc(name)}</span></a>`
      })
      .join('')}</div>
  </div>`
}

function listHeader(state, scene) {
  const t = byTopic.get(state.topic)
  const definition =
    t?.definition || 'Each character appears on at least two lists. Pick a name to see which versions we used.'
  return `<div class="condition-title">
    ${t ? `<p class="mind-kicker">${esc(group(t))}</p>` : ''}
    <h3>${esc(label(state.topic))}${state.also ? ` <span>+ ${esc(label(state.also))}</span>` : ''}</h3>
    <p>${esc(definition)}</p>
    ${t ? `<div class="condition-refs">${t.refs.map(ref).join('')}</div>` : ''}
    ${picks(state, t, scene)}
    ${intersections(state, scene)}
  </div>`
}

function viewSwitch(state, scene) {
  const { layout, publisher, basis, topic, person } = state
  const overview = !topic && !person
  const link = (key, title) =>
    `<a data-duel id="condition-by-${key}" ${overview ? 'data-stay' : ''}
      href="${conditionURL(scene, { layout: key, publisher, basis })}${overview ? '' : '#condition-results'}"
      ${overview && key === layout ? 'aria-current="page"' : ''}>${title}</a>`
  return `<div role="navigation" class="condition-switch" aria-label="Browse conditions and traits">
    ${link('traits', 'By trait')}${link('characters', 'By character')}
  </div>`
}

function filters(state, scene) {
  const full = conditionRows({ ...state, publisher: 'all' })
  const counts = { all: full.length, marvel: full.filter((p) => p.c.publisher === 'Marvel').length }
  counts.dc = counts.all - counts.marvel
  const active = Number(state.publisher !== 'all') + Number(state.basis !== 'all')
  return `<div class="condition-controls">
    <div class="condition-tools">
      ${byTopic.has(state.topic) ? searchBar('Name or identity', 'Search these characters by name or identity') : searchBar('Name, condition or trait', 'Search by name, identity, condition or trait')}
    </div>
    <button type="button" class="condition-toggle" data-action="condition-filters"
      aria-controls="condition-publishers condition-bases" aria-expanded="${active > 0}">
      ${icon('sliders')} Filters${active ? ` (${active})` : ''}
    </button>
    <div id="condition-publishers" class="condition-publishers" role="group" aria-label="Characters by publisher">
      ${Object.entries(publishers)
        .map(
          ([key, title]) =>
            `<a id="condition-${key}" data-duel data-stay href="${conditionURL(scene, { ...state, publisher: key })}"
          ${state.publisher === key ? 'aria-current="true"' : ''}>${title} <b>${counts[key]}</b></a>`
        )
        .join('')}
    </div>
    <div id="condition-bases" class="condition-bases" role="group" aria-label="Filter by source">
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
    <span class="condition-kind ${row.basis}">${evidence[row.basis]}</span>
    <p>${esc(row.note)}</p>
    ${row.refs.map(ref).join('')}
  </div>`
  return `<div class="condition-reason">
    ${full || showList ? `<a class="condition-tag" data-duel href="${conditionURL(scene, { topic: row.topic })}#condition-results">${esc(label(row.topic))}</a>` : ''}
    <div><strong>${esc(row.signal)}</strong></div>
    <small>${esc(row.version)}</small>
    ${full ? info : `<details><summary>Why &amp; sources<span class="sr-only"> for ${esc(byId.get(row.id).name)} · ${esc(label(row.topic))}</span></summary>${info}</details>`}
  </div>`
}

// Group the filtered rows after sorting by character, so a shared character
// appears once in every relevant group, with the source for that entry.
function traitLists(people, state, scene) {
  const lists = new Map(topics.map((t) => [t.slug, []]))
  for (const p of people)
    for (const r of p.rows) {
      const { c, name } = p
      lists.get(r.topic).push(`<li data-character-id="${c.id}" data-lists="${r.topic}">
        <a data-duel href="${personURL(scene, c)}#condition-results">
          ${portrait(c)}
          <span><strong>${esc(name)}</strong>
            <small><span class="trait-publisher ${c.publisher.toLowerCase()}">${c.publisher}</span>${p.identity === name ? '' : ' ' + esc(p.identity)}</small>
          </span>
        </a>
      </li>`)
    }
  return topics
    .map(({ slug, name, context }) => {
      const members = lists.get(slug)
      if (!members.length) return ''
      const href = conditionURL(scene, { topic: slug, publisher: state.publisher, basis: state.basis })
      return `<section class="trait-group" aria-labelledby="trait-${slug}">
      <div class="trait-heading">
        <h3 id="trait-${slug}">${esc(name)}</h3>
        <span class="trait-total">${members.length}</span>
        <a data-duel href="${href}#condition-results">Why &amp; sources<span class="sr-only"> for ${esc(name)}</span></a>
      </div>
      ${context ? `<p class="trait-context">${esc(context)}</p>` : ''}
      <ul aria-labelledby="trait-${slug}">${members.join('')}</ul>
    </section>`
    })
    .join('')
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
      ${portrait(c)}
      <span><strong>${esc(name)}</strong><small>${c.publisher}${identity === name ? '' : ' · ' + esc(identity)}</small>
      <span class="condition-count">${plural(p.rows.length, 'list')}</span></span>
    </a>
    <div class="${details ? 'condition-reasons' : 'condition-tags'}">${line}</div>
  </li>`
}

function personFile(person, scene) {
  const { c, name, identity, rows } = person
  return `<div class="condition-file">
    <div class="condition-heading">
      ${portrait(c, true)}<div><p class="mind-kicker">${c.publisher}${identity === name ? '' : ' · ' + esc(identity)} · ${plural(rows.length, 'list')}</p>
      <h3>${esc(name)}</h3>
      ${
        lookup.has(c.id)
          ? `<div>
        ${mindOrder.includes(c.id) ? `<a data-duel class="mind-text" href="${mindURL(scene, { profile: c.slug })}">Psychology profile</a>` : ''}
        <button class="mind-text" data-action="profile" data-id="${c.id}">${c.id === 37 ? 'Justice League biography' : c.id === 13 ? 'Main universe biography' : 'Biography &amp; powers'}</button>
      </div>`
          : ''
      }</div>
    </div>
    ${rows.map((r) => evidenceRow(r, scene, true)).join('')}
  </div>`
}

const searchTopics = new Map(topics.map((t) => [t.slug, [t.name, ...t.terms.split(',')].map(clean)]))

function statusText(found, total, groups, searching) {
  const count = (searching ? found + ' of ' : '') + plural(total, 'character')
  return groups === undefined ? count : plural(groups, 'list') + ' · ' + count
}

export function searchConditions(root, value) {
  const term = clean(value)
  const match = (t) => t.includes(term)
  const total = new Set()
  const visible = new Set()
  for (const line of root.querySelectorAll('[data-character-id]')) {
    const id = extraPeople.has(line.dataset.characterId)
      ? line.dataset.characterId
      : Number(line.dataset.characterId)
    const p = byId.get(id)
    total.add(id)
    const matchesList = (line.dataset.lists || '')
      .split(' ')
      .some((slug) => searchTopics.get(slug)?.some(match))
    line.hidden = !!term && !p.terms.some(match) && !matchesList
    if (!line.hidden) visible.add(id)
  }
  const groups = root.querySelectorAll('.trait-group')
  let shown = 0
  for (const section of groups) {
    const count = section.querySelectorAll('li:not([hidden])').length
    section.hidden = count === 0
    section.querySelector('.trait-total').textContent = count
    if (count) shown++
  }
  root.querySelector('.condition-status').textContent = statusText(
    visible.size,
    total.size,
    groups.length ? shown : undefined,
    term
  )
  root.querySelector('.condition-empty').hidden = visible.size > 0
}

function results(state, scene) {
  const navigation = viewSwitch(state, scene)
  if (state.person) return navigation + personFile(state.person, scene)
  const rows = conditionRows(state)
  const grouped = !state.topic && state.layout === 'traits'
  const summary = statusText(rows.length, rows.length, grouped ? tally(rows).size : undefined)
  const content = grouped
    ? traitLists(rows, state, scene)
    : `<ul class="condition-rows" aria-label="${esc(state.title)}">${rows.map((p) => personLine(p, state, scene)).join('')}</ul>`
  return `${navigation}${state.topic ? listHeader(state, scene) : ''}${filters(state, scene)}
    <div class="condition-summary${grouped ? ' trait-summary' : ''}">
      <span class="condition-status" role="status">${summary}</span>
      <span>${grouped ? 'Names A–Z' : 'Alphabetical'}</span>
    </div>
    ${content}
    <div class="condition-empty" ${rows.length ? 'hidden' : ''}>
      <p>${rows.length ? 'No matches for this search.' : 'No characters match these filters.'}</p>
      ${
        rows.length
          ? '<button class="mind-text" data-action="condition-clear">Clear search</button>'
          : `<a class="mind-text" data-duel href="${conditionURL(scene, { layout: state.layout, topic: state.topic })}#condition-results">Reset filters</a>`
      }
    </div>
    <a class="mind-text" data-duel href="#condition-results">Back to filters</a>`
}

export function conditionsPage(state, scene) {
  return `<section class="conditions" aria-labelledby="conditions-title">
    <div class="mind-section-head"><h2 id="conditions-title">Conditions &amp; traits</h2>
      <button class="mind-text" data-action="condition-csv" aria-label="Download all ${entries.length} entries as CSV"><span>Download all ${entries.length} entries ·&nbsp;</span>CSV</button>
    </div>
    <div class="condition-intro">
      <p><b>${people.length} characters</b> · <b>${people.filter((p) => p.rows.length > 1).length} on multiple lists</b><br>Select a name to see which story we used and whether the comic, the writer or our team made the connection.</p>
      <a class="mind-text condition-jump" data-duel href="#condition-lists">List index</a>
      <details><summary>How we chose</summary>
        <p>A writer may confirm a condition in an interview, or a character might mention it in passing. We explain the difference in the notes. <b>Interpretation</b> means we see a pattern in the story. These lists describe fictional portrayals and don’t give clinical diagnoses.</p>
        <p>We use the categories in the <a class="mind-text" href="https://www.psychiatry.org/psychiatrists/practice/dsm/about-dsm" target="_blank" rel="noopener noreferrer">DSM-5-TR</a>. We added three separate lists for behavior and personality traits. No entry changes a character’s chances in a fight.</p>
        <p>The bars show how many characters come from each publisher. Open <b>Why &amp; sources</b> and choose a second list under <b>Also listed under</b> to see who appears on both. We count a character once per list, even if the stories feature different versions.</p>
      </details>
    </div>
    <div class="condition-grid">
      <section tabindex="-1" id="condition-results" aria-label="${esc(state.title)}">${results(state, scene)}</section>
      ${listMenu(state, scene)}
    </div>
  </section>`
}
