import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { lookup, roster } from '../public/characters.js'
import { profile } from '../public/library.js'
import { mindOrder, mindURL } from '../public/mind-links.js'
import { stories } from '../public/mind-stories.js'
import { profiles } from '../public/mind-profiles.js'
import { disciplines } from '../public/mind-rankings.js'
import {
  readMinds,
  psychologyPage,
  psychologyURL,
  searchMinds,
  intelligenceCSV,
  intelligencePlaces,
  rankedMinds,
} from '../public/psychology.js'

const state = (options) => readMinds(new URLSearchParams(options))
const rendered = (options) => psychologyPage(state(options))
const links = (markup) => [...markup.matchAll(/href="([^"]+)"/g)].map((m) => m[1])
const slugs = mindOrder.map((id) => lookup.get(id).slug)
const source = ([label, href]) => {
  assert.ok(label && label.trim())
  assert.equal(new URL(href).protocol, 'https:')
}
const skills = [
  'Fluid reasoning',
  'Acquired knowledge',
  'Working memory',
  'Processing speed',
  'Spatial reasoning',
  'Verbal intelligence',
  'Scientific creativity',
  'Deductive reasoning',
  'Strategic intelligence',
  'Tactical intelligence',
  'Social intelligence',
  'Metacognition',
]

test('Psychology opens a directory with exactly 25 profiles, also linked from the roster', async () => {
  const html = await readFile('public/index.html', 'utf8')
  assert.ok(html.includes('data-page="psychology" href="/?view=psychology"'))
  assert.ok(html.includes('href="/psychology.css"'))
  assert.equal(mindOrder.length, 25)
  assert.equal(new Set(mindOrder).size, 25)
  assert.equal(profiles.length, 25)
  assert.deepEqual(new Set(profiles.map((p) => p.id)), new Set(mindOrder))
  const page = rendered({})
  assert.match(page, /Minds of the <em>Multiverse/)
  assert.equal(page.match(/class="mind-card"/g).length, 25)
  for (const c of roster) {
    const hasProfile = mindOrder.includes(c.id)
    assert.equal(profile(c).includes('class="mind-file-link"'), hasProfile)
    if (hasProfile) {
      const url = mindURL(undefined, { profile: c.slug })
      assert.ok(links(profile(c)).includes(url))
      assert.ok(links(page).includes(url))
    }
  }
})

test('Each profile tells its own story once and links back to the relevant comics and commentary', () => {
  for (const p of profiles) {
    for (const field of ['theme', 'lead']) assert.ok(p[field]?.trim(), p.id + ' ' + field)
    assert.ok(p.paragraphs.length >= 2)
    assert.ok(p.tags.length >= 2)
    if (p.further) source(p.further)
    const page = rendered({ profile: lookup.get(p.id).slug })
    assert.equal(page.match(/class="mind-person"/g).length, 1)
    assert.equal(page.match(/class="mind-line"/g).length, 3)
    const escape = (s) =>
      s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    for (const text of [p.lead, ...p.paragraphs]) {
      assert.ok(text.trim())
      assert.equal(page.split(escape(text)).length, 2)
    }
    for (const s of stories) {
      const note = s.cases.find((c) => c.id === p.id)
      if (!note) continue
      assert.ok(!page.includes(escape(note.scene)))
      assert.ok(links(page).includes(escape(note.href)))
      assert.ok(page.includes(escape(s.question)))
    }
    assert.ok(page.includes('class="mind-source"'))
    assert.equal(page.match(/<option value=/g).length, 25)
  }
  const alternate = rendered({ profile: 'martian-manhunter' })
  assert.match(alternate, /John Jones/)
  assert.doesNotMatch(alternate, /#place-37\b/)
  assert.match(alternate, /Justice League’s J’onn J’onzz/)
})

test('Stories identify the version and evidence for every character, separate from our reading', () => {
  assert.equal(stories.length, 15)
  assert.equal(new Set(stories.map((s) => s.slug)).size, 15)
  const subjects = new Set()
  for (const s of stories) {
    assert.ok(s.question && s.name && s.take)
    assert.ok(s.cases.length === 1 || s.cases.length === 2)
    if (s.source) source(s.source)
    if (s.section === 'dsm') assert.ok(s.chapter)
    const data = state({ section: s.section, topic: s.slug })
    assert.equal(data.story, s)
    const markup = psychologyPage(data)
    assert.match(markup, /Our take/)
    assert.ok(markup.includes(s.take.replaceAll('&', '&amp;')))
    for (const c of s.cases) {
      subjects.add(c.id)
      source([c.reference, c.href])
      assert.ok(c.version && c.evidence && c.scene)
      assert.ok(links(markup).includes(mindURL(null, { profile: lookup.get(c.id).slug })))
    }
    assert.equal(markup.includes('Read side by side'), s.cases.length === 2)
    assert.equal(markup.includes('Where the label comes from'), s.section === 'dsm')
    assert.equal(markup.includes('class="mind-ranking"'), false)
  }
  assert.deepEqual(subjects, new Set(mindOrder))
  assert.match(rendered({ section: 'personality', topic: 'psychopathy' }), /no standalone DSM-5-TR diagnosis/)
  assert.match(rendered({ section: 'dsm' }), /Self-description/)
  assert.match(rendered({ section: 'dsm' }), /Writer confirmed/)
})

test('Share links preserve all 600 ordered profile comparisons and both matchup conditions', () => {
  const scene = { arena: 'ocean', prep: 'week' }
  for (const profile of slugs)
    for (const compare of slugs) {
      const data = state({ profile, compare })
      const query = new URL(psychologyURL(data, scene), 'https://test.invalid').searchParams
      assert.equal(query.get('view'), 'psychology')
      assert.equal(query.get('arena'), 'ocean')
      assert.equal(query.get('prep'), 'week')
      assert.equal(query.get('profile'), profile)
      assert.equal(query.get('compare'), profile === compare ? null : compare)
      assert.deepEqual(readMinds(query), data)
    }
  const page = rendered({ profile: 'batman', compare: 'iron-man' })
  assert.equal(page.match(/class="mind-person"/g).length, 2)
  assert.equal(page.match(/class="mind-copy"/g).length, 2)
  assert.equal(page.match(/class="line-name"/g).length, 4)
})

test('Twelve editorial lists contain 25 different ranked characters apiece, with reasons and sources', () => {
  assert.deepEqual(
    disciplines.map((d) => d.name),
    skills
  )
  assert.equal(new Set(disciplines.map((d) => d.slug)).size, 12)
  const reasons = new Set()
  for (const d of disciplines) {
    assert.ok(d.question && d.description && d.lead)
    assert.ok(d.sources.length >= 2)
    d.sources.forEach(source)
    assert.equal(d.rows.length, 25)
    assert.equal(new Set(d.rows.map(([id]) => id)).size, 25)
    const rows = rankedMinds(d)
    for (const [i, { rank, c, reason }] of rows.entries()) {
      assert.equal(rank, i + 1)
      assert.ok(lookup.has(c.id))
      assert.deepEqual([c.id, reason], d.rows[i])
      assert.ok(reason.trim().length > 40)
      reasons.add(reason)
      const places = intelligencePlaces(c.id)
      assert.ok(places.includes('by=' + d.slug + '#place-' + c.id + '"'))
      assert.ok(places.includes('<b>#' + rank + '</b> ' + d.name))
    }
    assert.equal(rows.length, 25)
    const [marvel, dc] = ['marvel', 'dc'].map((p) => rankedMinds(d, p))
    assert.ok(marvel.length && dc.length)
    assert.deepEqual(
      [...marvel, ...dc].sort((a, b) => a.rank - b.rank),
      rows
    )
  }
  assert.equal(reasons.size, 300)
})

test('All 36 list views preserve rank numbers, publisher and selected skill when shared', () => {
  for (const { slug } of disciplines)
    for (const publisher of ['all', 'marvel', 'dc']) {
      const data = state({ section: 'intelligence', by: slug, publisher })
      const url = psychologyURL(data)
      const query = new URL(url, 'https://test.invalid').searchParams
      assert.deepEqual(readMinds(query), data)
      const markup = psychologyPage(data)
      assert.equal(markup.match(/id="skill-/g).length, 12)
      const positions = [...markup.matchAll(/id="place-(\d+)" value="(\d+)"/g)].map((m) => [+m[1], +m[2]])
      const expected = rankedMinds(data.skill, publisher)
      assert.deepEqual(
        positions,
        expected.map((row) => [row.c.id, row.rank])
      )
      for (const row of expected) {
        if (publisher !== 'all') assert.equal(row.c.publisher.toLowerCase(), publisher)
      }
      assert.doesNotMatch(markup, /class="vote"|class="prediction"|\bundefined\b/)
    }
})

test('Malformed, unrelated and injected query strings never supply HTML, IDs or destinations', () => {
  for (const value of [
    '__proto__',
    'constructor',
    'invalid',
    '"><img onerror="alert(1)">',
    'data:text/html,<a>',
  ]) {
    const data = state({
      section: value,
      profile: value,
      compare: value,
      publisher: value,
      topic: value,
      by: value,
    })
    assert.deepEqual(data, state({}))
    assert.equal(psychologyURL(data), '/?view=psychology')
    assert.ok(!psychologyPage(data).includes(value))
    assert.equal(state({ section: 'brain', topic: value }).story.slug, 'movement')
    assert.equal(state({ section: 'intelligence', by: value }).skill.slug, 'fluid')
  }
})

test('Search covers aliases, traits, alternate-universe identities and related topics', () => {
  const cards = mindOrder.map((id) => ({ id }))
  const count = {},
    empty = {}
  const root = {
    querySelectorAll: () => cards,
    querySelector: (q) => (q === '.mind-count' ? count : empty),
  }
  const query = (text) => {
    searchMinds(root, text)
    const ids = cards.filter((c) => !c.hidden).map((c) => c.id)
    assert.equal(count.textContent, ids.length + ' of 25')
    assert.equal(empty.hidden, !!ids.length)
    return ids
  }
  assert.deepEqual(query('réed'), [257, 351])
  assert.deepEqual(new Set(query('AUTISM')), new Set([257, 37]))
  assert.deepEqual(query('john jones'), [37])
  assert.deepEqual(query('Dissociation'), [279])
  assert.ok(query('curiosity').includes(257))
  assert.deepEqual(query('absent character'), [])
  assert.deepEqual(query(''), mindOrder)
})

test('The CSV exports the unfiltered 300 placements with publisher, version identity and reason', () => {
  const csv = intelligenceCSV()
  const lines = csv.trimEnd().split('\r\n')
  assert.equal(lines.length, 301)
  assert.equal(lines.shift(), '"Discipline","Rank","Character","Identity","Publisher","Reason"')
  const q = (x) => '"' + x.replaceAll('"', '""') + '"'
  for (const d of disciplines) {
    for (const { rank, c, reason } of rankedMinds(d)) {
      const line = lines.shift()
      assert.equal(line, [q(d.name), rank, q(c.name), q(c.identity), q(c.publisher), q(reason)].join(','))
      for (const field of [d.name, c.name, c.identity, c.publisher, reason])
        assert.doesNotMatch(field, /^[=+@-]/)
    }
  }
})
