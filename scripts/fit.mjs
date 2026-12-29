// Within-publisher editorial ranks and broad capability bands are the
// only chart inputs. No joint ordering, voter data or historical tallies.
import { writeFileSync } from 'node:fs'
import { roster } from '../public/characters.js'

// Inclusive cut points for each broad band, in publisher rank units.
// Opponents in the same band across different publishers start even.
const ends = {
  Marvel: [2, 8, 14, 26, 39, 51, 72, 121, 182, 200],
  DC: [5, 11, 19, 27, 33, 55, 78, 127, 155, 200],
}
const band = (c) => ends[c.publisher].findIndex((end) => c.rank <= end)
const comparisons = []
const ids = new Set(roster.map((c) => c.id))
if (ids.size !== roster.length || Math.max(...ids) !== ids.size) throw Error('Invalid roster IDs')
for (const [publisher, cuts] of Object.entries(ends)) {
  const list = roster.filter((c) => c.publisher === publisher).sort((a, b) => a.rank - b.rank)
  if (list.length !== cuts.at(-1) || list.some((c, i) => c.rank !== i + 1))
    throw Error('Invalid ranks for ' + publisher)
}
for (const x of roster) {
  for (const y of roster) {
    if (x.id >= y.id) continue
    const gap = band(y) - band(x)
    let target = 0.5
    if (gap) {
      const p = [0, 0.74, 0.92, 0.974][Math.abs(gap)] ?? 0.995
      target = gap > 0 ? p : 1 - p
    } else if (x.publisher === y.publisher) {
      const cuts = ends[x.publisher]
      const size = cuts[band(x)] - (cuts[band(x) - 1] || 0)
      target += Math.sign(y.rank - x.rank) * 0.04 + (0.15 * (y.rank - x.rank)) / size
    }
    comparisons.push({ a: x.id, b: y.id, target })
  }
}
// Regularized Bradley-Terry log strengths. Scale the learning rate with
// the number of competitors so the fit stays stable as the field grows.
const skill = Array(roster.length + 1).fill(0)
for (let step = 0; step < 350; step++) {
  const grad = skill.map((x) => -0.04 * x)
  for (const { a, b, target } of comparisons) {
    const diff = target - 1 / (1 + Math.exp(skill[b] - skill[a]))
    grad[a] += diff
    grad[b] -= diff
  }
  for (const id of ids) skill[id] += (4.5 * grad[id]) / roster.length
}
if (!skill.every(Number.isFinite)) throw Error('Unstable fit')
const learned = Object.fromEntries(roster.map((c) => [c.id, Number(skill[c.id].toFixed(5))]))
const file = new URL('../worker/strengths.js', import.meta.url)
writeFileSync(
  file,
  '// Generated with npm run fit. Only imported by the server.\nexport const strengths = ' +
    JSON.stringify(learned, null, 2) +
    '\n'
)
console.log(comparisons.length, 'pairwise targets fitted.')
