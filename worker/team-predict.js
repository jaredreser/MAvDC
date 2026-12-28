import { teamMembers, pairingPercent } from '../public/teams.js'
import { matchupScore, marginLabel } from './predict.js'

// Try every one-to-one assignment of a four-person lineup. Neither team can
// claim its best draw by fiat. Give equal weight to each side's best draw.
function strongestDraw(matrix, row = 0, occupied = 0) {
  if (row === matrix.length) return 0
  let best = -Infinity
  for (let k = 0; k < matrix.length; k++) {
    if (occupied & (1 << k)) continue
    best = Math.max(best, matrix[row][k] + strongestDraw(matrix, row + 1, occupied | (1 << k)))
  }
  return best
}

function lineup(fighters, matrix, prep) {
  const hasTag = (label) => fighters.some((c) => c.tags.includes(label))
  const covered = (left, right) =>
    fighters.some((x) => x.tags.includes(left) && fighters.some((y) => x !== y && y.tags.includes(right)))
  let support = 0
  if (covered('shield', 'ranged') || covered('shield', 'energy')) support += 0.045
  if (covered('bind', 'fighter') || covered('bind', 'force')) support += 0.04
  if (covered('mind', 'sneak') || covered('portals', 'force')) support += 0.04
  if (covered('fly', 'brawler')) support += 0.02
  if (
    prep !== 'none' &&
    hasTag('tactician') &&
    (covered('tactician', 'tech') || covered('tactician', 'scholar') || covered('tactician', 'spell'))
  )
    support += prep === 'year' ? 0.16 : 0.085
  const totals = matrix.map((row) => row.reduce((a, b) => a + b, 0))
  const best = totals.indexOf(Math.max(...totals))
  const member = fighters[best]
  const favorable = matrix[best].filter((v) => v > 0).length
  const draw = strongestDraw(matrix) / fighters.length
  const mean = totals.reduce((a, b) => a + b, 0) / fighters.length ** 2
  return { draw, mean, support, member, favorable }
}
export function teamForecast(first, second, scene) {
  const [a, b] = first.id < second.id ? [first, second] : [second, first]
  const left = teamMembers(a),
    right = teamMembers(b)
  // Limit a single mismatch to one point so the other 15 meetings still count.
  const matrix = left.map((x) => right.map((y) => Math.tanh(matchupScore(x, y, scene) / 2)))
  const reverse = right.map((_, k) => left.map((_, i) => -matrix[i][k]))
  const A = lineup(left, matrix, scene.prep)
  const B = lineup(right, reverse, scene.prep)
  const drawWeight = pairingPercent[scene.prep] / 100
  const delta = (1 - drawWeight) * A.mean + (drawWeight * (A.draw - B.draw)) / 2 + A.support - B.support
  const edge = (difference) => (Math.abs(difference) < 1e-10 ? null : difference > 0 ? a.id : b.id)
  const [winner, runner, best] = delta >= 0 ? [a, b, A] : [b, a, B]
  const { member, favorable } = best
  const star =
    favorable > 1
      ? member.name + ' has an edge in ' + favorable + ' of the four individual matchups.'
      : member.name + ' has the strongest overall showing for the side.'
  const approach = scene.prep === 'none' ? winner.gamePlan : winner.setup
  return {
    winner: winner.id,
    // Reveal only the direction of the three team effects after a vote.
    edges: {
      field: edge(A.mean),
      pairing: edge(A.draw - B.draw),
      teamwork: edge(A.support - B.support),
    },
    margin: marginLabel(Math.abs(delta) * 2.45),
    reason: star + ' ' + approach,
    counter: winner.limit + (scene.prep === 'none' ? '' : ' ' + runner.setup),
    encounter: null,
  }
}
