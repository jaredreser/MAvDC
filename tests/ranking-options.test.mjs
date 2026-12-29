import test from 'node:test'
import assert from 'node:assert/strict'
import { axes, roster } from '../public/characters.js'
import { abilityTable, rankCSV, syncAbilityView } from '../public/ability-views.js'
import { baseScene, metrics, metricSlug, metricFrom, canPair } from '../public/charts.js'
import { profile, rankings, filters, library } from '../public/library.js'
import { popularityNotes, popularityRank } from '../public/popularity.js'
import { featured, openingMatch, result } from '../public/arena.js'
import { teams } from '../public/teams.js'
import { forecast } from '../worker/predict.js'
import { teamForecast } from '../worker/team-predict.js'

const publishers = ['Marvel', 'DC']
const places = Array.from({ length: 175 }, (_, index) => index + 1)
const scene = { arena: 'ocean', prep: 'year' }

test('the home ranking strip links to two publisher charts between the solo and team picks', () => {
  const html = featured(scene)
  const strip = html.match(/<section class="rank-promo"[^>]*>[\s\S]*?<\/section>/)[0]
  assert.ok(html.indexOf('More matchups') < html.indexOf(strip))
  assert.ok(html.indexOf(strip) < html.indexOf('Team battles'))
  assert.ok(!featured(scene, true).includes('rank-promo'))
  const links = [...strip.matchAll(/href="([^"]+)"/g)]
  assert.equal(links.length, 2)
  for (const [i, [, href]] of links.entries()) {
    const url = new URL(href.replaceAll('&amp;', '&'), 'https://example.org')
    assert.deepEqual(Object.fromEntries(url.searchParams), {
      view: 'rankings', publisher: publishers[i].toLowerCase(), by: 'popularity', ...scene,
    })
  }
})

test('each chart has a direct button and each ability can be the second selection', () => {
  const html = library(true, filters('Marvel'))
  assert.doesNotMatch(html, /<select[^>]*name="order"/)
  const options = (action) =>
    [...html.matchAll(/<button [^>]+>/g)].map(([tag]) => tag)
      .filter((tag) => tag.includes('data-action="' + action + '"'))
      .map((tag) => tag.match(/value="([^"]+)"/)?.[1])
  assert.deepEqual(options('rank-by'), Object.keys(metrics))
  assert.deepEqual(options('rank-plus'), axes.map((_, i) => 'stat-' + i))
  assert.equal(options('rank-combine').length, 1)
  for (const key of ['popularity', 'alphabetical']) {
    assert.equal(metricFrom(metricSlug(key)), key)
    assert.deepEqual(rankings('all', key), [])
  }
})

test('each publisher has 175 distinct popularity places, source notes and direct profile links', () => {
  const leaders = { Marvel: ['Spider-Man', 'Wolverine', 'Captain America'], DC: ['Batman', 'Superman', 'Wonder Woman'] }
  for (const publisher of publishers) {
    const rows = rankings(publisher, 'popularity')
    assert.deepEqual(rows, rankings(publisher, 'popularity', scene))
    assert.deepEqual(rows.slice(0, 3).map(({ c }) => c.name), leaders[publisher])
    assert.deepEqual(rows.map(({ rank }) => rank), places)
    assert.deepEqual(new Set(rows.map(({ c }) => c)), new Set(roster.filter((c) => c.publisher === publisher)))
    for (const { c, rank } of rows) {
      assert.equal(popularityRank(c), rank)
      const [, href] = profile(c, scene).match(/class="popularity-rank"[^>]*href="([^"]+)"/)
      const url = new URL(href, 'https://example.org')
      assert.equal(url.hash, '#rank-' + c.id)
      assert.deepEqual(Object.fromEntries(url.searchParams), {
        view: 'rankings', publisher: publisher.toLowerCase(), by: 'popularity', ...scene,
      })
    }
    const context = { dataset: {} }
    const root = { querySelector: (key) => key === '.rank-context' ? context : {} }
    syncAbilityView(root, { publisher, order: 'popularity' }, rows)
    assert.ok(context.innerHTML.includes(rows[0].c.name + ' ranks #1'))
    const { sources } = popularityNotes[publisher]
    assert.ok(sources.length >= 5)
    assert.equal(new Set(sources.map(({ url }) => url)).size, sources.length)
    assert.equal(context.innerHTML.match(/rel="noopener noreferrer"/g).length, sources.length)
    for (const { url, label, note } of sources) {
      assert.equal(new URL(url).protocol, 'https:')
      assert.ok(label && note)
    }
    const csv = rankCSV(rows, 'popularity').trimEnd().split('\r\n')
    assert.ok(csv[0].includes('"Popularity rank"'))
    assert.equal(csv.length, 176)
    assert.ok(csv[1].includes('"' + publisher + '",1,'))
  }
})

test('A–Z sorts the display names within each publisher without changing profiles', () => {
  const before = roster.map((c) => c.id)
  for (const p of publishers) {
    const rows = rankings(p, 'alphabetical')
    assert.deepEqual(rows.map(({ rank }) => rank), places)
    const names = roster.filter((c) => c.publisher === p).map((c) => c.name)
    const key = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
    assert.deepEqual(rows.map(({ c }) => c.name), names.sort((a, b) => key(a).localeCompare(key(b), 'en')))
  }
  assert.deepEqual(roster.map((c) => c.id), before)
})

test('all 42 paired lists use rank sums, then balance, then editorial order, independent of selection order', () => {
  let combinations = 0, balances = 0, mirrors = 0
  for (const publisher of publishers) {
    for (let i = 0; i < axes.length; i++) {
      for (let j = i + 1; j < axes.length; j++) {
        const a = 'stat-' + i, b = 'stat-' + j
        const rows = rankings(publisher, a, baseScene, b)
        assert.ok(canPair(a, b))
        assert.deepEqual(rows.map(({ rank }) => rank), places)
        assert.deepEqual(rows.map(({ c }) => c.id), rankings(publisher, b, scene, a).map(({ c }) => c.id))
        assert.equal(new Set(rows.map(({ c }) => c.id)).size, places.length)
        for (const [k, { c, first, second, sum }] of rows.entries()) {
          assert.equal(c.publisher, publisher)
          assert.equal(first, c.abilityRanks[i])
          assert.equal(second, c.abilityRanks[j])
          assert.equal(sum, first + second)
          if (!k) continue
          const prev = rows[k - 1]
          assert.ok(prev.sum <= sum)
          if (prev.sum === sum) {
            const gap = Math.abs(first - second), before = Math.abs(prev.first - prev.second)
            if (gap === before) {
              mirrors++
              assert.ok(prev.c.rank < c.rank)
            } else {
              balances++
              assert.ok(before < gap)
            }
          }
        }
        combinations++
      }
    }
  }
  assert.equal(combinations, 42)
  assert.ok(balances && mirrors)
  for (const plus of ['stat-0', 'stat-7', 'wins', 'alphabetical', 'popularity', '__proto__', '']) {
    assert.equal(canPair('stat-0', plus), false)
    assert.deepEqual(rankings('DC', 'stat-0', scene, plus), rankings('DC', 'stat-0'))
  }
  assert.deepEqual(rankings('all', 'stat-5', scene, 'stat-6'), [])
})

test('Intelligence + Agility shows both columns, combined places and sums in the table and export', () => {
  for (const publisher of publishers) {
    const rows = rankings(publisher, 'stat-5', scene, 'stat-6')
    const top = rows[0]
    assert.deepEqual([top.c.name, top.first, top.second, top.sum],
      publisher === 'Marvel' ? ['Black Panther', 21, 14, 35] : ['Reverse-Flash', 17, 13, 30])
    const html = abilityTable(publisher, 'stat-5', rows.slice(0, 3), 'stat-6')
    assert.equal(html.match(/class="sorted"/g).length, 6)
    assert.ok(html.includes('Intelligence + Agility'))
    assert.doesNotMatch(html, /aria-sort="ascending"/)
    assert.ok(html.includes('#1 · Sum ' + top.sum))
    const csv = rankCSV(rows, 'stat-5', 'stat-6').trimEnd().split('\r\n')
    assert.equal(csv.length, 176)
    assert.ok(csv[0].includes('"Combined rank","Intelligence + Agility sum"'))
    assert.ok(csv[1].includes('"' + publisher + '",1,' + top.sum + ','))
  }
})

test('verdict cards open the matching profile while two separate controls still change fighters', () => {
  for (const [a, b, predict] of [[...openingMatch, forecast], [teams[0], teams[1], teamForecast]]) {
    const ai = predict(a, b, baseScene)
    const html = result({ a, b, scene: baseScene }, { choice: b.id, ai, others: { [a.id]: 1, [b.id]: 2 } })
    const ids = [...html.matchAll(/<button [^>]*data-action="profile" data-id="(\d+)" aria-haspopup="dialog"/g)]
      .map(([, id]) => Number(id))
    assert.deepEqual(ids, [a.id, b.id, b.id, a.id, b.id, ai.winner])
    assert.deepEqual([...html.matchAll(/data-action="change" data-side="(\w)"/g)].map(([, side]) => side), ['a', 'b'])
  }
})
