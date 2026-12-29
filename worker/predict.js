import { strengths } from './strengths.js'
import { encounters } from './encounters.js'
import { tactics } from './tactics.js'

const has = (c, tag) => c.tags.includes(tag)
const plans = { none: 0, week: 0.68, year: 1 }
// Each idea uses the entrant's own tools. These explanations share the
// standard planning bonus with other inventors, with no extra points for fame.
const preparation = {
  351: 'The Maker can prototype several devices and keep the one that best exploits a gap in his opponent’s defenses.',
  352: 'Supremor can compare the opening move with generations of Kree battle plans and rehearse several replies at once.',
  353: 'Lunella can test her gadgets against a model of the first attack and hide the best one inside a decoy.',
  354: 'Valeria can calculate which part of her shield will take the first hit and concentrate the belt’s power there.',
  355: 'Wyndham can study the likely attack and adjust the way his armor repairs the damage.',
  356: 'The Grandmaster can study which risks his opponent accepts and offer a tempting way into a trap.',
  357: 'Hank can test how small he needs to get to escape the first attack and where to regain his full size.',
  358: 'The Stranger can design a containment field for a specimen with the abilities he expects to face.',
  359: 'The Mad Thinker can time a second trap for the instant his opponent escapes the first one.',
  360: 'Nathaniel can check records from alternate histories for versions of this encounter that went badly.',
  361: 'Wittman can tune a set of gravity discs to pull in different directions when they attach.',
  362: 'Bradley can calibrate his enhanced eyes to pick out a small movement that gives away an attack.',
  363: 'Sage can run several approaches in parallel and memorize the first clue that tells her which to use.',
  364: 'David can search his store of borrowed skills for a technique his opponent rarely encounters.',
  365: 'Alyssa can calculate the stresses on a restraint and reinforce the point most likely to break.',
  376: 'Querl can tune his belt to the first burst he expects and leave power in reserve for a second hit.',
  377: 'Krona can study a past encounter through his instruments to find the instant an opponent drops their guard.',
  378: 'Ganthet can plan a sequence of barriers that guides an attacker into a narrowing space.',
  379: 'Vril can study which targets his rival protects first and disguise his real objective until the last moment.',
  380: 'Veidt can study past decisions and plant a false lead where his rival is most likely to look.',
  381: 'Alexander can work out where a dimensional gate will intercept the most likely line of attack.',
  382: 'Sivana can test the range and spread of his ray weapons against a moving target.',
  383: 'Ray can calculate exactly when to restore his weight during a miniature approach.',
  384: 'Ivo can use his work on Amazo’s sensors to build an early warning for the attack he expects.',
  385: 'Morrow can look ahead for the right invention and work out how to build it with parts available today.',
  386: 'Rip can consult the historical record for a tactic that worked against a similar opponent.',
  387: 'Magnus can build a metal restraint around a responsometer that adjusts its grip as a captive moves.',
  388: 'Caulder can use his experience with artificial bodies to design a brace that locks down a moving joint.',
  389: 'DeVoe can conceal the Thinking Cap beneath a decoy shell to protect it from the first attempt to disarm him.',
  390: 'Ted can map a flight path for the Bug that keeps a pickup cable within reach if his first attack fails.',
  391: 'Hiro can hide the controls for a second machine inside a toy his rival will think is broken.',
}
// Directed interactions let A beat B and B beat C without assuming A beats C.
// Each modifier is in the same log-strength units as the fitted base.
function factors(c, opp, { arena, prep }) {
  const own = (t) => has(c, t),
    other = (t) => has(opp, t)
  const notes = []
  let situational = false
  function add(value, detail) {
    notes.push({ value, detail, situational })
  }
  const time = plans[prep]
  const who = c.name,
    them = opp.name
  if (own('magnet') && other('metal') && !other('cosmic'))
    add(
      c.id === 225 ? 0.98 : 2.2,
      who + ' can immobilize the metal in ' + them + '’s body or armor without having to break through it.'
    )
  if (own('spell') && other('magicRisk'))
    add(
      0.34,
      who + ' has a magical route past the protection a Kryptonian normally enjoys against physical blows.'
    )
  // Energy control cannot soak up a change to the timeline or laws of physics.
  if (own('absorb') && other('energy') && !other('warp'))
    add(
      0.37,
      who +
        ' can draw power from some of ' +
        them +
        '’s energy attacks. A direct exchange of blasts favors the absorber.'
    )
  if (own('machine') && (other('poison') || other('drain') || other('mind')))
    add(
      0.83,
      'A machine’s body makes ' +
        them +
        '’s usual biological or mental attack less reliable against ' +
        who +
        '.'
    )
  if (own('phase') && (other('brawler') || other('blade') || other('force')) && !other('spell'))
    add(
      0.49,
      who +
        ' can phase through a direct hit. ' +
        them +
        ' needs a way to attack without making physical contact.'
    )
  if (other('fireRisk') && (own('fire') || (time && own('tactician'))))
    add(0.82, who + ' can use fire to break ' + them + '’s concentration before an attack takes hold.')
  let prepDetail = preparation[c.id]
  if (other('symbiote')) {
    if (own('sonic')) add(1.18, who + ' can use a sustained sonic attack to separate the symbiote from its host.')
    else if (own('fire')) add(0.95, who + ' can force the symbiote to pull back from its host with intense heat.')
    else if (time && own('tech') && own('tactician')) {
      prepDetail = who + ' can prepare a sonic emitter to disrupt the bond between host and symbiote.'
      add(0.84 * time, prepDetail)
    }
  }
  if (own('freeze') && [187, 257, 296].includes(opp.id))
    add(0.93, who + ' can freeze ' + them + ' in one shape and take away the ability to squeeze free.')
  if (c.id === 289 && other('speedster') && !other('time'))
    add(0.87, 'Snart can set a cold field across a speedster’s approach instead of trying to hit a moving target.')
  if (c.id === 304 && [212, 253, 259].includes(opp.id))
    add(0.81, 'Caitlin can draw heat directly from ' + them + ' and use that energy to stay on the offensive.')
  if (c.id === 187 && opp.id === 257)
    add(0.65, 'Eel can flow through a gap in Reed’s grip. A tighter hold alone cannot keep him contained.')
  if (c.id === 260 && other('brawler') && other('force') && opp.stats[4] <= 6)
    add(0.21, 'Ben’s boxing footwork lets him step inside a wide swing and land a short, accurate counter.')
  if (c.id === 269 && other('tech') && !other('cosmic'))
    add(0.57, 'Kitty can pass through the casing and disrupt the circuitry inside it.')
  if (c.id === 266 && other('ranged') && !other('fast'))
    add(0.39, 'Kurt can teleport behind a shooter before the next shot lines up.')
  if (c.id === 258 && !other('radar') && !other('mind') && !other('cosmic') && !other('warp'))
    add(0.29, 'Sue can hide herself while projecting a second, invisible barrier behind ' + them + '.')
  if (c.id === 262 && opp.id === 12)
    add(0.72, 'The suit’s earlier bond with Peter lets Eddie ambush him without setting off his spider-sense.')
  if (own('matter') && other('brawler') && !other('cosmic'))
    add(
      0.52,
      who +
        ' can alter the material around ' +
        them +
        ' to contain a charge. More muscle will not help if there is nowhere to plant a foot.'
    )
  if (own('rage') && other('brawler') && c.id === 40)
    add(
      0.19,
      who + ' can turn a long exchange of heavy blows into a strength advantage as the fight escalates.'
    )
  if (own('ranged') && other('blade') && !other('fast'))
    add(0.36, who + ' can keep pressure on ' + them + ' while staying out of reach of the blades.')
  if (own('shield') && other('ranged'))
    add(
      0.36,
      who + ' can intercept incoming projectiles with a barrier. ' + them + ' needs a second angle of attack.'
    )
  if (own('mind') && !other('mind') && !other('machine') && !other('cosmic') && !other('spell'))
    add(
      0.47,
      who + ' can attack the mind directly. Physical resilience alone will not keep ' + them + ' safe.'
    )
  if (own('bind') && other('heal'))
    add(0.31, 'Restraint gives ' + who + ' a way to win without having to outrun ' + them + '’s healing.')
  if (own('portals') && other('adapt') && !other('portals'))
    add(0.61, who + ' can remove ' + them + ' from the arena before adaptation becomes decisive.')
  if (own('speedster') && !other('time') && !other('warp') && !other('cosmic') && !other('mind'))
    add(0.5, who + ' can cross the gap before ' + them + ' completes an opening attack.')
  if (own('fast') && other('glass') && !time)
    add(0.48, who + ' can cross the distance before ' + them + ' establishes a defense.')
  if (own('sonic') && (other('radar') || other('voice')))
    add(1.13, who + '’s sonic attack can disrupt the concentration ' + them + ' depends on.')
  if (c.id === 68 && other('mutant'))
    add(0.43, who + ' can identify a repeated mutant attack and adjust defenses during the exchange.')
  if (own('drain') && other('brawler') && !other('machine') && !other('cosmic'))
    add(0.48, 'A charge by ' + them + ' puts ' + who + ' within reach. ' + c.edge)
  if (own('hacker') && other('tech') && !other('hacker'))
    add(0.27, who + ' can attack the systems running ' + them + '’s equipment.')
  if (own('emp') && other('tech'))
    add(0.28, 'An electrical disruption gives ' + who + ' a chance to interrupt ' + them + '’s equipment.')
  if (own('fly') && !other('fly') && !other('energy') && !other('warp') && !other('mind') && opp.stats[1] < 7)
    add(0.23, who + ' can attack from above and make ' + them + ' fight for every opening.')
  if (own('radar') && other('sneak'))
    add(0.41, who + ' can track movement by sound, even if ' + them + ' drops out of sight.')
  if (own('warp') && !other('warp') && !other('cosmic'))
    add(
      0.54,
      who +
        ' can change the conditions of the fight itself. A conventional defense gives ' +
        them +
        ' little protection.'
    )
  if (own('force') && opp.stats[2] <= 5 && !other('phase') && !other('dodge'))
    add(0.28, who + ' needs only one clean impact to overwhelm ' + them + '’s physical defenses.')
  // Keeping one's balance or changing direction in a tight space can matter
  // even against someone who can move faster in a straight line.
  if (
    c.stats[6] >= 9 &&
    c.stats[6] - opp.stats[6] >= 2 &&
    (other('blade') || other('brawler')) &&
    !other('cosmic') &&
    !other('warp') &&
    c.stats[1] + 2 >= opp.stats[1]
  )
    add(0.16, who + ' can change direction at close range and make ' + them + ' overcommit to a strike.')
  if (c.id === 235 && (other('brawler') || other('force')) && !other('energy'))
    add(0.48, 'Rocket’s belt can redirect the energy of a hard hit into a stronger shield.')
  if (c.id === 201 && other('machine'))
    add(0.25, 'Miles can deliver a bioelectric shock on contact and disrupt a mechanical opponent.')
  if (c.id === 218 && !other('portals') && !other('warp') && !other('cosmic') && !other('speedster'))
    add(0.37, 'Manifold can send a rival off the field by bringing a distant location within arm’s reach.')
  if (c.id === 230 && other('fighter') && !other('machine') && !other('speedster'))
    add(0.26, 'Cassandra reads changes in posture as a fighter commits to an attack.')
  if (c.id === 250 && (other('tech') || other('weapon') || other('ranged')) && !other('cosmic'))
    add(
      0.19,
      'Felicia can nudge the odds toward a jammed weapon or a malfunction at the worst possible moment.'
    )
  if (c.id === 256 && !other('machine') && !other('cosmic') && other('brawler'))
    add(0.2, 'Panic at close range can turn Man-Thing’s touch into a burn.')
  if (c.id === 311 && other('fighter') && !other('machine') && opp.stats[1] <= 6)
    add(0.42, 'Once Taskmaster has seen a combination, he can recognize its first move and counter the last.')
  // The core is green Kryptonite from this Earth. Do not assume that it
  // works on every Kryptonian from a different Earth, such as Superboy-Prime.
  if (c.id === 332 && [1, 31, 137, 143, 334].includes(opp.id))
    add(2.3, 'Metallo can open his chest plate and expose ' + them + ' to green Kryptonite at close range.')
  if (c.id === 314 && other('brawler') && !other('radar') && !other('mind') && !other('cosmic'))
    add(0.33, 'A charge at a projected target buys Mysterio time to lead his pursuer into a trap.')
  // Changing size can defeat a suit or a grapple. It gives much less
  // protection from a room-wide attack or an opponent who can also shrink.
  if (c.id === 383 && other('tech') && !other('cosmic') && ![263, 264, 357, 231].includes(opp.id))
    add(0.48, 'Ray can slip inside a housing and pull a contact loose at full weight before the casing opens.')
  if (c.id === 357 && other('brawler') && !other('fast') && !other('energy'))
    add(0.36, 'Hank can shrink out of a hold and regain his size behind an opponent who is still reaching for him.')
  if (c.id === 364 && other('fighter') && !other('machine') && !other('mind') && opp.stats[4] > c.stats[4])
    add(0.42, 'At close range David can borrow the technique behind a move, though he still has to supply the muscle.')
  if (c.id === 367 && other('sneak'))
    add(0.44, 'Cindy’s Silk-Sense gives her a chance to dodge an ambush without seeing her attacker.')
  if (c.id === 362 && other('sneak'))
    add(0.36, 'Bradley can scan beyond visible light for a target trying to disappear into the shadows.')
  if (c.id === 368 && other('weapon') && !other('cosmic'))
    add(0.36, 'A grip that slips or a shot that glances off a buckle can turn a clean hit into a near miss for Domino.')
  if (c.id === 355 && other('machine'))
    add(-0.45, 'Wyndham cannot redirect a machine’s evolution the way he can change living tissue.')
  if (c.id === 397 && other('machine'))
    add(-0.58, 'Tetch’s control circuits need a brain that responds to his signals.')
  situational = time > 0
  if (time && c.id === 351 && !other('warp') && !other('cosmic'))
    add(0.82 * time, prepDetail)
  if (time && c.id === 353 && other('tech')) {
    prepDetail = 'With time to study how the equipment works, Lunella can build a decoy that sends back a false signal.'
    add(0.69 * time, prepDetail)
  }
  if (time && c.id === 376 && (other('tech') || other('energy')))
    add(0.71 * time, prepDetail)
  if (time && c.id === 380 && !other('cosmic') && !other('warp'))
    add(0.93 * time, prepDetail)
  if (time && c.id === 359 && !other('warp') && opp.id !== 368)
    add(0.67 * time, prepDetail)
  if (time && c.id === 316 && !other('cosmic') && !other('warp'))
    add(0.78 * time, 'Sterns can program his Humanoid to cut off the escape route his opponent is most likely to take.')
  if (time && c.id === 335 && !other('cosmic') && !other('machine') && !other('warp'))
    add(0.61 * time, 'Waller can use the dossier to plan a confrontation where her target has a reason to surrender.')
  if (time && c.id === 257 && !other('cosmic') && !other('warp'))
    add(0.92 * time, opp.id === 187
      ? 'Given lab time, Reed can design a cooling trap to hold Plastic Man in one shape.'
      : 'Reed can test ways to contain ' + them + ' in the Baxter Building lab before the encounter.')
  if (time && c.id === 214 && !other('cosmic'))
    add(0.66 * time, 'Forge can design a device for this specific fight and test it before the encounter.')
  if (own('tactician') && time) {
    const gear = own('tech') || own('spell') || own('scholar')
    add(
      (gear ? 1.12 : 0.65) * time,
      prepDetail || who +
        ' can study ' +
        them +
        '’s limitations in advance and prepare ' +
        (gear ? 'a tailored countermeasure.' : 'a trap for the opening exchange.')
    )
  } else if (time && own('tech')) {
    add(
      0.51 * time,
      prepDetail || 'Preparation gives ' + who + ' a chance to adapt existing technology to this particular opponent.'
    )
  }
  if (time && own('adapt') && (own('tech') || own('machine')))
    add(0.38 * time, who + ' gets a head start on adapting to ' + them + '’s abilities.')
  if (time && other('kryptonian') && [11, 43, 44].includes(c.id))
    add(
      4.02 * time,
      'With enough research, ' +
        who +
        ' can set up a red-sun trap. Catching ' +
        them +
        ' in it is the hard part.'
    )
  if (time && c.id === 54 && opp.id === 2)
    add(1.42 * time, 'Apocalypse can reinforce his Celestial armor specifically against an Asgardian attack.')
  if (time && c.id === 26 && opp.id === 40)
    add(
      0.86 * time,
      'Stark can bring specialized Hulkbuster equipment instead of relying on his regular suit.'
    )
  if (time && c.id === 51 && opp.id === 52)
    add(
      0.74 * time,
      'With time to map Ultron’s network, Brainiac can isolate one body and cut off its replacements.'
    )
  situational = false
  if (!time && own('fast') && other('tactician'))
    add(0.28, 'No warning gives ' + who + ' the first move before ' + them + ' can prepare a countermeasure.')
  if (c.id === 89 && !other('cosmic') && (other('fighter') || other('brawler')))
    add(
      0.45,
      'Amazo can add ' +
        them +
        '’s physical gifts to a set of copied League powers. A contest of brute force only gives the android more options.'
    )
  if (c.id === 131 && (other('fast') || other('speedster')) && !other('time'))
    add(
      0.47,
      'Zoom speeds up his own timeline. Matching his running speed alone leaves ' +
        them +
        ' exposed to the next blow.'
    )
  if (c.id === 160 && other('metal') && !other('cosmic'))
    add(-1.23, 'Proteus risks losing his host if he comes into contact with metal.')
  if (c.id === 91 && other('absorb') && other('energy'))
    add(-0.45, 'A feedback loop could overload the quantum field and throw Captain Atom out of the fight.')
  situational = true
  if (arena === 'ocean') {
    if (c.id === 15 && opp.id === 188)
      add(
        0.96,
        'Arthur can track Namor through the life in the surrounding water and time a trident strike as he dives.'
      )
    if (own('aquatic'))
      add(2.1, 'The open ocean lets ' + who + ' maneuver and attack from below, using the water as cover.')
    if (c.id === 259)
      add(-0.33, 'A dive below the surface could smother Johnny’s flames and keep him from taking off again.')
    if (c.id === 319) add(-0.76, 'Seawater clumps Sandman’s grains together and slows his changes of shape.')
    if (c.id === 341) add(-1.25, 'The deep seabed puts the stone Terra needs for flight and cover out of reach.')
    if (c.id === 339) add(-0.91, 'A plunge into salt water risks shorting out Livewire’s electrical form.')
    if (c.id === 400)
      add(0.65, 'Tora can freeze the surface under her feet and raise fresh cover from the water around her.')
    if (own('storm'))
      add(0.48, who + ' can turn strong winds over the ocean into a weapon in the skies and on the surface.')
    if (
      !own('fly') &&
      !own('aquatic') &&
      !own('portals') &&
      !own('warp') &&
      !own('cosmic') &&
      c.id !== 400 &&
      !own('speedster')
    )
      add(-0.55, who + ' loses solid footing in open water.')
  }
  if (arena === 'city') {
    if (c.id === 266) add(0.39, 'Kurt can use a rooftop as a new launch point between short jumps.')
    if (c.id === 276) add(0.34, 'A city gives Rocket spare parts for a field repair or a second weapon.')
    if (c.id === 366) add(0.49, 'Jessica can climb a sheer wall and glide off the roof to strike from above.')
    if (c.id === 395) add(0.33, 'Stephanie can anchor a grappling line above street level and lift herself out of reach.')
    if (own('sneak')) add(0.4, who + ' can use alleys and rooftops to hide the angle of the next attack.')
    if (own('magnet')) add(0.85, 'Steel beams and metal debris put an arsenal within ' + who + '’s reach.')
    if (own('hacker')) add(0.28, who + ' has a city’s worth of electronics to use.')
    if ([317, 339].includes(c.id))
      add(0.68, who + ' can draw a fresh charge directly from the city’s power grid.')
    if ([12, 201, 221, 307, 323, 367].includes(c.id))
      add(0.73, 'Buildings give ' + who + ' anchors to redirect a swing and attack from unexpected angles.')
  }
  return notes
}

// Close or unusually asymmetric pairings get specific editorial reasoning.
// The third entry is the strength adjustment for the named side.
const cases = {
  '38-181': [
    38,
    0.16,
    'Vision can turn intangible to slip through the vortex, then increase his density before Red Tornado can redirect the wind.',
  ],
  '15-188': [
    188,
    0.06,
    'Namor can climb out of trident range and dive back at Arthur from above. On dry ground, Aquaman has fewer ways to close that gap.',
  ],
  '12-225': [
    225,
    0.08,
    'Virgil can charge the surfaces Peter needs for a landing. Spider-sense can warn of the shock, but it cannot create a safe foothold.',
  ],
  '17-18': [
    17,
    0.07,
    'Oliver can cut off a line of fire with a net arrow. Clint needs to change his angle before Oliver reaches for a second shaft.',
  ],
  '1-190': [
    1,
    0.13,
    'Clark can change direction in flight between bursts of atomic vision. Marcus needs to catch him in a straight contest of strength.',
  ],
  '11-16': [
    16,
    0.11,
    'Vibranium takes the sting out of Bruce’s opening strikes. T’Challa can close the distance before Batman chooses the right tool.',
  ],
  '210-236': [
    210,
    0.09,
    'Riri can challenge the systems that guide the hammer. John needs to cut the distance before she can interfere with his armor.',
  ],
  '62-77': [
    62,
    0.18,
    'Lucifer can give raw creation a new shape. The original Beyonder already operates beyond the universe they are fighting over, giving him a chance to change its terms first.',
  ],
  '78-82': [
    78,
    0.09,
    'The Tribunal can intervene across universes. This Eternity speaks for one universe, which puts his whole domain inside the Tribunal’s jurisdiction.',
  ],
  '77-79': [
    77,
    0.11,
    'Michael supplies the raw power of creation. Lucifer is better at choosing what that power becomes once Michael releases it.',
  ],
  '83-198': [
    198,
    0.15,
    'At the end of Death Metal, the Darkest Knight can cut Perpetua off from the energy that sustains her. The longer she has to fight on her reserves, the more that matters.',
  ],
  '60-86': [
    86,
    0.17,
    'Adult Franklin can move an opponent out of the fight by folding space. That gives him a way past Galactus’s ability to feed on a direct blast.',
  ],
  '1-87': [
    87,
    0.15,
    'Prime can match Clark in flight and keep fighting after extraordinary punishment. Clark’s best escape is a change in sunlight, hard to arrange without warning.',
  ],
  '1-109': [
    109,
    0.1,
    'Alpheus can strand Superman in another reality. Clark once reached the Forge after flying through a string of suns, a boost he lacks here.',
  ],
  '30-85': [
    30,
    0.08,
    'Both sorcerers can build wards in a hurry. Strange has a second route through the astral plane if the Helmet of Fate shuts down his opening spell.',
  ],
  '13-129': [
    13,
    0.09,
    'Wally can change the pace by lending or taking speed. Thawne’s connection to a different force makes that a dangerous opening gambit.',
  ],
  '13-131': [
    13,
    0.07,
    'Hunter changes his personal clock. Wally’s best answer is to phase through the first strike and use the moment Hunter reappears to counter.',
  ],
  '13-137': [
    13,
    0.31,
    'Wally can bleed off the momentum of a charge. Zod has to catch him with a wide sweep of heat vision before he reaches striking distance.',
  ],
  '6-166': [
    6,
    0.2,
    'Magneto has trained against Xavier’s telepathy. Even a brief delay gives him a chance to knock Charles off balance with a magnetic pulse.',
  ],
  '40-192': [
    40,
    0.23,
    'Ross heats up under pressure. If Bruce can force a long exchange, his growing strength matters just as the Red Hulk starts to overheat.',
  ],
  '2-136': [
    2,
    0.15,
    'Jane can steer her hammer around a block. The Odinson has fought with Mjolnir for centuries and knows how to press the attack while it returns.',
  ],
  '7-117': [
    7,
    0.1,
    'Sinestro attacks through fear. John can use several interlocking constructs to keep a second line of defense after the first breaks.',
  ],
  '1-199': [
    1,
    0.13,
    'Icon can meet Clark in the air. Superman’s advantage is a quicker change of direction as Icon lines up an energy blast.',
  ],
  '80-86': [
    80,
    0.15,
    'Owen can take an energy surge and send it somewhere else. Franklin has to isolate him before he can redirect the energy holding a new reality together.',
  ],
  '1-2': [
    1,
    0.43,
    'Superman can reach Thor between hammer throws. His speed gives him the first clean opening, though one enchanted strike from Mjolnir could turn the fight.',
  ],
  '1-3': [
    1,
    0.02,
    'Clark has the speed to keep this at range. Diana’s most dangerous opening is getting the lasso around him before he can break contact.',
  ],
  '1-11': [
    1,
    0,
    'Batman has little time to react to a high-speed disarm. Clark can take away the utility belt before Bruce can reach for it.',
  ],
  '1-12': [
    1,
    0.02,
    'Spider-sense may warn Peter of the first blow. Superman can keep up with every dodge and tear through ordinary webbing.',
  ],
  '1-40': [
    1,
    0.13,
    'Superman can carry the fight off the ground and end it early. Trading punches on the ground would give Hulk time to get angrier.',
  ],
  '1-53': [
    1,
    0.07,
    'Superman’s best chance is to take Doomsday out of the arena. Fighting blow for blow plays directly to Doomsday’s strengths.',
  ],
  '1-58': [
    58,
    0.31,
    'The Surfer can manipulate the solar energy behind Superman’s strength. That gives him a path to victory without testing Clark’s chin.',
  ],
  '2-40': [
    2,
    0.06,
    'Thor can keep Hulk at hammer range and use a storm to limit his approach. A prolonged clinch would take away both advantages.',
  ],
  '2-39': [
    2,
    0.15,
    'Both can call down lightning. Thor can use Mjolnir to control the exchange and his experience to turn an opening into a decisive grapple.',
  ],
  '2-54': [
    2,
    0.05,
    'A fully experienced Thor can use the weather and Mjolnir to keep Apocalypse off balance while he looks for a gap in the armor.',
  ],
  '3-4': [
    3,
    0.1,
    'Diana’s speed gives her a chance to close before Storm builds a sustained weather front. A wide field of lightning is Storm’s best way to buy time.',
  ],
  '5-6': [
    6,
    0.18,
    'Magneto can strike from above the vines and move metal without touching Ivy. Airborne toxins could still slip past an ordinary magnetic barrier.',
  ],
  '6-8': [
    6,
    0.65,
    'Logan’s adamantium is the decisive liability. Magneto can pin his skeleton in place without having to overcome his healing factor.',
  ],
  '7-58': [
    58,
    0.16,
    'John Stewart can design a containment field on the fly. The Surfer’s command of energy gives him several ways to attack that field from within.',
  ],
  '8-12': [
    12,
    0.27,
    'Spider-sense and webs let Peter keep the claws at a distance. If Logan gets a hold of him, the fight changes immediately.',
  ],
  '11-14': [
    14,
    0.18,
    'Steve’s endurance and shield give him the edge in a sudden encounter. Bruce’s best chance is to draw a shield throw and disable it.',
  ],
  '11-20': [
    11,
    0.53,
    'Smoke alone will not fool radar sense. Batman’s sonic gear gives him a more promising way to interrupt Matt’s timing.',
  ],
  '11-43': [
    43,
    0.03,
    'The warsuit gives Lex the reach to fight from above. Bruce has to disable it before he can exploit his advantage in hand-to-hand combat.',
  ],
  '13-40': [
    13,
    0.21,
    'Wally can drain momentum faster than Hulk can build it. The danger is getting caught in the pressure wave from a thunderclap.',
  ],
  '36-57': [
    57,
    0.06,
    'The Spectre can challenge the spirit of a host directly. Whether divine authority extends to the full Phoenix Force is the biggest uncertainty.',
  ],
  '40-66': [
    66,
    0.04,
    'Sentry has options at the molecular level that Hulk cannot match. His ability to stay in control under pressure is the deciding question.',
  ],
  '51-52': [
    52,
    0.08,
    'Ultron’s armored frame is ready for a direct confrontation. Brainiac has a stronger case if he gets time to isolate the network first.',
  ],
  '55-56': [
    55,
    0.12,
    'Without the Infinity Gauntlet, Thanos has to survive the Omega Effect and close the distance. Darkseid can keep moving the fight out of reach.',
  ],
  '55-60': [
    60,
    0.15,
    'A normally fed Galactus can absorb an enormous energy attack. Darkseid has a better chance of deceiving him than overpowering him.',
  ],
  '57-59': [
    59,
    0.06,
    'The Anti-Monitor brings his own power to the fight. Without the help of Earth’s sorcerers, the Spectre has less freedom to match it.',
  ],
  '57-62': [
    62,
    0.18,
    'The original Beyonder can alter the rules of the confrontation from outside the multiverse. The Spectre’s authority to retaliate depends on his divine mandate.',
  ],
  '59-62': [
    62,
    0.12,
    'The original Beyonder can rewrite the reality in which an antimatter wave travels. The Anti-Monitor needs to act before that happens.',
  ],
}

const fallback = [
  (n, m) => n + ' can break ' + m + '’s guard in a direct exchange.',
  (n, m) => n + ' can act first and keep ' + m + ' from getting into position.',
  (n, m) => n + ' has a better chance of surviving the first exchange and wearing ' + m + ' down.',
  (n, m) => n + ' has a wider range of powers to bring to bear before ' + m + ' can respond.',
  (n, m) => n + ' has the combat training to punish a mistake in ' + m + '’s timing.',
  (n, m) => n + ' can adapt the plan as soon as ' + m + ' reveals a weakness.',
  (n, m) => n + ' can pivot out of reach and attack while ' + m + ' is still turning.',
]
function evaluate(a, b, scene) {
  const key = a.id + '-' + b.id
  const featuresA = factors(a, b, scene)
  const featuresB = factors(b, a, scene)
  const special = cases[key]
  if (special) {
    const [id, value, detail] = special
    ;(id === a.id ? featuresA : featuresB).push({ value, detail, custom: true })
  }
  const score = (c, items) => strengths[c.id] + items.reduce((s, x) => s + x.value, 0)
  const delta = score(a, featuresA) - score(b, featuresB)
  return { key, featuresA, featuresB, delta }
}
// Sign is relative to the first argument. Teams use the same signed margin
// as the solo verdict without disclosing individual forecasts to the client.
export function matchupScore(first, second, scene) {
  return first.id < second.id ? evaluate(first, second, scene).delta : -evaluate(second, first, scene).delta
}
export const marginLabel = (level) =>
  level < 0.35 ? 'Narrow edge' : level < 1.65 ? 'Favored' : 'Strong favorite'
export function forecast(first, second, scene) {
  const [a, b] = first.id < second.id ? [first, second] : [second, first]
  const { key, featuresA, featuresB, delta } = evaluate(a, b, scene)
  const [winner, loser, our, their] = delta >= 0 ? [a, b, featuresA, featuresB] : [b, a, featuresB, featuresA]
  const top = (mods) => mods.filter((m) => m.value > 0).sort((a, b) => b.value - a.value)[0]
  const custom = our.find((n) => n.custom)
  const lead = top(our)
  const decisive = our.find((n) => n.value > 0 && n.value >= Math.abs(delta) && !n.custom)
  const explanation = (
    custom && scene.prep === 'none' && scene.arena === 'neutral' ? custom : decisive || lead || custom
  )?.detail
  const edge = winner.stats.map((v, i) => v - loser.stats[i])
  const best = edge.indexOf(Math.max(...edge))
  const why =
    explanation ||
    (Math.max(...edge) > 0 ? fallback[best](winner.name, loser.name) + ' ' + winner.edge : winner.edge)
  const counter = top(their.filter((n) => !n.custom))?.detail || loser.edge
  const path = tactics.get(winner.id + '-' + loser.id)
  const reply = tactics.get(loser.id + '-' + winner.id)
  const condition = path && top(our.filter((entry) => entry.situational))
  const reason = path ? path + (condition ? ' ' + condition.detail : '') : why
  const level = Math.abs(delta)
  return {
    winner: winner.id,
    margin: marginLabel(level),
    reason,
    counter: reply || counter,
    encounter: encounters[key] || null,
  }
}
