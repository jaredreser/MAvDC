import { teamAxes, teamPower, teamTieOrder, teamBonus } from '../public/teams.js'

// One situational advantage per side. Only an explicitly identified
// vulnerability can be exploited. Plans that need intel require preparation.
const teamMethods = {
  rush: 'a fast opening against a slow setup',
  mind: 'psychic pressure on an exposed mind',
  breach: 'a route past the first line of defense',
  trap: 'a prepared trap for a known weakness',
  siege: 'ranged fire against a close-range team',
  scatter: 'isolating teammates who need to stay together',
  machines: 'disruption of critical technology',
  drain: 'disruption of a key energy supply',
  arcane: 'magic that bypasses physical defenses',
}
function teamEdge(t, other, scene) {
  const score = teamPower(t, scene)
  const tag = t.attacks.find((key) => other.risks.includes(key) && (key !== 'trap' || scene.prep !== 'none'))
  const bonus = tag ? teamBonus : 0
  return { score, bonus, label: teamMethods[tag] || null, total: score + bonus }
}
export function teamForecast(first, second, scene) {
  const [a, b] = first.id < second.id ? [first, second] : [second, first]
  const A = teamEdge(a, b, scene)
  const B = teamEdge(b, a, scene)
  const diff = A.total - B.total
  const tie = diff === 0 ? teamTieOrder.find((i) => a.stats[i] !== b.stats[i]) : undefined
  const aWins = diff > 0 || (diff === 0 && a.stats[tie] > b.stats[tie])
  const [winner, runner, lead] = aWins ? [a, b, A] : [b, a, B]
  const approach = (t) => (scene.prep === 'none' ? t.gamePlan : t.setup)
  const tieBreak = teamAxes[tie] || null
  const deciding = tieBreak
    ? ' The totals are even. ' + tieBreak + ' breaks the tie.'
    : lead.bonus && Math.abs(diff) <= lead.bonus && A.bonus !== B.bonus
      ? ' The difference here is ' + lead.label + '.'
      : ''
  return {
    winner: winner.id,
    edges: { [a.id]: A, [b.id]: B, tieBreak },
    margin: Math.abs(diff) <= 3 ? 'Narrow edge' : Math.abs(diff) < 14 ? 'Favored' : 'Strong favorite',
    reason: approach(winner) + deciding,
    counter: winner.limit + ' ' + approach(runner),
    encounter: null,
  }
}
