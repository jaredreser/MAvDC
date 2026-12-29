import { teamAxes, teamPower, teamTieOrder, teamBonus } from '../public/teams.js'

// One situational advantage per side. Only an explicitly identified
// vulnerability can be exploited. Plans that need intel require preparation.
const teamMethods = {
  rush: 'attacking before the other side is ready',
  mind: 'reaching a teammate who has no defense against telepathy',
  breach: 'getting past the front line',
  trap: 'setting a trap for a weakness they know about',
  siege: 'firing from beyond the other team’s reach',
  scatter: 'splitting up a team that needs to stick together',
  machines: 'shutting down equipment the other team needs',
  drain: 'cutting off the other team’s power supply',
  arcane: 'using magic to get through armor',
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
      ? ' The bonus for ' + lead.label + ' puts them ahead.'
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
