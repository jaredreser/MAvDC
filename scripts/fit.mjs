// Fit a Bradley-Terry model to AI-authored pairwise judgments. These
// preferences are editorial priors, not measured win rates or fan ballots.
// Within a tier, an adjacent ordering is deliberately weak evidence.
// Numbers identify entries in the roster. See README for the fit and limits.
import { writeFileSync } from 'node:fs'
import { roster } from '../public/characters.js'

const tiers = [
  [62, 59, 57, 36],
  [61, 63, 60, 65],
  [69, 64, 55, 67, 71, 56],
  [30, 58, 66, 13, 1, 2, 37, 53, 49, 28],
  [40, 7, 3, 39, 70, 73, 72, 27, 50, 44, 31],
  [54, 76, 29, 6, 52, 51, 68, 32, 38, 74, 75, 15, 35, 34, 4, 26, 25, 43, 10],
  [33, 8, 48, 12, 47, 16, 42, 9],
  [11, 14, 5, 41, 46, 19, 24, 20, 22, 21, 17, 18, 45, 23],
]
const order = tiers.flat()
if (order.length !== roster.length || roster.some((c) => order.filter((n) => c.id === n).length !== 1))
  throw Error('Invalid roster')
const tier = (id) => tiers.findIndex((band) => band.includes(id))
const comparisons = []
for (const [i, a] of order.entries()) {
  for (const [j, b] of order.entries()) {
    if (i >= j) continue
    const gap = tier(b) - tier(a)
    const target =
      gap === 0
        ? 0.54 + (0.15 * (j - i)) / tiers[tier(a)].length
        : gap === 1
          ? 0.74
          : gap === 2
            ? 0.92
            : gap === 3
              ? 0.974
              : 0.995
    comparisons.push({ a, b, target })
  }
}
// Scores are log strengths. A small L2 penalty keeps the scale finite.
const skill = Array(roster.length + 1).fill(0)
for (let step = 0; step < 210; step++) {
  const grad = skill.map((x) => -0.04 * x)
  for (const { a, b, target } of comparisons) {
    const diff = target - 1 / (1 + Math.exp(skill[b] - skill[a]))
    grad[a] += diff
    grad[b] -= diff
  }
  for (const id of order) skill[id] += 0.065 * grad[id]
}
const learned = Object.fromEntries(roster.map((c) => [c.id, Number(skill[c.id].toFixed(5))]))
const file = new URL('../worker/strengths.js', import.meta.url)
writeFileSync(
  file,
  '// Generated with npm run fit. Only imported by the server.\nexport const strengths = ' +
    JSON.stringify(learned, null, 2) +
    '\n'
)
console.log(comparisons.length, 'pairwise targets fitted.')
