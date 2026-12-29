import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { restoreAppearance, cycleAppearance, versusMark } from '../public/appearance.js'
import { drawPair, openingMatch } from '../public/arena.js'
import { roster } from '../public/characters.js'
import { teams } from '../public/teams.js'

test('every other matchup can be drawn equally often, excluding both orders of the last fight', () => {
  const [a, b] = openingMatch
  for (const [pool, current] of [
    [roster, { a, b }],
    [teams, { a: teams.at(-1), b: teams[0] }],
    [teams, { a: teams[15], b: teams[16] }],
    [roster, { a: teams[0], b: teams[1] }],
    [teams, { a, b }],
  ]) {
    const expected = new Set()
    for (const x of pool)
      for (const y of pool)
        if (x !== y && !(x === current.a && y === current.b) && !(x === current.b && y === current.a))
          expected.add(x.id + '/' + y.id)
    const n = expected.size
    for (let slot = 0; slot < n; slot++) {
      const [x, y] = drawPair(pool, current, () => (slot + 0.5) / n)
      assert.ok(expected.delete(x.id + '/' + y.id))
    }
    assert.equal(expected.size, 0)
  }
})

test('both logos cycle together and a saved theme can be restored even after a full cycle', async (t) => {
  const links = ['home', 'seal'].map(() => ({
    image: { getAttribute(name) { return this[name] } },
    querySelector(name) {
      assert.equal(name, 'img')
      return this.image
    },
    setAttribute(key, value) { this[key] = value },
  }))
  const root = { dataset: {} }
  const saved = new Map()
  const storage = {
    getItem: (key) => saved.get(key),
    setItem: (key, value) => saved.set(key, value),
  }
  const globals = {
    document: {
      documentElement: root,
      querySelectorAll(selector) {
        assert.equal(selector, '.home, .seal')
        return links
      },
    },
    localStorage: storage,
  }
  for (const [key, value] of Object.entries(globals)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { value, configurable: true })
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous)
      else delete globalThis[key]
    })
  }
  const verify = async (id, path, next) => {
    assert.equal(root.dataset.theme, id)
    for (const link of links) {
      assert.equal(link.image.src, '/art/' + path)
      assert.ok(link.image.width > link.image.height)
      assert.ok(link.title.includes(next))
      assert.ok(link['aria-label'].includes('random matchup'))
    }
    assert.equal(versusMark().includes('burst.avif'), id === 'city')
    assert.ok((await readFile('public/art/' + path)).length > 1000)
  }
  restoreAppearance()
  await verify('blueprint', 'scoreboard.webp', 'White analytics')
  cycleAppearance()
  await verify('analytics', 'themes/analytics-logo.avif', 'Comic city')
  const white = new Map(saved)
  cycleAppearance()
  await verify('city', 'themes/city-logo.avif', 'Blueprint')
  cycleAppearance()
  await verify('blueprint', 'scoreboard.webp', 'White analytics')
  storage.getItem = (key) => white.get(key)
  restoreAppearance()
  await verify('analytics', 'themes/analytics-logo.avif', 'Comic city')
  storage.getItem = () => 'obsolete'
  restoreAppearance()
  await verify('blueprint', 'scoreboard.webp', 'White analytics')
  storage.getItem = storage.setItem = () => { throw new Error('Storage disabled') }
  restoreAppearance()
  cycleAppearance()
  await verify('analytics', 'themes/analytics-logo.avif', 'Comic city')
  restoreAppearance()
  await verify('blueprint', 'scoreboard.webp', 'White analytics')
})
