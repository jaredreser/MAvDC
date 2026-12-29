import { lookup } from './characters.js'
import { head, icon, inks, searchBar, variant, clean } from './ui.js'
import { brain, symbol } from './mind-art.js'
import { esc, readings, ref } from './mind-references.js'
import { conditionsPage, conditionURL, listCount, readConditions } from './condition-view.js'
import { profiles } from './mind-profiles.js'
import { indexedIds, mindOrder, mindURL } from './mind-links.js'
import { disciplines } from './mind-rankings.js'

export { conditionsCSV, searchConditions } from './condition-view.js'

const sections = {
  profiles: 'Profiles',
  intelligence: 'Intelligence ranks',
  dsm: 'DSM & traits',
}
const imprints = { all: 'All', marvel: 'Marvel', dc: 'DC' }
const byId = new Map(profiles.map((entry) => [entry.id, entry]))
const files = mindOrder.map((id) => {
  const c = lookup.get(id)
  const p = byId.get(id)
  const sources = readings[id]
  const name = p.name || c.name
  const identity = p.identity || c.identity
  const terms = [name, identity, p.theme, ...p.tags, ...sources.map((s) => s.topic)]
  return { ...p, c, name, identity, sources, terms: terms.map(clean) }
})
const findFile = (slug) => files.find((p) => p.c.slug === slug)
const title = 'Minds of the Multiverse'

// Only catalog objects can flow into the template, even for a pasted link.
export function readMinds(params) {
  const profile = findFile(params.get('profile'))
  const partner = findFile(params.get('compare'))
  const compare = profile && profile !== partner ? partner : undefined
  const requested = params.get('section')
  // Keep old bookmarks for psychopathy working after retiring the story tabs.
  const oldTraits = requested === 'personality' && params.get('topic') === 'psychopathy'
  const section = profile
    ? 'profiles'
    : oldTraits
      ? 'dsm'
      : Object.hasOwn(sections, requested)
        ? requested
        : 'profiles'
  const skill = disciplines.find((d) => d.slug === params.get('by')) || disciplines[0]
  const filter = params.get('publisher')?.toLowerCase()
  const publisher = Object.hasOwn(imprints, filter) ? filter : 'all'
  const conditions = section === 'dsm' ? readConditions(params, publisher) : undefined
  const subject = profile
    ? profile.name + (compare ? ' & ' + compare.name : '')
    : section === 'intelligence'
      ? skill.name + ' · Top 25'
      : conditions?.title || ''
  return {
    section,
    profile,
    compare,
    conditions,
    skill,
    publisher,
    title: subject ? subject + ' · ' + title : title,
  }
}

export function psychologyURL(state, scene) {
  const { section, profile, compare, conditions, skill, publisher } = state
  if (profile) return mindURL(scene, { profile: profile.c.slug, compare: compare?.c.slug })
  if (conditions) return conditionURL(scene, conditions)
  const params = section === 'profiles' ? {} : { section }
  if (section === 'intelligence') {
    params.by = skill.slug
    if (publisher !== 'all') params.publisher = publisher
  }
  return mindURL(scene, params)
}

function masthead(state, scene) {
  const totals = { profiles: files.length, intelligence: disciplines.length, dsm: listCount }
  return `<div class="mind-cover">
    <div class="mind-banner">
      <div class="mind-brand">
        <span>Psychology</span>
        <h1>Minds of the <em>Multiverse</em></h1>
      </div>
      ${brain}
      <button type="button" class="mind-share" data-action="share" aria-label="Share this psychology page">${icon('share')}<span>Share</span></button>
    </div>
  </div>
  <div class="mind-nav"><div role="navigation" aria-label="Minds of the Multiverse">
    ${Object.entries(sections)
      .map(
        ([key, label]) =>
          `<a data-duel href="${mindURL(scene, key === 'profiles' ? {} : { section: key })}"
        ${state.section === key ? 'aria-current="page"' : ''}>${esc(label)}<b>${totals[key]}</b></a>`
      )
      .join('')}
  </div></div>`
}

const fileURL = (file, scene) => mindURL(scene, { profile: file.c.slug })

function directoryCard(file, scene) {
  const { c, name, theme } = file
  return `<a class="mind-card" data-duel ${inks(c)} href="${fileURL(file, scene)}" aria-label="${esc(name)} · ${esc(theme)}">
    <div>${head(c)}<span class="mind-imprint ${c.publisher.toLowerCase()}">${c.publisher}</span></div>
    <strong>${esc(name)}</strong><small>${esc(theme)}</small>
  </a>`
}

function directory(scene) {
  return `<section class="mind-directory" id="mind-directory" tabindex="-1" aria-labelledby="directory-title">
    <div class="mind-section-head">
      <h2 id="directory-title">Psychology profiles</h2>
      <div class="mind-find">${searchBar('Name or trait', 'Search psychology profiles by name or trait')}
        <span role="status" aria-live="polite" class="mind-count"></span>
      </div>
    </div>
    <div class="mind-grid">${files.map((p) => directoryCard(p, scene)).join('')}</div>
    <div class="mind-empty" hidden><p>No profiles match. Try “trust”, “memory” or “Reed”.</p><button class="mind-text" data-action="mind-clear">Clear search</button></div>
  </section>`
}

export function searchMinds(root, value) {
  const term = clean(value)
  let count = 0
  root.querySelectorAll('.mind-grid .mind-card').forEach((el, i) => {
    const show = !term || files[i].terms.some((t) => t.includes(term))
    el.hidden = !show
    if (show) count++
  })
  root.querySelector('.mind-count').textContent = count + ' of ' + files.length
  root.querySelector('.mind-empty').hidden = !!count
}

function mindFileHeader(file) {
  const { name, identity, c, lead, paragraphs, theme } = file
  return `<div class="mind-person" ${inks(c)}>
    <div class="mind-person-head">
      ${head(c, true)}
      <div>
        <p class="mind-kicker">${c.publisher} · ${esc(identity)}</p>
        <h2>${esc(name)}</h2>
        <p class="mind-subject">${esc(theme)}</p>
      </div>
    </div>
    <p class="mind-lede">${esc(lead)}</p>
    <div class="mind-copy">${paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</div>
    <div class="mind-tags">${file.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    <button class="mind-text" data-action="profile" data-id="${file.id}">${file.id === 37 ? 'Justice League character file' : 'Biography &amp; powers'}</button>
  </div>`
}

function mindFileEvidence(file, scene) {
  const notes = file.sources
    .map(
      ({ version, evidence, label, href }) => `<article class="mind-scene">
    <span class="mind-credit">${esc(evidence)} · ${esc(version)}</span>
    ${ref([label, href])}
  </article>`
    )
    .join('')
  const index = indexedIds.has(file.id)
    ? `<a class="mind-text" data-duel href="${mindURL(scene, { section: 'dsm', character: file.c.slug })}#condition-results">Conditions &amp; traits · ${esc(file.name)}</a>`
    : ''
  return notes + (file.further ? ref(file.further) : '') + index
}

export function intelligencePlaces(id, scene) {
  const hits = disciplines
    .map((skill) => ({
      skill,
      rank: skill.rows.findIndex(([entry]) => entry === id) + 1,
    }))
    .filter((e) => e.rank)
    .sort((a, b) => a.rank - b.rank)
  if (!hits.length) return ''
  return `<div class="mind-places">${hits
    .map(
      ({ skill, rank }) =>
        `<a data-duel href="${mindURL(scene, { section: 'intelligence', by: skill.slug })}#place-${id}"><b>#${rank}</b> ${esc(skill.name)}</a>`
    )
    .join('')}</div>`
}

function placements(file, scene) {
  // The Absolute and Justice League incarnations share a roster portrait.
  if (file.id === 37)
    return '<p>The rankings cover the Justice League’s J’onn J’onzz. This story follows John Jones in Absolute Martian Manhunter.</p>'
  return (
    intelligencePlaces(file.id, scene) ||
    `<p>${esc(file.name)} doesn’t appear on any of the twelve lists.</p><a class="mind-text" data-duel href="${mindURL(scene, { section: 'intelligence' })}">See the rankings</a>`
  )
}

function study(state, scene) {
  const { profile, compare } = state
  const reading = [profile, compare].filter(Boolean)
  const columns = (label, content) => `<section class="mind-line">${label ? `<h3>${esc(label)}</h3>` : ''}
    <div>${reading.map((file) => `<div>${compare && label ? `<strong class="line-name">${esc(file.name)}</strong>` : ''}${content(file)}</div>`).join('')}</div>
  </section>`
  const options = files.filter((f) => f !== profile).sort((a, b) => a.name.localeCompare(b.name, 'en'))
  return `<div class="mind-study${compare ? ' mind-paired' : ''}">
    <div class="mind-study-tools">
      <a class="mind-text" data-duel href="${mindURL(scene)}#mind-directory">All 25 profiles</a>
      <label>Compare with
        <select id="mind-compare" name="mind-compare" aria-label="Compare with another profile">
          <option value="${fileURL(profile, scene)}">Single profile</option>
          ${options.map((p) => `<option value="${mindURL(scene, { profile: profile.c.slug, compare: p.c.slug })}" ${p === compare ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
        </select>${icon('down')}
      </label>
    </div>
    <article class="mind-sheet">
      ${columns('', (p) => mindFileHeader(p))}
      ${columns('Further reading', (p) => mindFileEvidence(p, scene))}
      ${columns('Intelligence ranks', (p) => placements(p, scene))}
    </article>
  </div>`
}

export function rankedMinds(skill, publisher = 'all') {
  // A filter changes who is visible, never the position earned in the full list.
  return skill.rows
    .map(([id, reason], i) => ({ c: lookup.get(id), rank: i + 1, reason }))
    .filter(({ c }) => publisher === 'all' || c.publisher === imprints[publisher])
}

export function intelligenceCSV() {
  const quote = (cell) => (typeof cell === 'number' ? cell : '"' + cell.replaceAll('"', '""') + '"')
  const headings = ['Discipline', 'Rank', 'Character', 'Identity', 'Publisher', 'Reason']
  const rows = disciplines.flatMap((d) =>
    rankedMinds(d).map(({ rank, c, reason }) => [d.name, rank, c.name, c.identity, c.publisher, reason])
  )
  return [headings, ...rows].map((row) => row.map(quote).join(',')).join('\r\n') + '\r\n'
}

function rankRow({ rank, c, reason }, scene) {
  const p = byId.get(c.id)
  return `<li id="place-${c.id}" value="${rank}" ${inks(c)}>
    <button data-action="profile" data-id="${c.id}" aria-label="Open ${esc(c.name)}’s character file">
      <b class="mind-number">#${rank}</b>${head(c, rank <= 3)}
      <span><strong>${esc(c.name)}</strong><small>${c.publisher} · ${esc(variant(c))}</small></span>
    </button>
    <div><p>${esc(reason)}</p>
      ${p && c.id !== 37 ? `<a data-duel class="mind-text" href="${mindURL(scene, { profile: c.slug })}">Psychology profile</a>` : ''}
    </div>
  </li>`
}

function intel(state, scene) {
  const { publisher, skill } = state
  const rows = rankedMinds(skill, publisher)
  const leader = lookup.get(skill.rows[0][0])
  const href = (by, imprint) =>
    mindURL(scene, { section: 'intelligence', by, publisher: imprint === 'all' ? '' : imprint })
  return `<section class="mind-intel" aria-labelledby="intel-title">
    <div class="mind-section-head">
      <h2 id="intel-title" tabindex="-1">Twelve kinds of intelligence</h2>
      <button class="mind-text" data-action="mind-csv">Download all 12 · CSV</button>
    </div>
    <div class="mind-disciplines" role="group" aria-label="Intelligence rankings">
      ${disciplines
        .map(
          (d) => `<a data-duel data-stay id="skill-${d.slug}" href="${href(d.slug, publisher)}"
        ${skill === d ? 'aria-current="true"' : ''}>${symbol(d.slug)}<span>${esc(d.name)}</span></a>`
        )
        .join('')}
    </div>
    <div class="mind-lead">
      <p class="mind-kicker">Top 25 · ${esc(skill.name)}</p>
      <h3>${esc(skill.question)}</h3>
      <p>${esc(skill.description)}</p>
      <div class="mind-notes">
        <details><summary>Why ${esc(leader.name)} ranks #1</summary>
          <p>${esc(skill.lead)}</p>
          <div>${skill.sources.map(ref).join('')}</div>
        </details>
        <details><summary>How we ranked</summary>
          <p>We picked 25 characters from the full roster of 400 for each skill. They get to use their powers and usual gear. Wally West took first place for processing speed because he kept track of half a million people while he was getting them out of a city.</p>
          <p>The numbers tell you where we’d put each character on the list. They don’t measure IQ or affect the ability charts or fights.</p>
        </details>
      </div>
    </div>
    <div class="mind-filter">
      <div role="group" aria-label="Filter the top 25 by publisher">
        ${Object.entries(imprints)
          .map(
            ([key, name]) => `<a data-duel data-stay id="imprint-${key}" href="${href(skill.slug, key)}"
          ${publisher === key ? 'aria-current="true"' : ''}>${name}</a>`
          )
          .join('')}
      </div>
      <p role="status">${
        publisher === 'all'
          ? 'Select a portrait to see powers and stats'
          : rows.length + ' of 25 · Ranks include both publishers'
      }</p>
    </div>
    <ol class="mind-ranking" aria-label="${esc(skill.name)} · ${imprints[publisher]}">${rows.map((row) => rankRow(row, scene)).join('')}</ol>
    <div class="mind-ending">
      <a class="mind-text" data-duel href="${href(skill.slug, publisher)}#intel-title">Choose another skill</a>
    </div>
  </section>`
}

export function psychologyPage(state, scene) {
  const { section, profile } = state
  const content = profile
    ? study(state, scene)
    : section === 'intelligence'
      ? intel(state, scene)
      : section === 'dsm'
        ? conditionsPage(state.conditions, scene)
        : directory(scene)
  return `<section class="minds">
    ${masthead(state, scene)}
    <div class="mind-body">${content}</div>
  </section>`
}
