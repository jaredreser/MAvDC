import { lookup, bySlug } from './characters.js'

// Share the weights with the explanation shown on the team chart and verdict.
export const pairingPercent = { none: 20, week: 35, year: 45 }

// Fixed, non-overlapping, four-person exhibition lineups. The ballot ID refers
// to the exact lineup. A future change to the members needs a new ID.
function team(id, slug, name, members, gamePlan, limit, palette, setup) {
  const people = members.map((n) => lookup.get(n))
  return {
    id,
    slug,
    name,
    members,
    publisher: people[0].publisher,
    palette,
    gamePlan,
    limit,
    setup,
    stats: people[0].stats.map(
      (_, index) => people.reduce((sum, c) => sum + c.stats[index], 0) / people.length
    ),
  }
}

export const teams = [
  team(
    1001,
    'justice-league',
    'Justice League',
    [1, 3, 13, 11],
    'The Flash pulls opponents out of position. Superman and Wonder Woman can divide the field while Batman picks the target.',
    'Cut Batman off from the others before he can coordinate the counterattack.',
    ['#163B8D', '#FFE043', '#EF263A'],
    'Batman can map the first few seconds of the fight for the Flash.'
  ),
  team(
    1002,
    'avengers',
    'Avengers',
    [14, 26, 2, 40],
    'Captain America calls the plays. Iron Man tracks the opposition from above while Thor and Hulk break the front line.',
    'Isolate Hulk from Cap’s signals and turn a coordinated push into separate fights.',
    ['#A30928', '#FFFFFF', '#1647AC'],
    'Stark can tune his armor and give Cap a read on the opposing lineup.'
  ),
  team(
    1003,
    'titans',
    'Titans',
    [19, 29, 25, 35],
    'Nightwing times the advance. Cyborg and Starfire keep the sky busy while Raven takes a teammate behind enemy lines.',
    'Pressure Raven from several angles before she can move the others to safety.',
    ['#36135E', '#FFE548', '#0DC7FD'],
    'Cyborg can give Nightwing a detailed map of opposing weapons.'
  ),
  team(
    1004,
    'x-men',
    'X-Men',
    [4, 8, 10, 156],
    'Storm and Iceman reshape the battlefield. A rival who slips through the weather still has to get past Rogue and Wolverine.',
    'Force close contact with Storm early to limit how much of the battlefield she can control.',
    ['#FFD42D', '#102D73', '#D40D30'],
    'Storm can plan how to funnel opponents into a narrow channel of ice.'
  ),
  team(
    1005,
    'justice-league-dark',
    'Justice League Dark',
    [27, 167, 165, 173],
    'Swamp Thing holds the ground while Deadman looks for a host. Constantine buys Zatanna the seconds she needs to speak.',
    'Silence Zatanna and keep Constantine moving before either can set a spell in motion.',
    ['#211633', '#ACEFD4', '#8747DE'],
    'Constantine and Zatanna can lay protective wards before the first attack.'
  ),
  team(
    1006,
    'defenders',
    'Defenders',
    [30, 58, 188, 134],
    'Namor and Valkyrie close in quickly. Silver Surfer can intercept energy attacks while Doctor Strange looks for a way to send an enemy elsewhere.',
    'Occupy the Surfer at range and rush Strange before he can put up a barrier.',
    ['#174079', '#FFE97B', '#E5402E'],
    'Strange can tailor a ward to the opponent’s most dangerous attack.'
  ),
  team(
    1007,
    'legion-of-doom',
    'Legion of Doom',
    [43, 51, 117, 155],
    'Lex Luthor and Brainiac pick apart the defenses. Sinestro traps a target long enough for Cheetah to close the distance.',
    'Draw Cheetah out of support range and force the two strategists to react at once.',
    ['#431872', '#AFFF92', '#05804D'],
    'Lex and Brainiac can prepare a technological answer to the most dangerous member.'
  ),
  team(
    1008,
    'cabal',
    'Cabal',
    [44, 50, 168, 42],
    'Emma Frost reads the room. Loki disguises the real attack, giving Doctor Doom and Green Goblin a clean line of fire.',
    'Keep the four separated so a convincing illusion cannot cover an attack by Doom.',
    ['#104837', '#FFE686', '#A32BDB'],
    'Doom can pair a custom device with one of Loki’s illusions.'
  ),
  team(
    1009,
    'birds-of-prey',
    'Birds of Prey',
    [9, 21, 229, 5],
    'Batgirl finds an approach. Ivy slows the advance with vines, giving Canary and Katana time to get in striking distance.',
    'Attack from above and keep the team far enough apart to deny a coordinated strike.',
    ['#331650', '#FFF348', '#E21A46'],
    'Batgirl can plot a route that keeps the team clear of Canary’s cry.'
  ),
  team(
    1010,
    'marvel-knights',
    'Marvel Knights',
    [20, 22, 206, 207],
    'Luke Cage draws fire while Daredevil locates hidden threats. Black Widow and Shang-Chi can take apart an exposed defense.',
    'Stay out of reach. A sustained aerial attack denies these fighters their best range.',
    ['#181821', '#FFFFFF', '#DF203A'],
    'Black Widow can identify a blind spot and give Daredevil a second approach.'
  ),
  team(
    1011,
    'green-lantern-corps',
    'Green Lantern Corps',
    [7, 228, 238, 115],
    'John Stewart, Jessica Cruz and Simon Baz can shield each other while Sodam Yat, powered by Ion, attacks. All four can fight at range and restrain opponents with constructs.',
    'Break the ring bearers’ concentration to leave Yat defending several fronts alone.',
    ['#005838', '#DDFFF2', '#50E86D'],
    'Stewart can design interlocking constructs and assign each Lantern a layer.'
  ),
  team(
    1012,
    'annihilators',
    'Annihilators',
    [128, 72, 73, 74],
    'Quasar can shield an advance by Gladiator and Beta Ray Bill. Ronan uses his Universal Weapon to shut down escape routes.',
    'Turn the fight against Gladiator early. A loss of confidence can sap his strength.',
    ['#35286B', '#FAE468', '#E52E33'],
    'Quasar and Ronan can prepare a containment field for the first charge.'
  ),
  team(
    1013,
    'outsiders',
    'Outsiders',
    [226, 183, 230, 239],
    'Signal spots an opening in the opposition’s formation. Black Lightning and Metamorpho provide cover for Cassandra Cain to slip inside.',
    'Keep a wide perimeter so that Cassandra cannot reach a target under cover of the first blast.',
    ['#172044', '#FFE354', '#17B8FB'],
    'Duke and Cassandra can study patrol routes and patterns of movement together.'
  ),
  team(
    1014,
    'x-force',
    'X-Force',
    [164, 217, 219, 215],
    'Cable and Psylocke threaten the mind as well as the body. Bishop can catch a blast and send it back while Warpath advances.',
    'Use physical attacks to deny Bishop a fresh supply of energy and keep the telepaths busy.',
    ['#272F42', '#EFF6FF', '#FF3440'],
    'Cable can brief Bishop on the timing and type of energy attack to expect.'
  ),
  team(
    1015,
    'justice-society',
    'Justice Society',
    [85, 139, 233, 39],
    'Mister Terrific tracks threats with his T-Spheres. Shazam and Power Girl protect Doctor Fate as he sets a magical trap.',
    'Take out the T-Spheres early and keep Doctor Fate occupied with defense.',
    ['#9F1131', '#FFF1A1', '#0155AB'],
    'Mister Terrific can coordinate his sensors with Fate’s protective magic.'
  ),
  team(
    1016,
    'ultimates',
    'Ultimates',
    [70, 205, 16, 204],
    'Blue Marvel holds the line. Spectrum scouts at light speed, then America Chavez opens a path for Black Panther to strike.',
    'Deny the team a safe place to regroup after a trip through one of America’s portals.',
    ['#0C285C', '#FFFCEE', '#FEC42B'],
    'Adam and T’Challa can test ways to contain an adversary’s main source of power.'
  ),
  team(
    1017,
    'suicide-squad',
    'Suicide Squad',
    [45, 246, 248, 47],
    'Deathstroke and Bronze Tiger pick off isolated targets while Harley Quinn creates a distraction and Black Manta covers the approach.',
    'Remove Manta from the fight to take away the team’s most reliable cover at range.',
    ['#281831', '#FFBEDC', '#ED265A'],
    'Deathstroke can arrange a decoy attack around the opponent’s first move.'
  ),
  team(
    1018,
    'brotherhood',
    'Brotherhood',
    [6, 46, 48, 120],
    'Magneto controls the metal on the field. Juggernaut and Sabretooth draw attention, leaving Mystique free to impersonate an ally.',
    'Separate Magneto from his heavy hitters and keep the fight away from usable metal.',
    ['#53116F', '#FFFFFF', '#DB153C'],
    'Mystique can rehearse an impersonation while Magneto prepares magnetic cover.'
  ),
  team(
    1019,
    'new-gods',
    'New Gods',
    [93, 95, 191, 193],
    'Big Barda and Orion can hold a line under immense pressure. Mister Miracle opens a route through the defenses Metron identifies.',
    'Keep Metron from observing the full field and double back on the advancing pair.',
    ['#A00923', '#FFDF52', '#0F55BD'],
    'Metron can help Mister Miracle plan a route around the opposing defenses.'
  ),
  team(
    1020,
    'champions',
    'Champions',
    [202, 201, 210, 220],
    'Kamala keeps the others in contact. Miles can slip out of sight while Brawn absorbs a charge and Ironheart circles overhead.',
    'Force Ironheart to defend the ground and deny Miles a moment out of view.',
    ['#FFD446', '#131C4F', '#D2163B'],
    'Riri and Amadeus can build a counter together while Kamala organizes the opening play.'
  ),
]
export const teamLookup = new Map(teams.map((c) => [c.id, c]))
export const isTeam = (c) => !!c && teamLookup.has(c.id)
export const findContender = (id) => lookup.get(id) || teamLookup.get(id)
const teamSlugs = new Map(teams.map((g) => [g.slug, g]))
export const findSlug = (slug) => bySlug.get(slug) || teamSlugs.get(slug)
export const teamMembers = (g) => g.members.map((n) => lookup.get(n))
