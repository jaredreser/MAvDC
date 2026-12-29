import { strengths } from './strengths.js'
import { encounters } from './encounters.js'
import { tactics } from './tactics.js'

const has = (c, tag) => c.tags.includes(tag)
const plans = { none: 0, week: 0.68, year: 1 }
// Each idea uses the entrant's own tools. These explanations share the
// standard planning bonus with other inventors, with no extra points for fame.
const preparation = {
  351: 'The Maker can build a replica of his opponent in the lab and try out his weapons on it first.',
  352: 'Supremor can go through generations of Kree battle plans before picking one. Some of the generals who drew them up are part of him now.',
  353: 'Lunella has time to build a replica of her favorite gadget and rig the copy to blow.',
  354: 'If Valeria knows where the first hit is coming from, she can send most of her belt’s power to that part of the shield.',
  355: 'Wyndham has time to teach his armor how to repair the kind of damage he’s expecting.',
  356: 'The Grandmaster has time to find out what kind of bet his opponent can’t resist.',
  357: 'Hank can scout the place at ant size and pick out a good spot to grow back.',
  358: 'The Stranger likes to collect specimens. He’s had time to build a cage for this one.',
  359: 'The Mad Thinker can time a second trap for the instant his opponent escapes the first one.',
  360: 'Nathaniel can check records from alternate histories for versions of this encounter that went badly.',
  361: 'Wittman can set up two gravity discs so one pulls up and the other pulls down.',
  362: 'Bradley has time to study the little movements that give away a punch. His eyes can pick them out from across the room.',
  363: 'Sage can play out several versions of the fight in her head at once and see where she gets into trouble.',
  364: 'David has time to pick out a move from one of the thousands of people he’s learned from.',
  365: 'Alyssa can work out how much force it would take to break out of a set of restraints and build a stronger set.',
  376: 'Querl can tune his force field belt for the first hit without using up the whole charge.',
  377: 'Krona can look back through time for a fight his opponent lost and see how it happened.',
  378: 'Ganthet has time to plan a maze of green walls with a very small room at the end.',
  379: 'Vril can find out what his opponent would rush to protect, then send a decoy there.',
  380: 'Veidt has time to plant clues that lead his opponent to exactly the wrong place.',
  381: 'Alexander can work out where to put a gate so the first charge ends in another dimension.',
  382: 'Sivana can test the range and spread of his ray weapons against a moving target.',
  383: 'Ray can practice the timing on a punch that lands with his full weight while he’s still tiny.',
  384: 'Ivo can borrow a trick from Amazo and set a sensor to warn him the moment a power kicks in.',
  385: 'Morrow can look ahead for the right invention and work out how to build it with parts available today.',
  386: 'Somewhere in Rip’s files there’s probably an account of a fight like this one. Now he’s got time to look it up.',
  387: 'Magnus can build a set of cuffs with a mind of their own. Try to slip out and they’ll tighten up.',
  388: 'Caulder knows how to make a mechanical knee bend. With a little time he could build a brace that does the opposite.',
  389: 'DeVoe can fit a fake shell over his Thinking Cap. Knock it off and the real thing is still there.',
  390: 'Ted can program the Bug to fly by with a cable dangling just where he’ll need a lift.',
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
      who + ' can hold ' + them + ' in place by pulling on the metal alone.'
    )
  if (own('spell') && other('magicRisk'))
    add(
      0.34,
      them + ' can shrug off a lot of punches. The magic ' + who + ' brings to this fight is a different problem.'
    )
  // Energy control cannot soak up a change to the timeline or laws of physics.
  if (own('absorb') && other('energy') && !other('warp'))
    add(
      0.37,
      'If ' + them + ' opens fire, ' + who + ' can put some of that energy to use. Firing again could make things worse.'
    )
  if (own('machine') && (other('poison') || other('drain') || other('mind')))
    add(
      0.83,
      other('poison')
        ? 'A dose of poison that would put a person out cold may do very little to ' + who + '’s machinery.'
        : other('mind')
          ? them + ' would have to get inside a mind that runs at least partly on circuitry.'
          : 'There’s less life for ' + them + ' to drain from an opponent made largely of machinery.'
    )
  if (own('phase') && (other('brawler') || other('blade') || other('force')) && !other('spell'))
    add(
      0.49,
      who + ' can let a punch go right through. ' + them + ' has to wait for the split second when ' + who + ' turns solid to hit back.'
    )
  if (other('fireRisk') && (own('fire') || (time && own('tactician'))))
    add(0.82, who + ' can bring fire into the fight. Even a little flame can break ' + them + '’s concentration.')
  let prepDetail = preparation[c.id]
  if (other('symbiote')) {
    if (own('sonic')) add(1.18, who + ' can use sound to drive the symbiote off its host.')
    else if (own('fire')) add(0.95, who + ' can force the symbiote to pull back from its host with intense heat.')
    else if (time && own('tech') && own('tactician')) {
      prepDetail = who + ' has time to build a sonic weapon that could separate the symbiote from its host.'
      add(0.84 * time, prepDetail)
    }
  }
  if (own('freeze') && [187, 257, 296].includes(opp.id))
    add(0.93, who + ' can freeze ' + them + ' in one shape and take away the ability to squeeze free.')
  if (c.id === 289 && other('speedster') && !other('time'))
    add(0.87, 'Snart can freeze the whole path ahead of a speedster. That’s a much easier shot.')
  if (c.id === 304 && [212, 253, 259].includes(opp.id))
    add(0.81, 'Caitlin can draw heat directly from ' + them + ' and use that energy to stay on the offensive.')
  if (c.id === 187 && opp.id === 257)
    add(0.65, 'If Reed leaves so much as a finger’s width of space in that grip, Eel can slip through.')
  if (c.id === 260 && other('brawler') && other('force') && opp.stats[4] <= 6)
    add(0.21, 'Ben knows how to step inside a big swing and land a short hook.')
  if (c.id === 269 && other('tech') && !other('cosmic'))
    add(0.57, 'Kitty can reach right through the casing. Just passing a hand through the circuits can short them out.')
  if (c.id === 266 && other('ranged') && !other('fast'))
    add(0.39, 'By the time the second shot goes off, Kurt could be standing behind the shooter.')
  if (c.id === 258 && !other('radar') && !other('mind') && !other('cosmic') && !other('warp'))
    add(0.29, 'Sue can put an invisible wall right behind ' + them + '.')
  if (c.id === 262 && opp.id === 12)
    add(0.72, 'The suit’s earlier bond with Peter lets Eddie ambush him without setting off his spider-sense.')
  if (own('matter') && other('brawler') && !other('cosmic'))
    add(
      0.52,
      who + ' can change what ' + them + ' is standing on. It’s hard to throw a good punch with nothing solid underfoot.'
    )
  if (own('rage') && other('brawler') && c.id === 40)
    add(
      0.19,
      'Every hit makes the Hulk angrier. Stay in punching range long enough and ' + them + ' will be fighting a much stronger Hulk.'
    )
  if (own('ranged') && other('blade') && !other('fast'))
    add(0.36, who + ' can keep firing from well beyond the reach of ' + them + '’s blades.')
  if (own('shield') && other('ranged'))
    add(
      0.36,
      who + ' can block the first shot. ' + them + ' needs to get around the shield before trying again.'
    )
  if (own('mind') && !other('mind') && !other('machine') && !other('cosmic') && !other('spell'))
    add(
      0.47,
      who + ' can get into ' + them + '’s head before either of them has to throw a punch.'
    )
  if (own('bind') && other('heal'))
    add(0.31, who + ' can tie ' + them + ' up and wait. Healing doesn’t loosen the restraints.')
  if (own('portals') && other('adapt') && !other('portals'))
    add(0.61, who + ' can send ' + them + ' through a portal before there’s time to adapt.')
  if (own('speedster') && !other('time') && !other('warp') && !other('cosmic') && !other('mind'))
    add(0.5, who + ' could be across the arena and back before ' + them + ' finishes the first swing.')
  if (own('fast') && other('glass') && !time)
    add(0.48, who + ' can get to ' + them + ' before the defenses go up.')
  if (own('sonic') && (other('radar') || other('voice')))
    add(1.13, who + '’s sonic attack can disrupt the concentration ' + them + ' depends on.')
  if (c.id === 68 && other('mutant'))
    add(0.43, who + ' learns from every mutant attack. Trying the same thing twice may get you nowhere.')
  if (own('drain') && other('brawler') && !other('machine') && !other('cosmic'))
    add(0.48, 'A charge by ' + them + ' puts ' + who + ' within reach. ' + c.edge)
  if (own('hacker') && other('tech') && !other('hacker'))
    add(0.27, who + ' can attack the systems running ' + them + '’s equipment.')
  if (own('emp') && other('tech'))
    add(0.28, who + ' could knock out ' + them + '’s gear with an electrical pulse.')
  if (own('fly') && !other('fly') && !other('energy') && !other('warp') && !other('mind') && opp.stats[1] < 7)
    add(0.23, who + ' can fly out of reach and pick the moment to dive. ' + them + ' has to wait for that pass.')
  if (own('radar') && other('sneak'))
    add(0.41, who + ' can track movement by sound, even if ' + them + ' drops out of sight.')
  if (own('warp') && !other('warp') && !other('cosmic'))
    add(
      0.54,
      who + ' can rewrite the little piece of reality ' + them + ' is standing in. Finding cover won’t do much good.'
    )
  if (own('force') && opp.stats[2] <= 5 && !other('phase') && !other('dodge'))
    add(0.28, who + ' hits hard enough to put ' + them + ' down with one clean shot.')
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
    add(0.16, who + ' can sidestep at the last second and catch ' + them + ' off balance after a missed swing.')
  if (c.id === 235 && (other('brawler') || other('force')) && !other('energy'))
    add(0.48, 'Rocket’s belt can redirect the energy of a hard hit into a stronger shield.')
  if (c.id === 201 && other('machine'))
    add(0.25, 'Miles has a good chance of shorting out the machinery with a venom strike.')
  if (c.id === 218 && !other('portals') && !other('warp') && !other('cosmic') && !other('speedster'))
    add(0.37, 'Manifold can fold space so that one more step takes his opponent right out of the arena.')
  if (c.id === 230 && other('fighter') && !other('machine') && !other('speedster'))
    add(0.26, 'Cass can tell where a punch is going from the way the other fighter plants a foot.')
  if (c.id === 250 && (other('tech') || other('weapon') || other('ranged')) && !other('cosmic'))
    add(
      0.19,
      'Weapons have a habit of jamming just when they’re pointed at Felicia.'
    )
  if (c.id === 256 && !other('machine') && !other('cosmic') && other('brawler'))
    add(0.2, 'If you’re scared when Man-Thing touches you, you burn.')
  if (c.id === 311 && other('fighter') && !other('machine') && opp.stats[1] <= 6)
    add(0.42, 'Once Taskmaster has seen a combination, he can recognize its first move and counter the last.')
  // The core is green Kryptonite from this Earth. Do not assume that it
  // works on every Kryptonian from a different Earth, such as Superboy-Prime.
  if (c.id === 332 && [1, 31, 137, 143, 334].includes(opp.id))
    add(2.3, 'Metallo can open his chest plate and expose ' + them + ' to green Kryptonite at close range.')
  if (c.id === 314 && other('brawler') && !other('radar') && !other('mind') && !other('cosmic'))
    add(0.33, 'Mysterio can put an image of himself right where he wants someone to charge.')
  // Changing size can defeat a suit or a grapple. It gives much less
  // protection from a room-wide attack or an opponent who can also shrink.
  if (c.id === 383 && other('tech') && !other('cosmic') && ![263, 264, 357, 231].includes(opp.id))
    add(0.48, 'Ray can slip inside a piece of equipment and put his full weight on one little wire.')
  if (c.id === 357 && other('brawler') && !other('fast') && !other('energy'))
    add(0.36, 'Hank can shrink out of a hold and regain his size behind an opponent who is still reaching for him.')
  if (c.id === 364 && other('fighter') && !other('machine') && !other('mind') && opp.stats[4] > c.stats[4])
    add(0.42, 'Get too close to David and he can borrow your training. He’ll have to supply his own muscle.')
  if (c.id === 367 && other('sneak'))
    add(0.44, 'Cindy’s Silk-Sense gives her a chance to dodge an ambush without seeing her attacker.')
  if (c.id === 362 && other('sneak'))
    add(0.36, 'Bradley’s eyes pick up more than visible light. Hiding in the dark is a long shot.')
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
    add(0.61 * time, 'Give Amanda Waller a file on somebody and she’s likely to find a reason they’d take a deal.')
  if (time && c.id === 257 && !other('cosmic') && !other('warp'))
    add(0.92 * time, opp.id === 187
      ? 'Reed can build a trap cold enough to keep Plastic Man stuck in one shape.'
      : 'With a little time in his lab, Reed can build a cell specifically for ' + them + '.')
  if (time && c.id === 214 && !other('cosmic'))
    add(0.66 * time, 'Forge has time to invent a new weapon and find out if it works before he needs it.')
  if (own('tactician') && time) {
    const gear = own('tech') || own('spell') || own('scholar')
    add(
      (gear ? 1.12 : 0.65) * time,
      prepDetail || (gear
        ? who + ' has time to study ' + them + '’s favorite attack and test a defense against it.'
        : who + ' can study how ' + them + ' usually starts a fight and have a trap waiting.')
    )
  } else if (time && own('tech')) {
    add(
      0.51 * time,
      prepDetail || who + ' can rework the usual gear after a look at what ' + them + ' can do.'
    )
  }
  if (time && own('adapt') && (own('tech') || own('machine')))
    add(0.38 * time, who + ' can start adapting to ' + them + '’s powers before the fight even begins.')
  if (time && other('kryptonian') && [11, 43, 44].includes(c.id))
    add(
      4.02 * time,
      who + ' has time to rig up a red sun lamp. The trick is keeping ' + them + ' under it long enough to lose those powers.'
    )
  if (time && c.id === 54 && opp.id === 2)
    add(1.42 * time, 'Apocalypse knows what an enchanted Asgardian weapon can do to his armor. He’s got time to reinforce it.')
  if (time && c.id === 26 && opp.id === 40)
    add(
      0.86 * time,
      'Tony has time to get the Hulkbuster armor out of storage.'
    )
  if (time && c.id === 51 && opp.id === 52)
    add(
      0.74 * time,
      'With time to map Ultron’s network, Brainiac can isolate one body and cut off its replacements.'
    )
  situational = false
  if (!time && own('fast') && other('tactician'))
    add(0.28, who + ' is quick enough to get the first shot in. That leaves ' + them + ' very little time to come up with a plan.')
  if (c.id === 89 && !other('cosmic') && (other('fighter') || other('brawler')))
    add(
      0.45,
      'Amazo can copy ' + them + '’s strength and still use the powers it picked up from the Justice League.'
    )
  if (c.id === 131 && (other('fast') || other('speedster')) && !other('time'))
    add(
      0.47,
      'Time passes faster for Zoom. Even if ' + them + ' keeps up with him on foot, Hunter has longer to think about the next punch.'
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
        'In the ocean, Arthur can ask the local fish where Namor is coming from.'
      )
    if (own('aquatic'))
      add(2.1, who + ' can dive deep enough to disappear from view, then come straight up under ' + them + '.')
    if (c.id === 259)
      add(-0.33, 'A dive below the surface could smother Johnny’s flames and keep him from taking off again.')
    if (c.id === 319) add(-0.76, 'Seawater clumps Sandman’s grains together and slows his changes of shape.')
    if (c.id === 341) add(-1.25, 'The deep seabed puts the stone Terra needs for flight and cover out of reach.')
    if (c.id === 339) add(-0.91, 'A plunge into salt water risks shorting out Livewire’s electrical form.')
    if (c.id === 400)
      add(0.65, 'Tora can freeze the surface under her feet and raise fresh cover from the water around her.')
    if (own('storm'))
      add(0.48, who + ' can whip up a gale over open water. Bad news for anyone trying to swim or fly through it.')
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
    if (c.id === 266) add(0.39, 'Kurt can get across town in a few short jumps from rooftop to rooftop.')
    if (c.id === 276) add(0.34, 'A city gives Rocket spare parts for a field repair or a second weapon.')
    if (c.id === 366) add(0.49, 'Jessica can climb a sheer wall and glide off the roof to strike from above.')
    if (c.id === 395) add(0.33, 'Stephanie can anchor a grappling line above street level and lift herself out of reach.')
    if (own('sneak')) add(0.4, who + ' can duck down an alley and be on the roof before anyone thinks to look up.')
    if (own('magnet')) add(0.85, 'In a city, ' + who + ' can put every steel beam and parked car to work.')
    if (own('hacker')) add(0.28, who + ' has a city’s worth of electronics to use.')
    if ([317, 339].includes(c.id))
      add(0.68, who + ' can draw a fresh charge directly from the city’s power grid.')
    if ([12, 201, 221, 307, 323, 367].includes(c.id))
      add(0.73, 'Buildings give ' + who + ' plenty of places to anchor a web and swing in from above.')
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
    'Riri can try to jam the signal that calls John’s hammer back. John’s better off hanging on to it.',
  ],
  '62-77': [
    62,
    0.18,
    'Lucifer once shaped a universe out of the energy Michael released. The original Beyonder could change that universe from the outside while Lucifer was still working on it.',
  ],
  '78-82': [
    78,
    0.09,
    'In this version, Eternity is one universe. The Living Tribunal can pass judgment on that entire universe.',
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
    'Firing an energy blast at Galactus might just feed him. Franklin would be better off folding space and leaving him on the other side of the universe.',
  ],
  '1-87': [
    87,
    0.15,
    'It took two Supermen to fly Prime through a red sun and slow him down. Under a yellow sun, our money’s on Prime.',
  ],
  '1-109': [
    109,
    0.1,
    'Last time Clark hit the World Forger that hard, he’d just flown through a string of suns. Here the Forger can strand him in another reality before he gets a chance to recharge.',
  ],
  '30-85': [
    30,
    0.08,
    'Both sorcerers can build wards in a hurry. Strange has a second route through the astral plane if the Helmet of Fate shuts down his opening spell.',
  ],
  '13-129': [
    13,
    0.09,
    'Wally can steal speed from other runners. The catch with Thawne is that he draws on a Speed Force of his own.',
  ],
  '13-131': [
    13,
    0.07,
    'Zoom changes how fast time passes for him. Wally can let the first punch pass right through him while he works out the timing.',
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
    'When the two Hulks get mad, Bruce gets stronger and Ross gets hotter. Sooner or later Ross has to stop and cool off.',
  ],
  '2-136': [
    2,
    0.15,
    'Jane can make Mjolnir turn corners that would surprise even Thor. He’s had centuries of practice fighting with his bare hands while he waits for the hammer to come back.',
  ],
  '7-117': [
    7,
    0.1,
    'John was an architect. He can build a shield that stays up even if Sinestro punches a hole through the middle of it.',
  ],
  '1-199': [
    1,
    0.13,
    'Icon can keep up with Clark in a straight sprint. We’d give Superman the edge on the turn, particularly if Icon has to stop and aim.',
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
    'Clark can stay well out of reach and use his heat vision. If he comes in for a punch, Diana has a shot at getting the lasso around his wrist.',
  ],
  '1-11': [
    1,
    0,
    'Bruce has to get a hand to his utility belt. Clark could have the belt off him before he gets that far.',
  ],
  '1-12': [
    1,
    0.02,
    'Peter will feel the first punch coming. The trouble is finding a place to dodge that Superman can’t get to first.',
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
    'Clark stores energy from the sun in his cells. The Surfer can try to draw it out of him from a safe distance.',
  ],
  '2-40': [
    2,
    0.06,
    'We like Thor’s chances if he stays in the air and keeps throwing Mjolnir. If the Hulk gets a grip on his cape, we’re less sure.',
  ],
  '2-39': [
    2,
    0.15,
    'Thor knows a fair bit about redirecting lightning. Billy might regret calling for a bolt with Mjolnir that close.',
  ],
  '2-54': [
    2,
    0.05,
    'Thor learned the hard way how tough that Celestial armor is. This time around he’s got Mjolnir and a few more centuries of practice.',
  ],
  '3-4': [
    3,
    0.1,
    'Diana’s speed gives her a chance to close before Storm builds a sustained weather front. A wide field of lightning is Storm’s best way to buy time.',
  ],
  '5-6': [
    6,
    0.18,
    'Magneto can fly above the vines and pin Ivy down with a piece of scrap metal. He’ll want to stay upwind of the pollen.',
  ],
  '6-8': [
    6,
    0.65,
    'Logan has adamantium on every bone in his body. Magneto could hold him six inches off the ground all afternoon.',
  ],
  '7-58': [
    58,
    0.16,
    'John Stewart can design a containment field on the fly. The Surfer’s command of energy gives him several ways to attack that field from within.',
  ],
  '8-12': [
    12,
    0.27,
    'Logan can cut through webbing, so Peter has to stick his arms down separately and keep those claws pointed away from the webs.',
  ],
  '11-14': [
    14,
    0.18,
    'Steve’s endurance and shield give him the edge in a sudden encounter. Bruce’s best chance is to draw a shield throw and disable it.',
  ],
  '11-20': [
    11,
    0.53,
    'Matt could pick Bruce out of a smoke cloud by his heartbeat. A sonic blast from the utility belt would give him a lot more trouble.',
  ],
  '11-43': [
    43,
    0.03,
    'Lex can stay a few hundred feet up and fire away. Bruce needs a way to get that suit on the ground.',
  ],
  '13-40': [
    13,
    0.21,
    'Wally can drain momentum faster than Hulk can build it. The danger is getting caught in the pressure wave from a thunderclap.',
  ],
  '36-57': [
    57,
    0.06,
    'The Spectre can go after the soul of the host. It’s less clear what he could do to the Phoenix Force once it left the host behind.',
  ],
  '40-66': [
    66,
    0.04,
    'Bob managed to put himself back together after the Molecule Man tore him apart. Even the Hulk has a hard time keeping someone like that down.',
  ],
  '51-52': [
    52,
    0.08,
    'Brainiac might wreck the first body. We’d give him better odds if he had time to find out how many more Ultrons were waiting.',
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
    'The last time the Spectre held off the Anti-Monitor at the dawn of time, Earth’s sorcerers were helping him. This time he’s on his own.',
  ],
  '57-62': [
    62,
    0.18,
    'The original Beyonder could reach into the multiverse and change it. The question for the Spectre is whether his authority goes far enough to reach back.',
  ],
  '59-62': [
    62,
    0.12,
    'The Anti-Monitor can send a wave of antimatter through a universe. The original Beyonder can change what happens when it hits matter.',
  ],
}

const fallback = [
  (n, m) => n + ' has the strength to push right through ' + m + '’s guard.',
  (n, m) => n + ' can get to ' + m + ' before the first attack is ready.',
  (n, m) => n + ' can take more punishment than ' + m + '.',
  (n, m) => n + ' has more ways to get past ' + m + '’s defenses.',
  (n, m) => n + ' has more training to fall back on if ' + m + ' gets close.',
  (n, m) => n + ' has a good chance of figuring out what works against ' + m + ' on the fly.',
  (n, m) => n + ' can dodge a swing and hit back while ' + m + ' is still turning.',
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
