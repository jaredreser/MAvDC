import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lookup } from '../public/characters.js'
import { indexedIds } from '../public/mind-links.js'
import { entries, guests, topics } from '../public/mind-conditions.js'
import { conditionRows } from '../public/condition-view.js'
import {
  conditionsCSV,
  psychologyPage,
  psychologyURL,
  readMinds,
  searchConditions,
} from '../public/psychology.js'

const state = (options) => readMinds(new URLSearchParams({ section: 'dsm', ...options }))
const render = (options) => psychologyPage(state(options))
const ids = (options) => conditionRows(options).map((p) => p.c.id)
const catalog = new Map([...lookup, ...guests.map((c) => [c.id, c])])
const entryId = (id) => (/^\d+$/.test(id) ? Number(id) : id)
const pageIds = (html) => [...html.matchAll(/data-character-id="([a-z0-9-]+)"/g)].map((m) => entryId(m[1]))
const bySlug = new Map(topics.map((t) => [t.slug, t]))
const bases = ['named', 'creator', 'reading']
function checkSources(refs) {
  assert.ok(refs.length)
  assert.equal(new Set(refs.map(([, href]) => href)).size, refs.length)
  for (const [title, href] of refs) {
    assert.ok(title.trim())
    assert.equal(new URL(href).protocol, 'https:')
    assert.doesNotMatch(href, /[\s<>"]|example\.(org|com)|localhost/)
  }
}

test('The index covers 76 different characters, 109 sourced entries and 17 nonempty lists', () => {
  assert.equal(bySlug.size, 17)
  assert.equal(bySlug.size, topics.length)
  assert.equal(entries.length, 109)
  assert.deepEqual(
    bases.map((b) => entries.filter((r) => r.basis === b).length),
    [48, 12, 49]
  )
  assert.equal(indexedIds.size, 69)
  assert.deepEqual(indexedIds, new Set(entries.filter((r) => lookup.has(r.id)).map((r) => r.id)))
  assert.deepEqual(new Set(ids({})), new Set([...indexedIds, ...guests.map((c) => c.id)]))
  assert.equal(new Set(entries.map((r) => r.id + '/' + r.topic)).size, entries.length)
  assert.equal(topics.filter((t) => t.chapter === 'traits').length, 3)
  for (const t of topics) {
    assert.match(t.slug, /^[a-z-]+$/)
    assert.ok(t.definition && t.chapter && t.name)
    checkSources(t.refs)
    assert.ok(entries.some((e) => e.topic === t.slug))
  }
  for (const r of entries) {
    assert.ok(catalog.has(r.id))
    assert.ok(r.signal?.trim() && r.note?.trim() && r.version?.trim())
    assert.ok(bases.includes(r.basis))
    assert.ok(bySlug.has(r.topic))
    if (bySlug.get(r.topic).chapter === 'traits') assert.equal(r.basis, 'reading')
    assert.equal('score' in r || 'rank' in r, false)
    checkSources(r.refs)
  }
  assert.equal(ids({ publisher: 'marvel' }).length, 41)
  assert.equal(ids({ publisher: 'dc' }).length, 35)
  assert.equal(ids({ topic: 'multiple' }).length, 25)
  assert.deepEqual(pageIds(render({ layout: 'characters' })), ids({}))
  assert.equal(new Set(ids({})).size, 76)
})

test('By trait is the default, with every matching name under the right heading', () => {
  const html = render({})
  assert.equal(psychologyURL(state({})), '/?view=psychology&section=dsm')
  assert.match(html, /aria-current="page">By trait<\/a>/)
  assert.match(html, /17 lists · 76 characters/)
  assert.doesNotMatch(html, /Our reading|Our clearest picks|class="condition-kind\b|class="condition-row"/)
  const groups = [
    ...html.matchAll(/<section class="trait-group" aria-labelledby="trait-([a-z-]+)">([\s\S]*?)<\/section>/g),
  ]
  assert.deepEqual(
    groups.map((m) => m[1]),
    topics.map((t) => t.slug)
  )
  assert.equal(groups[0][1], 'psychopathy')
  assert.equal(pageIds(groups[0][2]).length, 11)
  assert.equal(pageIds(html).length, entries.length)
  assert.equal(pageIds(html).filter((id) => id === 42).length, 4)
  for (const [, slug, group] of groups) {
    const names = conditionRows({ topic: slug })
    assert.ok(group.includes(`<h3 id="trait-${slug}">${escape(bySlug.get(slug).name)}</h3>`))
    assert.ok(group.includes(`<span class="trait-total">${names.length}</span>`))
    assert.ok(linksTo(group, 'topic=' + slug + '#condition-results'))
    assert.deepEqual(
      pageIds(group),
      names.map((p) => p.c.id)
    )
    assert.doesNotMatch(group, /\bhidden\b(?!")|<details\b/)
    for (const p of names) {
      assert.ok(linksTo(group, 'character=' + p.c.slug + '#condition-results'))
      assert.ok(group.includes(`<strong>${escape(p.name)}</strong>`))
    }
  }
})

test('The alphabetical view is optional, shareable and consistent with the grouped view', () => {
  const url = '/?view=psychology&section=dsm&layout=characters'
  const options = { layout: 'characters' }
  assert.ok(linksTo(render({}), url))
  assert.equal(psychologyURL(state(options)), url)
  const html = render(options)
  assert.match(html, /aria-current="page">By character<\/a>/)
  assert.ok(html.includes('href="/?view=psychology&section=dsm"'))
  assert.equal((html.match(/class="condition-tag"/g) || []).length, entries.length)
  assert.equal(pageIds(html).length, indexedIds.size + guests.length)
  assert.doesNotMatch(html, /class="trait-group"/)
  assert.deepEqual(state({ ...options, topic: 'psychopathy' }), state({ topic: 'psychopathy' }))
  assert.deepEqual(state({ ...options, character: 'green-goblin' }), state({ character: 'green-goblin' }))
})

test('The character view shows the right portrayals, explanations, sources and no other identity', () => {
  for (const id of ids({})) {
    const c = catalog.get(id)
    const data = state({ character: c.slug })
    const html = psychologyPage(data)
    const rows = entries.filter((r) => r.id === id)
    assert.equal(data.conditions.person.c, c)
    assert.equal((html.match(/class="condition-reason"/g) || []).length, rows.length)
    assert.ok(linksTo(html, 'character=' + c.slug) || psychologyURL(data).endsWith('character=' + c.slug))
    for (const r of rows) {
      assert.match(html, new RegExp('class="condition-kind ' + r.basis + '"'))
      assert.ok(linksTo(html, 'topic=' + r.topic))
      assert.ok(html.includes(escape(r.note)))
      for (const [, src] of r.refs) assert.ok(html.includes(escape(src)))
    }
    assert.doesNotMatch(html, /\bundefined\b|class="mind-number"|class="mind-ranking"/)
  }
  const norman = render({ character: 'green-goblin' })
  assert.match(norman, /Thunderbolts #113, #128/)
  assert.match(norman, /Norman Osborn/)
  assert.match(norman, /remorse/)
  assert.deepEqual(
    entries
      .filter((r) => r.id === 42)
      .map((r) => r.topic)
      .sort(),
    ['antisocial', 'bipolar', 'narcissism', 'psychopathy']
  )
  assert.match(render({ character: 'martian-manhunter' }), /John Jones/)
  assert.doesNotMatch(render({ character: 'martian-manhunter' }), /J’onn J’onzz/)
  assert.match(render({ character: 'flash' }), /Absolute Flash/)
  assert.match(render({ character: 'firestorm' }), /Ronnie Raymond/)
})

test('Text-only entries have searchable names and direct links, without a borrowed portrait or a fight profile', () => {
  assert.equal(guests.length, 7)
  assert.equal(new Set([...lookup.values(), ...guests].map((c) => c.slug)).size, lookup.size + guests.length)
  const grouped = render({})
  for (const c of guests) {
    assert.match(c.id, /^[a-z][a-z-]*$/)
    assert.equal(c.slug, c.id)
    assert.ok(!indexedIds.has(c.id) && !lookup.has(c.id))
    const data = state({ character: c.slug })
    const url = psychologyURL(data)
    assert.ok(linksTo(grouped, url + '#condition-results'))
    assert.deepEqual(readMinds(new URL(url, 'https://test.invalid').searchParams), data)
    const page = psychologyPage(data)
    assert.ok(page.includes('<h3>' + escape(c.name) + '</h3>'))
    assert.doesNotMatch(page, /<img\b|data-action="profile"|data-id="undefined"/)
    const tile = grouped.split('data-character-id="' + c.id + '"')[1].split('</li>')[0]
    assert.doesNotMatch(tile, /<img\b|<svg\b|portrait|placeholder/)
  }
  assert.match(render({ character: 'deadpool' }), /data-action="profile" data-id="254"/)
})

test('ADHD and schizophrenia distinguish dialogue, authors, interpretation and historical terminology', () => {
  assert.deepEqual(ids({ topic: 'adhd' }), ['blue-devil', 254, 45, 394, 'jitter', 160])
  assert.deepEqual(ids({ topic: 'adhd', basis: 'creator' }), [45, 'jitter'])
  assert.deepEqual(ids({ topic: 'adhd', basis: 'reading' }), [394])
  assert.deepEqual(ids({ topic: 'schizophrenia' }), [
    'gabrielle-haller',
    'hugo-strange',
    'madame-rouge',
    'murmur',
    66,
    'starman',
  ])
  assert.match(render({ character: 'deadpool' }), /Kidpool &amp; Spider-Boy #1/)
  assert.match(render({ character: 'starman' }), /Thom Kallor/)
  assert.match(render({ character: 'madame-rouge' }), /misconception/)
  assert.match(render({ character: 'jitter' }), /Gail Simone/)
  assert.ok(!ids({ topic: 'schizophrenia' }).includes(279))
  assert.ok(ids({ topic: 'dissociation' }).includes(279))
  for (const { slug: topic } of topics) {
    const page = render({ topic })
    assert.doesNotMatch(page, /Our reading/i)
    assert.doesNotMatch(page.replace(/<details(?:\s[^>]*)?>[\s\S]*?<\/details>/g, ''), /class="condition-kind /)
  }
})

function escape(str) {
  return str.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}
function linksTo(html, part) {
  return [...html.matchAll(/href="([^"]+)"/g)].some((m) => m[1].includes(part))
}

test('Combining two lists gives a symmetric intersection of unique names with two sources of evidence', () => {
  for (const { slug: topic } of topics)
    for (const { slug: also } of topics) {
      if (topic === also) continue
      const secondary = new Set(ids({ topic: also }))
      const common = ids({ topic }).filter((id) => secondary.has(id))
      assert.deepEqual(ids({ topic, also }), common)
      const html = render({ topic, also })
      assert.deepEqual(pageIds(html), common)
      assert.equal((html.match(/class="condition-reason"/g) || []).length, common.length * 2)
      assert.equal(html.includes('Reset filters'), !common.length)
    }
  assert.deepEqual(ids({ topic: 'psychopathy', also: 'narcissism' }), [42])
  assert.deepEqual(ids({ topic: 'agoraphobia', also: 'anxiety' }).sort(), [228, 66])
  assert.ok(!ids({ topic: 'psychopathy', basis: 'named' }).length)
  assert.match(render({ topic: 'psychopathy' }), /no separate diagnosis of psychopathy/)
  const picks = bySlug.get('psychopathy').picks
  assert.deepEqual(
    picks.map((id) => lookup.get(id).name),
    ['Carnage', 'Joker', 'Bullseye', 'Sabretooth']
  )
  assert.ok(picks.every((id) => ids({ topic: 'psychopathy' }).includes(id)))
  assert.match(render({ topic: 'psychopathy' }), /Our clearest picks/)
  assert.doesNotMatch(render({ topic: 'psychopathy', basis: 'named' }), /Our clearest picks/)
  assert.doesNotMatch(render({ topic: 'psychopathy', also: 'narcissism' }), /Our clearest picks/)
  assert.match(render({ topic: 'dissociation' }), /never confirmed DID/)
})

test('Publisher and evidence filters count distinct characters after filtering and preserve share URLs', () => {
  const scene = { arena: 'city', prep: 'week' }
  for (const topic of ['', 'multiple', ...bySlug.keys()]) {
    for (const basis of ['all', ...bases]) {
      for (const publisher of ['all', 'marvel', 'dc']) {
        const options = { topic, basis, publisher }
        const data = state(options)
        const url = new URL(psychologyURL(data, scene), 'https://test.invalid')
        assert.equal(url.searchParams.get('prep'), 'week')
        assert.equal(url.searchParams.get('arena'), 'city')
        assert.deepEqual(readMinds(url.searchParams), data)
        const html = psychologyPage(data)
        const expected = entries.filter(
          (e) =>
            (publisher === 'all' || catalog.get(e.id).publisher.toLowerCase() === publisher) &&
            (basis === 'all' || e.basis === basis) &&
            (!topic || topic === 'multiple' || e.topic === topic)
        )
        const byPerson = Map.groupBy(expected, (e) => e.id)
        const unique = new Set(
          [...byPerson].filter(([, r]) => topic !== 'multiple' || r.length > 1).map(([id]) => id)
        )
        const displayed = pageIds(html)
        assert.deepEqual(new Set(displayed), unique)
        if (topic) {
          assert.deepEqual(displayed, ids(options))
        } else {
          const pairs = [...html.matchAll(/data-character-id="([a-z0-9-]+)" data-lists="([a-z-]+)"/g)].map(
            ([, id, slug]) => id + '/' + slug
          )
          assert.deepEqual(pairs.sort(), expected.map((r) => r.id + '/' + r.topic).sort())
          assert.equal(
            (html.match(/class="trait-group"/g) || []).length,
            new Set(expected.map((r) => r.topic)).size
          )
          const alpha = state({ ...options, layout: 'characters' })
          assert.deepEqual(pageIds(psychologyPage(alpha)), ids(options))
          assert.deepEqual(
            readMinds(new URL(psychologyURL(alpha, scene), 'https://test.invalid').searchParams),
            alpha
          )
        }
        assert.equal((html.match(/id="condition-results"/g) || []).length, 1)
        assert.doesNotMatch(html, /\bundefined\b|\bNaN\b|class="prediction"/)
      }
    }
  }
  for (const options of [
    { topic: 'psychopathy', also: 'narcissism', publisher: 'marvel', basis: 'reading' },
    { character: 'green-goblin' },
  ]) {
    const data = state(options)
    assert.deepEqual(readMinds(new URL(psychologyURL(data, scene), 'https://test.invalid').searchParams), data)
  }
})

test('Search works by name, alias, alternate identity and punctuation without changing the underlying list', () => {
  const lines = conditionRows().map(({ c, rows }) => ({
    dataset: { characterId: String(c.id), lists: rows.map((r) => r.topic).join(' ') },
  }))
  const count = {},
    empty = {}
  const root = {
    querySelectorAll: (s) => (s === '[data-character-id]' ? lines : []),
    querySelector: (s) => (s === '.condition-empty' ? empty : count),
  }
  function query(value) {
    searchConditions(root, value)
    const matches = lines.filter((e) => !e.hidden).map((el) => entryId(el.dataset.characterId))
    assert.equal(!!matches.length, empty.hidden)
    assert.equal(parseInt(count.textContent), matches.length)
    return matches
  }
  assert.deepEqual(query('nörman osborn'), [42])
  assert.deepEqual(query('Green Goblin'), [42])
  assert.deepEqual(query('Bob Reynolds'), [66])
  assert.deepEqual(query('Steven Grant'), [279])
  assert.deepEqual(query('Jake Lockley'), [279])
  assert.deepEqual(query('Star Boy'), ['starman'])
  assert.deepEqual(query('Sofia Yong'), ['jitter'])
  assert.deepEqual(query('Danny Cassidy'), ['blue-devil'])
  assert.deepEqual(query('ADHD'), ids({ topic: 'adhd' }))
  assert.deepEqual(query('schizophrenia'), ids({ topic: 'schizophrenia' }))
  assert.deepEqual(query('John Jones'), [37])
  assert.deepEqual(query('Dare-devil'), [20])
  assert.deepEqual(query('ASD'), ids({ topic: 'autism' }))
  assert.deepEqual(query('psychopathy'), ids({ topic: 'psychopathy' }))
  assert.deepEqual(query('post traumatic stress'), ids({ topic: 'ptsd' }))
  assert.deepEqual(query('no match here'), [])
  assert.equal(query('').length, 76)
})

test('Group search hides empty lists and counts the same character only once across lists', () => {
  const lines = entries.map(({ id, topic }) => ({ dataset: { characterId: String(id), lists: topic } }))
  const groups = topics.map(({ slug }) => {
    const count = {}
    return {
      slug,
      count,
      querySelector: () => count,
      querySelectorAll: () => lines.filter((line) => line.dataset.lists === slug && !line.hidden),
    }
  })
  const status = {},
    empty = {}
  function query(value, summary) {
    searchConditions(
      {
        querySelectorAll: (s) => (s === '.trait-group' ? groups : lines),
        querySelector: (s) => (s === '.condition-status' ? status : empty),
      },
      value
    )
    assert.equal(status.textContent, summary)
    const visible = groups.filter((g) => !g.hidden)
    assert.equal(empty.hidden, visible.length > 0)
    return Object.fromEntries(visible.map((g) => [g.slug, Number(g.count.textContent)]))
  }
  assert.deepEqual(query('Norman Osborn', '4 lists · 1 of 76 characters'), {
    psychopathy: 1,
    narcissism: 1,
    antisocial: 1,
    bipolar: 1,
  })
  assert.deepEqual(query('psychopathy', '1 list · 11 of 76 characters'), { psychopathy: 11 })
  assert.deepEqual(query('ASD', '1 list · 5 of 76 characters'), { autism: 5 })
  assert.deepEqual(query('ADHD', '1 list · 6 of 76 characters'), { adhd: 6 })
  assert.deepEqual(query('schizophrenia', '1 list · 6 of 76 characters'), { schizophrenia: 6 })
  assert.deepEqual(query('Star Boy', '1 list · 1 of 76 characters'), { schizophrenia: 1 })
  assert.deepEqual(query('no match here', '0 lists · 0 of 76 characters'), {})
  assert.equal(Object.keys(query('', '17 lists · 76 characters')).length, topics.length)
  assert.equal(lines.filter((line) => !line.hidden).length, entries.length)
})

test('Only recognized routes can affect catalog links and selected filters', () => {
  for (const value of [
    '__proto__',
    'constructor',
    '"><img src=x onerror=alert(1)>',
    'javascript:alert(1)',
    'toString',
  ]) {
    const opts = { layout: value, character: value, topic: value, also: value, basis: value, publisher: value }
    assert.deepEqual(state(opts), state({}))
    assert.equal(psychologyURL(state(opts)), '/?view=psychology&section=dsm')
    assert.equal(render(opts), render({}))
  }
  assert.equal(state({ topic: 'anxiety', also: 'anxiety' }).conditions.also, '')
  assert.equal(state({ topic: 'multiple', also: 'ptsd' }).conditions.also, '')
  assert.equal(state({ also: 'autism' }).conditions.also, '')
})

test('CSV has one row per distinct character and list, with the source and attribution intact', () => {
  const lines = conditionsCSV().trim().split('\r\n')
  assert.equal(lines.length, entries.length + 1)
  assert.ok(lines.shift().includes('"Basis"'))
  for (const p of conditionRows())
    for (const row of p.rows) {
      const line = lines.shift()
      assert.ok(line.startsWith('"' + p.name + '","' + p.identity + '","' + p.c.publisher + '",'))
      assert.ok(line.includes(row.note.replaceAll('"', '""')))
      for (const [, src] of row.refs) assert.ok(line.includes(src))
      assert.doesNotMatch(line, /(?:^|,)"[=+@-]/)
    }
})

test('Menu bars always show the publisher split for the filtered list, including empty lists', () => {
  for (const publisher of ['all', 'marvel', 'dc'])
    for (const basis of ['all', ...bases]) {
      const page = render({ publisher, basis })
      const labels = [...page.matchAll(/title="(\d+) Marvel · (\d+) DC" aria-label="([^"]+), (\d+) total/g)]
      assert.equal(labels.length, topics.length)
      for (const [i, [, m, d, name, total]] of labels.entries()) {
        const { name: expected, slug: topic } = topics[i]
        const subset = conditionRows({ publisher, basis, topic })
        assert.equal(name, escape(expected))
        assert.equal(+total, subset.length)
        assert.equal(+m, subset.filter((p) => p.c.publisher === 'Marvel').length)
        assert.equal(+d, subset.filter((p) => p.c.publisher === 'DC').length)
      }
    }
})
