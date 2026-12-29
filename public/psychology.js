import { lookup } from './characters.js'
import { head, icon, inks, searchBar, variant, clean } from './ui.js'
import { brain, symbol } from './mind-art.js'
import { stories } from './mind-stories.js'
import { profiles } from './mind-profiles.js'
import { mindOrder, mindURL } from './mind-links.js'
import { disciplines } from './mind-rankings.js'

const sections = {
  profiles: 'Profiles',
  intelligence: 'Intelligence ranks',
  personality: 'Personality',
  brain: 'Brain & senses',
  dsm: 'DSM stories',
}
const imprints = { all: 'All', marvel: 'Marvel', dc: 'DC' }
const byId = new Map(profiles.map((entry) => [entry.id, entry]))
const files = mindOrder.map((id) => {
  const c = lookup.get(id)
  const p = byId.get(id)
  const scenes = stories.filter((s) => s.cases.some((example) => example.id === id))
  const name = p.name || c.name
  const identity = p.identity || c.identity
  const terms = [name, identity, p.theme, ...p.tags, ...scenes.map((s) => s.name)]
  return { ...p, c, name, identity, scenes, terms: terms.map(clean) }
})
const findFile = (slug) => files.find((p) => p.c.slug === slug)
const title = 'Minds of the Multiverse'
const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
const ref = ([label, href]) =>
  `<a class="mind-source" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icon('link')}${esc(label)}</a>`

// Only catalog objects can flow into the template, even for a pasted link.
export function readMinds(params) {
  const profile = findFile(params.get('profile'))
  const partner = findFile(params.get('compare'))
  const compare = profile && profile !== partner ? partner : undefined
  const requested = params.get('section')
  const section = !profile && Object.hasOwn(sections, requested) ? requested : 'profiles'
  const choices = stories.filter((s) => s.section === section)
  const story = choices.find((s) => s.slug === params.get('topic')) || choices[0]
  const skill = disciplines.find((d) => d.slug === params.get('by')) || disciplines[0]
  const filter = params.get('publisher')?.toLowerCase()
  const publisher = Object.hasOwn(imprints, filter) ? filter : 'all'
  const subject = profile
    ? profile.name + (compare ? ' & ' + compare.name : '')
    : section === 'intelligence'
      ? skill.name + ' · Top 25'
      : section === 'profiles' && story === choices[0]
        ? ''
        : story.name
  return {
    section,
    profile,
    compare,
    choices,
    story,
    skill,
    publisher,
    title: subject ? subject + ' · ' + title : title,
  }
}

export function psychologyURL(state, scene) {
  const { section, profile, compare, story, skill, publisher } = state
  if (profile) return mindURL(scene, { profile: profile.c.slug, compare: compare?.c.slug })
  const params = section === 'profiles' ? {} : { section }
  if (section === 'intelligence') {
    params.by = skill.slug
    if (publisher !== 'all') params.publisher = publisher
  } else if (story !== state.choices[0]) params.topic = story.slug
  return mindURL(scene, params)
}

function masthead(state, scene) {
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
        ${state.section === key ? 'aria-current="page"' : ''}>${esc(label)}${key === 'profiles' ? '<b>25</b>' : key === 'intelligence' ? '<b>12</b>' : ''}</a>`
      )
      .join('')}
  </div></div>`
}

const chapterLink = 'https://www.psychiatry.org/psychiatrists/practice/dsm/about-dsm'
const fileURL = (file, scene) => mindURL(scene, { profile: file.c.slug })
const storyURL = (story, scene) =>
  mindURL(scene, { section: story.section === 'profiles' ? '' : story.section, topic: story.slug })

function chapterNote() {
  return `<div class="mind-note"><h3>Where the label comes from</h3>
    <p>We group stories by <a href="${chapterLink}" rel="noopener noreferrer" target="_blank">DSM-5-TR</a> chapter. The source line distinguishes a character’s own description from a writer’s comment or a publisher’s account. A theme can fit a chapter without establishing a diagnosis.</p>
    <p>These readings belong to specific comics. They carry no scores and have no effect on fight predictions.</p>
  </div>`
}

function casePanel(example, scene) {
  const { id, version, evidence, scene: description, reference, href } = example
  const file = files.find((p) => p.id === id)
  return `<article class="mind-case" ${inks(file.c)}>
    <a class="case-art" data-duel href="${fileURL(file, scene)}" aria-label="Read ${esc(file.name)}’s psychology profile">
      ${head(file.c, true)}<span>Read profile</span>
    </a>
    <div>
      <p class="mind-kicker">${file.c.publisher} · ${esc(version)}</p>
      <h3><a data-duel href="${fileURL(file, scene)}">${esc(file.name)}</a></h3>
      <p>${esc(description)}</p>
      <span class="mind-credit">${esc(evidence)}</span>
      ${ref([reference, href])}
    </div>
  </article>`
}

function feature(state, scene) {
  const { story, choices, section } = state
  const next = choices[(choices.indexOf(story) + 1) % choices.length]
  const [first, second] = story.cases.map((item) => lookup.get(item.id))
  return `<section class="mind-feature" aria-labelledby="reading-title">
    <div class="mind-topics" role="group" aria-label="Story topics">
      ${choices
        .map(
          (s) => `<a data-duel id="topic-${s.slug}" data-stay href="${storyURL(s, scene)}"
        ${story === s ? 'aria-current="true"' : ''}>${esc(s.name)}</a>`
        )
        .join('')}
      ${section === 'profiles' ? `<a class="mind-skip" data-duel href="${mindURL(scene)}#mind-directory">Browse all 25</a>` : ''}
    </div>
    ${story.chapter ? `<p class="mind-chapter">DSM-5-TR · ${esc(story.chapter)}</p>` : ''}
    <h2 id="reading-title" tabindex="-1">${esc(story.question)}</h2>
    <div class="mind-cases">${story.cases.map((item) => casePanel(item, scene)).join('')}</div>
    <div class="mind-story-actions">
      <details>
        <summary>Our reading</summary>
        <div class="mind-reading"><p>${esc(story.take)}</p>${story.source ? ref(story.source) : ''}</div>
      </details>
      ${second ? `<a class="mind-text" data-duel href="${mindURL(scene, { profile: first.slug, compare: second.slug })}">Read side by side</a>` : ''}
      <a class="mind-next" id="next-story" data-stay data-duel href="${storyURL(next, scene)}">Next story</a>
    </div>
  </section>`
}

function directoryCard(file, scene) {
  const { c, name, theme } = file
  return `<a class="mind-card" data-duel ${inks(c)} href="${fileURL(file, scene)}" aria-label="${esc(name)} · ${esc(theme)}">
    <div>${head(c)}<span class="mind-imprint ${c.publisher.toLowerCase()}">${c.publisher}</span></div>
    <strong>${esc(name)}</strong><small>${esc(theme)}</small>
  </a>`
}

function directory(state, scene) {
  const all = state.section === 'profiles'
  const shelf = all ? files : files.filter((p) => p.scenes.some((s) => s.section === state.section))
  return `<section class="mind-directory" id="mind-directory" tabindex="-1" aria-labelledby="directory-title">
    <div class="mind-section-head">
      <h2 id="directory-title">${all ? 'Psychology profiles' : 'Meet the characters'}</h2>
      ${
        all
          ? `<div class="mind-find">${searchBar('Name or trait', 'Search psychology profiles by name or trait')}
        <span role="status" aria-live="polite" class="mind-count"></span></div>`
          : `<a class="mind-text" data-duel href="${mindURL(scene)}#mind-directory">All 25 profiles</a>`
      }
    </div>
    <div class="mind-grid">${shelf.map((p) => directoryCard(p, scene)).join('')}</div>
    ${all ? '<div class="mind-empty" hidden><p>No profiles match. Try “trust”, “memory” or “Reed”.</p><button class="mind-text" data-action="mind-clear">Clear search</button></div>' : ''}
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
  const { name, identity, c, question, theme } = file
  return `<div class="mind-person" ${inks(c)}>
    <div class="mind-person-head">
      ${head(c, true)}
      <div>
        <p class="mind-kicker">${c.publisher} · ${esc(identity)}</p>
        <h2>${esc(name)}</h2>
        <p class="mind-subject">${esc(theme)}</p>
      </div>
    </div>
    <p class="mind-question">${esc(question)}</p>
    <div class="mind-tags">${file.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    <button class="mind-text" data-action="profile" data-id="${file.id}">${file.id === 37 ? 'Justice League character file' : 'Biography &amp; powers'}</button>
  </div>`
}

function mindFileEvidence(file, scene) {
  return file.scenes
    .map((s) => {
      const note = s.cases.find((example) => example.id === file.id)
      return `<article class="mind-scene">
      <span class="mind-credit">${esc(note.evidence)} · ${esc(note.version)}</span>
      <p>${esc(note.scene)}</p>
      ${ref([note.reference, note.href])}
      ${file.further ? ref(file.further) : ''}
      <a class="mind-text" data-duel href="${storyURL(s, scene)}">Explore ${esc(s.name.toLowerCase())}</a>
    </article>`
    })
    .join('')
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
    return '<p>This profile follows John Jones. The ranked Martian Manhunter is the Justice League’s J’onn J’onzz.</p>'
  return (
    intelligencePlaces(file.id, scene) ||
    `<p>This character didn’t make a top 25.</p><a class="mind-text" data-duel href="${mindURL(scene, { section: 'intelligence' })}">See the rankings</a>`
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
      <label>Read alongside
        <select id="mind-compare" name="mind-compare" aria-label="Compare with another profile">
          <option value="${fileURL(profile, scene)}">Single profile</option>
          ${options.map((p) => `<option value="${mindURL(scene, { profile: profile.c.slug, compare: p.c.slug })}" ${p === compare ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}
        </select>${icon('down')}
      </label>
    </div>
    <article class="mind-sheet">
      ${columns('', (p) => mindFileHeader(p))}
      ${columns('What drives them', (p) => `<p>${esc(p.drive)}</p>`)}
      ${columns('How they think', (p) => `<p>${esc(p.method)}</p>`)}
      ${columns('Under pressure', (p) => `<p>${esc(p.tension)}</p>`)}
      ${columns('In the story', (p) => mindFileEvidence(p, scene))}
      ${columns('Intelligence ranks', (p) => placements(p, scene))}
    </article>
    <p class="mind-footnote">Our profiles interpret particular stories. Follow the source links to see where a reading comes from. The portraits come from the character roster.</p>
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
  const topic = {
    fluid: 'reasoning',
    knowledge: 'reasoning',
    creativity: 'invention',
    strategy: 'strategy',
    social: 'empathy',
    metacognition: 'pride',
    memory: 'movement',
    speed: 'perception',
  }[skill.slug]
  const related = stories.find((s) => s.slug === topic)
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
          <p>The editors picked 25 examples of each skill across the 400 characters. We look at what problem a character faced, what they did themselves and where equipment or powers helped. Specific feats carry more weight than a reputation for genius.</p>
          <p>Each order is a judgment call. These lists don’t measure IQ, replace the seven ability charts or affect the match predictions.</p>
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
          ? '25 characters · Select a portrait for details'
          : rows.length + ' of 25 · Original places shown'
      }</p>
    </div>
    <ol class="mind-ranking" aria-label="${esc(skill.name)} · ${imprints[publisher]}">${rows.map((row) => rankRow(row, scene)).join('')}</ol>
    <div class="mind-ending">
      <a class="mind-text" data-duel href="${href(skill.slug, publisher)}#intel-title">Choose another skill</a>
      ${related ? `<a class="mind-text" data-duel href="${storyURL(related, scene)}">${esc(related.question)}</a>` : ''}
    </div>
  </section>`
}

export function psychologyPage(state, scene) {
  const { section, profile } = state
  const content = profile
    ? study(state, scene)
    : section === 'intelligence'
      ? intel(state, scene)
      : feature(state, scene) + directory(state, scene) + (section === 'dsm' ? chapterNote() : '')
  return `<section class="minds">
    ${masthead(state, scene)}
    <div class="mind-body">${content}</div>
  </section>`
}
