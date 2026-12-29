import { lookup, bySlug } from './characters.js'
import { teamData } from './team-data.js'

export const teams = teamData
export const teamLookup = new Map(teams.map((c) => [c.id, c]))
export const isTeam = (c) => !!c && teamLookup.has(c.id)
export const findContender = (id) => lookup.get(id) || teamLookup.get(id)
const teamSlugs = new Map(teams.map((g) => [g.slug, g]))
export const findSlug = (slug) => bySlug.get(slug) || teamSlugs.get(slug)
export const representatives = (t) => t.faces.map((id) => lookup.get(id))

// Whole-team grades in the era named on each file. The same rubric drives
// the standings, profile breakdown and ballot server.
export const teamAxes = ['Impact', 'Defense', 'Control', 'Depth', 'Teamwork', 'Planning']
export const teamCriteria = [
  'How much damage can they do or prevent with one move?',
  'Can they protect one another and stay in the fight?',
  'Can they trap a stronger opponent or take them out of the fight?',
  'If a key member goes down, who can take over?',
  'How well do they work together when the plan goes wrong?',
  'What could they do with a week or a year to get ready?',
]
export const teamWeights = {
  none: [30, 15, 20, 10, 20, 5],
  week: [25, 15, 20, 10, 15, 15],
  year: [20, 15, 15, 10, 15, 25],
}
export const teamTieOrder = [2, 4, 0, 1, 3, 5]
export const teamBonus = 4

export const teamPower = (t, { prep, arena }) =>
  t.stats.reduce((sum, value, i) => sum + value * teamWeights[prep][i], 0) / 10 + t.terrain[arena]
