import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { lookup, roster } from '../public/characters.js'
import { profile } from '../public/library.js'
import { indexedIds, mindOrder, mindURL } from '../public/mind-links.js'
import { readings } from '../public/mind-references.js'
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

test('Psychology opens DSM & traits and keeps all 25 profiles available from the directory and roster', async () => {
  const html = await readFile('public/index.html', 'utf8')
  assert.ok(html.includes('data-page="psychology" href="/?view=psychology&amp;section=dsm"'))
  assert.ok(html.includes('href="/psychology.css"'))
  assert.equal(mindOrder.length, 25)
  assert.equal(new Set(mindOrder).size, 25)
  assert.equal(profiles.length, 25)
  assert.deepEqual(new Set(profiles.map((p) => p.id)), new Set(mindOrder))
  assert.deepEqual(state({}), state({ section: 'dsm' }))
  const traits = rendered({})
  assert.match(traits, /aria-current="page">DSM &amp; traits/)
  assert.match(traits, /class="trait-group"/)
  assert.match(traits, /aria-current="page">By trait/)
  assert.ok(links(traits).includes('/?view=psychology&section=profiles'))
  assert.equal(psychologyURL(state({ section: 'profiles' })), '/?view=psychology&section=profiles')
  const page = rendered({ section: 'profiles' })
  assert.match(page, /Minds of the <em>Multiverse/)
  assert.equal(page.match(/class="mind-card"/g).length, 25)
  for (const c of roster) {
    const hasProfile = mindOrder.includes(c.id)
    assert.equal(profile(c).includes('class="mind-file-link"'), hasProfile || indexedIds.has(c.id))
    if (indexedIds.has(c.id) && !hasProfile)
      assert.ok(links(profile(c)).includes(mindURL(undefined, { section: 'dsm', character: c.slug })))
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
    assert.ok(readings[p.id]?.length)
    for (const note of readings[p.id]) {
      source([note.label, note.href])
      assert.ok(note.version && note.evidence && note.topic)
      assert.ok(links(page).includes(escape(note.href)))
    }
    if (p.further) assert.ok(links(page).includes(escape(p.further[1])))
    assert.equal(page.includes('section=dsm&character='), indexedIds.has(p.id))
    assert.ok(page.includes('class="mind-source"'))
    assert.equal(page.match(/<option value=/g).length, 25)
  }
  const alternate = rendered({ profile: 'martian-manhunter' })
  assert.match(alternate, /John Jones/)
  assert.doesNotMatch(alternate, /#place-37\b/)
  assert.match(alternate, /Justice League’s J’onn J’onzz/)
})

test('Readers can identify the people and motives in the profiles and strategy ranking', () => {
  const knight = state({ profile: 'moon-knight' }).profile
  assert.match(knight.lead, /Marc Spector.*dissociative identity disorder/)
  assert.match(knight.lead, /Steven Grant and Jake Lockley.*identities/)
  assert.match(knight.paragraphs.join(' '), /businessman.*cab driver/)
  const clark = state({ profile: 'superman' }).profile
  assert.match(clark.lead, /Regan/)
  assert.match(clark.paragraphs.join(' '), /delayed the doctor.*passenger.*train/)
  const strategy = rankedMinds(disciplines.find((d) => d.slug === 'strategy'))
  assert.equal(strategy[0].c.slug, 'ozymandias')
  assert.match(strategy[0].reason, /nuclear war.*alien attack.*Soviet Union/)
  assert.doesNotMatch(strategy[0].reason, /journal|movie production/)
})

test('Psychology keeps the profile and intelligence tabs and replaces the stories with lists', () => {
  for (const options of [
    {},
    { section: 'profiles' },
    { section: 'intelligence' },
    { section: 'dsm' },
    { section: 'personality' },
    { section: 'brain' },
  ]) {
    const page = rendered(options)
    assert.doesNotMatch(
      page,
      /DSM stories|Our take|Next story|mind-story-actions|mind-feature|mind-case|Brain &amp; senses|>Personality|section=brain|section=personality/
    )
    assert.match(page, /DSM &amp; traits/)
  }
  assert.equal(state({ section: 'personality', topic: 'psychopathy' }).conditions.topic, 'psychopathy')
  assert.deepEqual(state({ section: 'brain', topic: 'movement' }), state({}))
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
    assert.equal(psychologyURL(data), '/?view=psychology&section=dsm')
    assert.ok(!psychologyPage(data).includes(value))
    assert.equal(state({ section: 'brain', topic: value }).section, 'dsm')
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
  assert.deepEqual(query('Steven Grant'), [279])
  assert.deepEqual(query('Jake Lockley'), [279])
  assert.deepEqual(query('Mr. Knight'), [279])
  assert.deepEqual(query('dissociative identity disorder'), [279])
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
