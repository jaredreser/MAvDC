import test from 'node:test'
import assert from 'node:assert/strict'
import { axes, roster, lookup } from '../public/characters.js'
import { abilityCriteria, abilityNotes } from '../public/ability-notes.js'
import { abilityTable, rankCSV, syncAbilityView } from '../public/ability-views.js'
import { profile, rankings, filterRoster, filters } from '../public/library.js'
import { metricFrom, metricSlug } from '../public/charts.js'
import { matchup } from '../public/arena.js'

const leaders = {
  Marvel: [40, 58, 62, 62, 206, 60, 12],
  DC: [87, 13, 59, 79, 230, 193, 19],
}
const publishers = Object.keys(leaders)
const places = Array.from({ length: 175 }, (_, i) => i + 1)
const scene = { arena: 'ocean', prep: 'year' }

test('all 2,450 ability places are distinct within a chart and independent of the arena and prep', () => {
  assert.deepEqual(Object.keys(abilityCriteria), axes)
  let count = 0
  for (const p of publishers) {
    const field = roster.filter((c) => c.publisher === p)
    for (const [i, name] of axes.entries()) {
      const key = 'stat-' + i
      const rows = rankings(p, key)
      assert.deepEqual(rankings(p, key, scene), rows)
      assert.deepEqual(field.map((c) => c.abilityRanks[i]).sort((a, b) => a - b), places)
      assert.equal(rows[0].c.id, leaders[p][i], p + ' ' + name)
      assert.equal(metricFrom(metricSlug(key)), key)
      assert.deepEqual(rankings('all', key), [])
      // The order inside a shared grade is its own editorial decision.
      const same = rows.filter(({ c }) => c.stats[i] === 10)
      assert.ok(same.length > 1)
      const names = same.map(({ c }) => c.name)
      assert.notDeepEqual(names, names.toSorted((a, b) => a.localeCompare(b, 'en')))
      assert.notDeepEqual(same.map(({ c }) => c.rank), same.map(({ c }) => c.rank).sort((a, b) => a - b))
      count += rows.length
    }
  }
  assert.equal(count, 2450)
  assert.equal(lookup.get(292).abilityRanks[5], 40)
  assert.ok(lookup.get(292).stats[5] < lookup.get(60).stats[5])
  assert.ok(lookup.get(13).abilityRanks[1] < lookup.get(330).abilityRanks[1])
  assert.ok(lookup.get(19).abilityRanks[6] < lookup.get(13).abilityRanks[6])
})

test('each chart documents its criteria, first-place decision and all five leading portrayals', () => {
  const context = { dataset: {} }
  const toggle = {}
  const root = { querySelector: (s) => s === '.rank-context' ? context : toggle }
  for (const p of publishers) {
    assert.deepEqual(Object.keys(abilityNotes[p]), axes)
    for (const [i, name] of axes.entries()) {
      const order = 'stat-' + i
      const rows = rankings(p, order)
      const { call, evidence } = abilityNotes[p][name]
      assert.ok(abilityCriteria[name].length > 60 && call.length > 70)
      for (const row of rows.slice(0, 5)) assert.ok(evidence.some((n) => n.id === row.c.id))
      for (const { id, label, url, note } of evidence) {
        assert.equal(lookup.get(id).publisher, p)
        const source = new URL(url)
        assert.equal(source.protocol, 'https:')
        assert.equal(source.username + source.password, '')
        assert.ok(label.length > 4 && note.length > 28)
      }
      syncAbilityView(root, { publisher: p, order, table: true }, rows)
      assert.equal(toggle.textContent, 'Single ranking')
      assert.ok(context.innerHTML.includes(rows[0].c.name + ' ranks #1'))
      assert.equal(context.innerHTML.match(/rel="noopener noreferrer"/g).length, evidence.length)
      assert.ok(evidence.every(({ id }) => {
        const c = lookup.get(id)
        return context.innerHTML.includes('#' + c.abilityRanks[i] + ' ' + c.name)
      }))
    }
    syncAbilityView(root, { publisher: p, order: 'total', table: false }, rankings(p, 'total'))
    assert.equal(context.innerHTML, '')
    assert.equal(toggle.textContent, 'All 7 ranks')
  }
})

test('all seven profile links preserve publisher, scene and exact row even for shared identities', () => {
  for (const c of roster) {
    const links = [...profile(c, scene).matchAll(/class="ability-rank"[^>]+href="([^"]+)"[^>]*>#(\d+)<\/a>/g)]
    assert.equal(links.length, axes.length, c.name)
    for (const [i, [, href, place]] of links.entries()) {
      const url = new URL(href, 'https://example.org')
      assert.equal(url.hash, '#rank-' + c.id)
      assert.equal(url.searchParams.get('view'), 'rankings')
      assert.equal(url.searchParams.get('publisher'), c.publisher.toLowerCase())
      assert.equal(url.searchParams.get('by'), metricSlug('stat-' + i))
      assert.equal(url.searchParams.get('arena'), 'ocean')
      assert.equal(url.searchParams.get('prep'), 'year')
      assert.equal(+place, c.abilityRanks[i])
    }
  }
})

test('the seven columns and CSV use the same original places for every sort and filtered view', () => {
  for (const publisher of publishers) {
    const villains = new Set(filterRoster({ ...filters(publisher), role: 'Villain' }))
    for (const [i, axis] of axes.entries()) {
      const order = 'stat-' + i
      const full = rankings(publisher, order)
      const csv = rankCSV(full).trimEnd().split('\r\n')
      assert.equal(csv.length, 176)
      assert.ok(csv[0].endsWith(axes.map((s) => '"' + s + '"').join(',')))
      for (const [k, { c }] of full.entries()) {
        assert.ok(csv[k + 1].startsWith('"' + c.name + '",'))
        assert.ok(csv[k + 1].endsWith(',"' + publisher + '",' + c.abilityRanks.join(',')))
      }
      const visible = full.filter(({ c }) => villains.has(c))
      const table = abilityTable(publisher, order, visible)
      assert.equal(table.match(/data-action="rank-axis"/g).length, axes.length)
      assert.equal(table.match(/aria-sort="ascending"/g).length, 1)
      assert.ok(table.includes('ordered by ' + axis))
      const rows = [...table.matchAll(/<tr id="rank-(\d+)">([\s\S]*?)<\/tr>/g)]
      assert.equal(rows.length, villains.size)
      for (const [k, [, id, html]] of rows.entries()) {
        const { c, rank } = visible[k]
        assert.equal(+id, c.id)
        assert.equal(rank, c.abilityRanks[i])
        const cells = [...html.matchAll(/<td(.*?)>(?:<strong>)?(\d+)/g)]
        assert.equal(cells[i][1], ' class="sorted"')
        assert.deepEqual(cells.map((m) => +m[2]), c.abilityRanks)
      }
    }
  }
})

test('comparison rows show grades and places for each publisher before voting', () => {
  const a = lookup.get(1), b = lookup.get(40)
  const html = matchup({ a, b, scene })
  const places = [...html.matchAll(/<span class="sr-only">(Marvel|DC) rank <\/span>#(\d+)/g)]
  assert.equal(places.length, 14)
  for (const [i, [, publisher, rank]] of places.entries()) {
    const c = i % 2 ? b : a
    assert.equal(publisher, c.publisher)
    assert.equal(+rank, c.abilityRanks[Math.floor(i / 2)])
  }
})
