import { roster as catalog, lookup } from './characters.js'

// Series codes and saved answers must keep pointing to their original portraits.
// Edition one is a fixed deck, independent of changes to the comparison catalog.
export const roster = catalog.filter((c) => c.id <= 256)

// Draw the other two real answers from the same publisher. These sets group
// the existing portraits by similar features (or by role for unusual faces).
// Each set also has a pool of names invented for this quiz.
// prettier-ignore
export const cast = [
  [[2, 48, 66, 130, 150, 134], ['Solar Jarl', 'The Gilded Ax', 'Ulrik Dawn', 'Stormscar', 'Wolf of Noon']],
  [[6, 64, 88, 164, 223, 252], ['Doctor Argent', 'Hector Voss', 'Professor Zero', 'Silver Vane', 'Baron Stratos']],
  [[4, 168, 182, 250, 180], ['White Current', 'Lady Hail', 'Silver Circe', 'The Winter Rose', 'Frost Siren']],
  [[10, 22, 28, 36, 46, 172], ['Cinder Rose', 'Ember Thief', 'Crimson Echo', 'Ruby Tempest', 'Scarlet Veil']],
  [[8, 44, 120, 154, 158, 162, 221], ['Iron Jackal', 'Clawmark', 'Wild Voltage', 'Steel Rook', 'The Last Fang']],
  [[12, 42, 80, 154, 160, 196, 221], ['Major Momentum', 'Copper Wasp', 'The Atom Kid', 'Sonic Strider', 'Vector Ace']],
  [[14, 18, 73, 146, 150, 190], ['Captain Beacon', 'Major Daybreak', 'Blaze Archer', 'Sky Marshal', 'Comet Kid']],
  [[16, 70, 207, 203, 208, 215], ['The Prism King', 'Ion Wolf', 'Gold Talon', 'Crosscurrent', 'Captain Meridian']],
  [[20, 26, 30, 214, 215, 222], ['Doctor Midnight Sun', 'Iron Alchemist', 'The Sixth Sense', 'Arc Cannon', 'Steel Falcon']],
  [[24, 96, 98, 186, 217, 224], ['Black Aster', 'Vesper Blade', 'Lady Dusk', 'Night Lotus', 'The Velvet Fang']],
  [[32, 75, 134, 136, 168, 180, 250], ['Nova Belle', 'Captain Flare', 'Lady Zenith', 'Polar Starling', 'Light Lancer']],
  [[34, 46, 96, 98, 182], ['Jade Wildfire', 'Miss Mirage', 'Verdant Fury', 'Blue Belladonna']],
  [[38, 52, 58, 68, 76, 92], ['The Optic Man', 'Alloy Prime', 'Mach Nine', 'The Automaton King', 'Ion Sentinel']],
  [[40, 48, 120, 192, 194], ['Ragequake', 'Goliath Rex', 'Gamma Jack', 'The Heavyweight', 'Brass Knuckle']],
  [[50, 102, 152, 176, 188], ['Crown of Knives', 'Viper Prince', 'Doctor Umbra', 'Black Trident', 'The Ninth Son']],
  [[54, 56, 72, 74, 92, 142, 170, 184], ['Tyrannus Vox', 'Lord Omen', 'Magnacron', 'Kragos', 'Dread Sovereign']],
  [[60, 74, 78, 76, 110, 112], ['The Astral Judge', 'Arkonex', 'World Warden', 'Galvaron', 'The Star Colossus']],
  [[62, 86, 132, 146, 158, 172, 201], ['Wesley Wells', 'Oliver Vale', 'Nico North', 'Benny Bright', 'Seth Summers']],
  [[82, 84, 100, 104, 106, 108], ['The Everafter', 'Paradox Prime', 'The Last Second', 'Omniverse Rex', 'The Outer Dark']],
  [[90, 94, 106, 118, 122, 124, 184], ['The Cinder King', 'Magmorath', 'Azrakar', 'Helion the Red', 'Lord Calamity']],
  [[108, 138, 144, 156, 160, 174], ['Solar Regent', 'The Golden Wraith', 'Auric Blaze', 'Cobalt Comet', 'The Neon God']],
  [[114, 64, 122, 130, 142], ['Father Quasar', 'The Storm Hermit', 'King Quake', 'Grand Titan']],
  [[116, 124, 128, 140, 194, 256], ['The Horned Herald', 'Vexilar', 'Mantis Rex', 'Thorn Maw', 'Krag the Unbound', 'Gravemoss']],
  [[126, 132, 148, 166, 178, 254], ['Dr. Revenant', 'Mister Flux', 'The Mind Baron', 'Calder Quill', 'Professor Oblivion']],
  [[201, 211, 212, 218, 220, 221, 206], ['Rico Vega', 'The Spark Kid', 'Kid Kilocharge', 'Devon Cross', 'Sky Runner']],
  [[202, 204, 205, 209, 210, 213, 216], ['Mina Malik', 'Kayla Quill', 'Tessa Vale', 'Star Relay', 'Miss Kinetic', 'Prism Hawk']],
  [[206, 211, 214, 218, 219, 220, 222], ['Shatter Palm', 'Jade Striker', 'Forge Fist', 'Talon Red', 'Silent Current']],
  [[213, 216, 217, 224, 24, 209], ['The Midnight Lynx', 'Lady Hush', 'Ember Silk', 'Shadow Runner', 'Night Arc']],

  [[1, 11, 19, 39, 87, 143, 191], ['Valor Man', 'Captain Daylight', 'Blue Meteor', 'Night Pilot', 'Major Miracle']],
  [[3, 27, 95, 123, 200, 228, 240], ['Midnight Marvel', 'Lady Lyra', 'The Star Duchess', 'Silver Sphinx', 'Imperial Iris']],
  [[5, 21, 35, 153, 177], ['Crimson Orchid', 'Rose Rocket', 'Red Rhapsody', 'Lady Sunflare', 'Coral Vixen']],
  [[7, 25, 133, 199, 233, 249], ['Iron Vanguard', 'Captain Eclipse', 'Quantum Knight', 'The Bronze Beacon', 'Sky Hammer']],
  [[9, 31, 45, 139, 107], ['Golden Lark', 'Star Sparrow', 'Lady Highwire', 'Miss Velocity', 'Dawn Belle']],
  [[13, 57, 63, 93, 129, 131, 135], ['The Bolt Rider', 'Solar Sprint', 'Kid Tempest', 'Major Eclipse', 'Rush Hour']],
  [[15, 17, 47, 67, 159, 161, 167], ['King Riptide', 'The Copper Archer', 'Trident Jack', 'Tempest Lord', 'Sir Seabreak']],
  [[23, 27, 29, 103, 107, 157, 163], ['The Black Lark', 'Miss Spellcraft', 'Lady Hexfire', 'The Velvet Owl', 'Night Oracle']],
  [[33, 35, 123, 155, 171, 253], ['Jade Falcon', 'Copper Claw', 'The Emerald Kite', 'Wild Harrier', 'Tigress Moon']],
  [[37, 51, 81, 89, 109, 117, 121], ['The Emerald Mind', 'Professor Helix', 'Telar Prime', 'Astral Agent', 'The Last Android']],
  [[41, 49, 63, 97, 137, 145, 179, 193], ['Doctor Vortex', 'Lord Meridian', 'The Dusk General', 'Commander Halo', 'King Eclipse']],
  [[43, 61, 85, 111, 113], ['Professor Gravitas', 'Victor Vellum', 'Mister Zenith', 'Orson Frost', 'King Mercury']],
  [[53, 55, 141, 147, 183, 255], ['Gravestone Rex', 'The Final Titan', 'Doomcrag', 'Atlas Breaker', 'Obsidian Jack']],
  [[59, 65, 83, 105, 193, 198], ['Chronovore', 'The Silent Forge', 'The Hour Keeper', 'The Null Monarch', 'Dusk Supreme']],
  [[69, 71, 117, 119, 149, 169, 181], ['The Blood Regent', 'Crimson Warden', 'Infernal Duke', 'Malivar', 'The Red Conqueror']],
  [[77, 79, 85, 129, 167, 185], ['The Radiant Prince', 'Felix Crowne', 'Archon Gold', 'Daystar Duke', 'Gideon Vale']],
  [[91, 109, 113, 173, 181, 183], ['Mercury Man', 'Plasma Knight', 'Doctor Quanta', 'Silver Shock', 'The Iron Meteor']],
  [[99, 101, 113, 145, 175, 195], ['Night Collector', 'The Pale Regent', 'Captain Silhouette', 'Grim Atlas', 'Obsidian Ghost']],
  [[125, 119, 149, 151, 165, 169, 197], ['Vorlaxx', 'The Tusk Tyrant', 'Korvex', 'Gorgoth Prime', 'Briar Beast', 'Venomjaw']],
  [[163, 171, 195, 157, 83, 103], ['Madame Ether', 'Winter Oracle', 'Night Enchantress', 'The Ivory Seer', 'Witch of Worlds']],
  [[115, 127, 143, 187, 191, 244], ['Kid Catapult', 'Prime Scout', 'The Dynamo Kid', 'Captain Skylight', 'Zero Hour Kid']],
  [[189, 232, 234, 235, 241, 242], ['Star Prowler', 'The Solar Queen', 'Violet Volt', 'Echo Wing', 'Lady Stormbolt']],
  [[225, 227, 231, 237, 239, 244], ['Turbo Scout', 'Neon Knight', 'Pulse Rider', 'The Blue Spark', 'Echo Kid']],
  [[226, 233, 236, 238, 246, 248, 249], ['Iron Cyclone', 'Bronze Wolf', 'The Onyx Guard', 'Volt Marshal', 'The Steel Ranger']],
  [[229, 230, 243, 245, 247, 251, 253], ['Night Saber', 'Hana Vale', 'Dusk Orchid', 'Lady Talon', 'Black Jade', 'Cipher Rose']],
]

// Two familiar faces and three deeper cuts from each side per round.
// Cycling the shorter piles after 25 hands deals every portrait in 26.
// prettier-ignore
const featured = new Set([
  56,58,60,64,66,75,86,96,120,128,136,150,156,164,166,168,188,201,202,207,208,252,254,
  55,57,61,69,81,85,99,101,103,117,125,129,137,139,141,155,165,167,177,187,225,226,227,
])
const opening = (c) => c.id <= 54 || featured.has(c.id)
const piles = ['Marvel', 'DC'].map((publisher) => {
  const group = roster.filter((c) => c.publisher === publisher)
  return [group.filter(opening), group.filter((c) => !opening(c))]
})

export const roundSize = 10
const rounds = 26
const letters = 'abcdefghijklmnopqrstuvwxyz0123456789'

// A short random series ID and a deal number are enough to replay a challenge.
// The code determines the portraits and choices, never votes, identities or scores.
function randomStream(seed) {
  let n = seed
  return () => {
    n = (Math.imul(1664525, n) + 1013904223) >>> 0
    return n / 4294967296
  }
}
function shuffle(values, random) {
  const copy = [...values]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const top = copy[i]
    copy[i] = copy[j]
    copy[j] = top
  }
  return copy
}

export function parseDeal(code) {
  if (typeof code !== 'string' || !/^[a-z0-9]{6}-([1-9]|1\d|2[0-6])$/.test(code)) return null
  return { series: code.slice(0, 6), hand: Number(code.slice(7)) - 1 }
}
export function nextDeal(code) {
  const previous = parseDeal(code)
  if (previous && previous.hand + 1 < rounds) return previous.series + '-' + (previous.hand + 2)
  const series = Array.from({ length: 6 }, () => letters[Math.floor(Math.random() * letters.length)]).join('')
  return series + '-1'
}

// Carol has two portrait eras. Let either portrait be identified by her name,
// and never deal both together. Avoid competing aliases of the person shown.
export function quizName(c) {
  return c.id === 32 || c.id === 75 ? c.identity : c.name
}
// Exclude other people who have worn the same costume, held the same title
// or appeared as this character, even if this edition uses their real name.
// prettier-ignore
const sharedNames = [[12,201,221],[16,209],[26,210],[32,75,202,205],[13,129,131],[7,63,115,127,228,238],[1,87,143,244],[2,136],[3,234,240],[11,198],[14,203],[21,230],[40,192,220],[150,211]]
function handFor(group, hand, random) {
  const known = shuffle(group[0], random),
    rest = shuffle(group[1], random)
  const danvers = known.findIndex((c) => c.id === 32)
  if (danvers >= 0) {
    const other = known.findIndex((c) => c.id === 75)
    if (Math.floor(danvers / 2) === Math.floor(other / 2)) {
      const offset = (other + 2) % known.length
      ;[known[other], known[offset]] = [known[offset], known[other]]
    }
  }
  const take = (pool, n) => Array.from({ length: n }, (_, j) => pool[(hand * n + j) % pool.length])
  return [take(known, 2), take(rest, 3)]
}

export function lineup(code) {
  const parsed = parseDeal(code)
  if (!parsed) throw new Error('Unknown quiz round')
  const { series, hand } = parsed
  const random = randomStream(parseInt(series, 36))
  const left = handFor(piles[0], hand, random),
    right = handFor(piles[1], hand, random)
  const familiar = shuffle([...left[0], ...right[0]], random)
  const deep = shuffle([...left[1], ...right[1]], random)
  // Open on a familiar face and interleave harder portraits.
  return [
    familiar[0],
    deep[0],
    deep[1],
    familiar[1],
    deep[2],
    familiar[2],
    deep[3],
    deep[4],
    familiar[3],
    deep[5],
  ]
}

const themes = new Map(roster.map((c) => [c.id, cast.filter(([ids]) => ids.includes(c.id))]))
const names = new Set(roster.flatMap((c) => [c.name, c.identity, ...(c.aliases || [])]))
function otherNames(c, used, random) {
  const peers = new Set(themes.get(c.id).flatMap(([ids]) => ids))
  const avoid = sharedNames.filter((set) => set.includes(c.id)).flat()
  const eligible = (candidate) =>
    candidate.publisher === c.publisher &&
    candidate.id !== c.id &&
    !avoid.includes(candidate.id) &&
    !used.has(quizName(candidate))
  // A rare run of similar portraits can exhaust the smaller groups.
  const related = shuffle([...peers].map((id) => lookup.get(id)).filter(eligible), random)
  const pool =
    new Set(related.map(quizName)).size >= 2
      ? related
      : related.concat(shuffle(roster.filter(eligible), random))
  return [...new Set(pool.map(quizName))].slice(0, 2)
}

export function deal(code) {
  const faces = lineup(code)
  const { series, hand } = parseDeal(code)
  const random = randomStream(parseInt(series, 36) ^ Math.imul(hand + 1, 0x9e3779b1))
  // Don't give away another answer, even across questions in one hand.
  const used = new Set(faces.map(quizName))
  // Each slot is correct two or three times. Shuffling this small deck avoids
  // long runs of a single letter without cycling mechanically through A–D.
  const base = [0, 1, 2, 3]
  const extra = shuffle(base, random).slice(0, 2)
  const positions = shuffle([...base, ...base, ...extra], random)
  return faces.map((c, i) => {
    const right = quizName(c)
    const real = otherNames(c, used, random)
    const group = themes.get(c.id).flatMap(([, fakes]) => fakes)
    const unused = (n) => !used.has(n) && !names.has(n)
    const invented =
      shuffle(group, random).find(unused) ??
      shuffle(
        cast.flatMap(([, fakes]) => fakes),
        random
      ).find(unused)
    const choices = shuffle([...real, invented], random)
    const key = positions[i]
    choices.splice(key, 0, right)
    for (const name of choices) used.add(name)
    return { c, choices, key, invented }
  })
}
