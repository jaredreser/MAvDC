// Era-specific whole-team assessments. Scores are editorial, in teamAxes order.
// faces only connects the profile to existing portraits. It never enters the model.
// The retired 1001–1020 ballot keys identify four-person exhibition lineups.
export const teamData = [
  {
    id: 2001,
    slug: 'justice-league',
    name: 'Justice League',
    publisher: 'DC',
    palette: ['#163B8D', '#FFE043', '#EF263A'],
    era: 'Morrison’s JLA · 1997',
    faces: [1, 3, 11, 13, 15, 37],
    stats: [10, 9, 9, 8, 10, 10],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 2,
    },
    attacks: ['rush', 'mind', 'breach'],
    risks: ['arcane', 'trap'],
    gamePlan:
      'Wally West can move first while J’onn links the seven telepathically. That lets Superman and Diana hit the same opening before it closes.',
    setup: 'Batman can plan around a target’s weakness and assign Kyle and Wally to protect the first move.',
    scope:
      'Superman, Wonder Woman and Batman fight alongside Aquaman, Martian Manhunter, Wally West’s Flash and Kyle Rayner’s Green Lantern.',
    feat: 'The Hyperclan beat the League in separate fights. Batman exposed their Martian weakness, and the League turned fire against an invasion force.',
    limit: 'Split them up early and Batman may have a solution he can’t get to his teammates in time.',
    reading: 'JLA (1997) #1–4, New World Order',
    links: [
      {
        label: 'DC · New World Order',
        url: 'https://www.dc.com/graphic-novels/jla-1997/jla-vol-1-new-world-order',
      },
      {
        label: 'Superman Homepage · JLA issue guide',
        url: 'https://www.supermanhomepage.com/comics/comics-index-lists/comics-jlalist-intro.php?topic=comics-jlalist-1997',
      },
    ],
    assessment:
      'J’onn can relay a discovery from Batman to the whole League, earning a 10 for teamwork. The seven have fewer reserves than the Avengers.',
  },
  {
    id: 2002,
    slug: 'avengers',
    name: 'Avengers',
    publisher: 'Marvel',
    palette: ['#A30928', '#FFFFFF', '#1647AC'],
    era: 'Avengers World · 2012–13',
    faces: [14, 26, 2, 40, 190, 32, 8, 203, 206, 212, 218, 12, 22, 18, 366],
    stats: [10, 9, 9, 10, 9, 10],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 0,
    },
    attacks: ['siege', 'breach', 'rush'],
    risks: ['mind', 'scatter'],
    gamePlan:
      'With Thor, Hulk and Hyperion holding the line, Manifold can deliver a second strike team behind it. Losing the first wave still leaves a dozen options.',
    setup:
      'Stark can equip several specialist squads, and Rogers can rehearse a rescue in case one gets cut off.',
    scope:
      'The first six to land on Mars are Captain America, Iron Man, Thor, Hulk, Black Widow and Hawkeye. Captain Universe, Hyperion, Captain Marvel, Smasher, Manifold, Falcon, Spider-Man, Spider-Woman, Wolverine, Shang-Chi, Sunspot and Cannonball bring the roster to 18.',
    feat: 'On Mars, Hyperion checked a mind-controlled Hulk while Spider-Man and Wolverine freed their teammates. Captain Universe destroyed Aleph and persuaded Ex Nihilo and Abyss to spare Earth.',
    limit:
      'Captain Universe acted on her own judgment, so even Captain America cannot count on a cosmic intervention on command.',
    reading: 'Avengers (2012) #1–3',
    links: [
      {
        label: 'Marvel collection',
        url: 'https://www.penguinrandomhouse.com/books/693822/avengers-by-jonathan-hickman-the-complete-collection-vol-1-by-jonathan-hickman/',
      },
      {
        label: 'SpiderFan · The Garden',
        url: 'https://spiderfan.org/review/comics/avengers_v5/003.html',
      },
    ],
    assessment:
      'The 18 Avengers earn a 10 for depth. They could lose the first six on Mars and still field two equally large rescue teams.',
  },
  {
    id: 2003,
    slug: 'titans',
    name: 'Titans',
    publisher: 'DC',
    palette: ['#36135E', '#FFE548', '#0DC7FD'],
    era: 'The New Teen Titans · 1984–85',
    faces: [19, 35, 25, 301, 284, 29],
    stats: [7, 7, 8, 6, 9, 7],
    terrain: {
      neutral: 0,
      city: 2,
      ocean: 0,
    },
    attacks: ['mind', 'breach'],
    risks: ['rush', 'scatter'],
    gamePlan:
      'Raven can carry teammates through danger while Nightwing directs two fronts. They win by pulling one opponent out of position.',
    setup: 'Cyborg can map an escape route so Nightwing can commit the team without leaving anyone behind.',
    scope:
      'Nightwing leads Starfire, Cyborg, Donna Troy as Wonder Girl, Changeling, Jericho and Raven. We count Raven acting freely, without Trigon controlling her.',
    feat: 'Trigon conquered Earth and turned Raven against her friends. The Titans fought to free both Raven and the planet, with help from Lilith and Arella.',
    limit:
      'Freeing Raven depended on her unique bond with Trigon. Against another sorcerer, the Titans have to find a different opening.',
    reading: 'The New Teen Titans (1984) #1–5, The Terror of Trigon',
    links: [
      {
        label: 'DC · The Terror of Trigon',
        url: 'https://www.dc.com/graphic-novels/the-new-teen-titans-1984/the-new-teen-titans-the-terror-of-trigon',
      },
      {
        label: 'DCU Guide · The Terror of Trigon finale',
        url: 'https://dcuguide.com/New_Teen_Titans_Vol._2_5',
      },
    ],
    assessment:
      'The Titans earn 9 for teamwork. They can coordinate a rescue even with their most powerful ally fighting against them.',
  },
  {
    id: 2004,
    slug: 'x-men',
    name: 'X-Men',
    publisher: 'Marvel',
    palette: ['#FFD42D', '#102D73', '#D40D30'],
    era: 'Blue and Gold · 1991',
    faces: [261, 8, 10, 267, 270, 4, 156, 268, 214],
    stats: [8, 8, 9, 9, 10, 9],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 1,
    },
    attacks: ['mind', 'siege'],
    risks: ['scatter', 'trap'],
    gamePlan:
      'Jean Grey can keep the two squads in contact while Storm and Iceman reshape the battlefield. Cyclops can then direct fire into the only clear lane.',
    setup:
      'Danger Room drills let the Blue and Gold teams practice swapping roles when an opponent shuts down one power.',
    scope:
      'Cyclops leads Wolverine, Rogue, Gambit, Beast and Betsy Braddock as Psylocke. Storm commands Jean Grey, Iceman, Colossus and Archangel, with Forge and Banshee joining the rescue.',
    feat: 'Storm’s squad infiltrated Asteroid M to rescue Professor X and the Blue team. Both groups escaped as Magneto held off a plasma cannon.',
    limit:
      'When the Blue team fell under enemy control, their rescuers had to fight friends as well as foes.',
    reading: 'X-Men (1991) #1–3',
    links: [
      {
        label: 'Marvel · Mutant Genesis',
        url: 'https://www.penguinrandomhouse.com/books/798745/x-men-blue-and-gold---mutant-genesis-omnibus-by-chris-claremont/9781302965365/',
      },
      {
        label: 'Inside Pulse · X-Men #3',
        url: 'https://insidepulse.com/2012/10/16/retro-review-x-men-3-by-chris-claremont-and-jim-lee/',
      },
    ],
    assessment:
      'Blue and Gold can trade command, flank an enemy and rescue each other. That gives the X-Men top marks for teamwork and a 9 for depth.',
  },
  {
    id: 2005,
    slug: 'justice-league-dark',
    name: 'Justice League Dark',
    publisher: 'DC',
    palette: ['#211633', '#ACEFD4', '#8747DE'],
    era: 'A Costly Trick of Magic · 2020',
    faces: [27, 165, 3, 167, 344],
    stats: [8, 8, 10, 7, 8, 10],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 0,
    },
    attacks: ['arcane', 'breach'],
    risks: ['rush', 'scatter'],
    gamePlan:
      'Diana buys the casters time. Zatanna and Fate can end a contest by binding or removing a foe who could take a punch from a god.',
    setup:
      'Constantine and Detective Chimp can identify the rule behind a curse and prepare a way around it.',
    scope:
      'Wonder Woman, Zatanna, Swamp Thing, Detective Chimp, Khalid Nassour as Doctor Fate and Man-Bat draw John Constantine into their war against the Otherkind.',
    feat: 'The Upside-Down Man overwhelmed Diana, Zatanna and Swamp Thing together. The team bought Zatanna another chance to work a spell against him.',
    limit: 'Their biggest spells demand time and sacrifice, which leaves an opening for a fast attack.',
    reading: 'Justice League Dark (2018) #25–28',
    links: [
      {
        label: 'DC · Justice League Dark #25',
        url: 'https://www.dc.com/comics/justice-league-dark-2018/justice-league-dark-25',
      },
      {
        label: 'DC · Justice League Dark #28',
        url: 'https://www.dc.com/comics/justice-league-dark-2018/justice-league-dark-28',
      },
    ],
    assessment:
      'The team earns 10 for control. Banishing a threat or breaking the spell that sustains it can end a fight even when Diana’s strongest blow fails.',
  },
  {
    id: 2006,
    slug: 'defenders',
    name: 'Defenders',
    publisher: 'Marvel',
    palette: ['#174079', '#FFE97B', '#E5402E'],
    era: 'Avengers–Defenders War · 1973',
    faces: [30, 40, 58, 188, 134, 18],
    stats: [10, 9, 9, 7, 7, 8],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 3,
    },
    attacks: ['arcane', 'siege'],
    risks: ['mind', 'trap'],
    gamePlan:
      'Hulk and Namor put opponents under direct pressure while Strange and the Surfer attack through entirely different defenses.',
    setup:
      'Strange can prepare wards and routes between battlefields, provided the others agree to follow the plan.',
    scope:
      'Doctor Strange coordinates Hulk, Silver Surfer, Namor, Valkyrie and Hawkeye on a worldwide search for the pieces of the Evil Eye.',
    feat: 'Hawkeye got away from Iron Man with one fragment. Strange secured another against Black Panther and Mantis, while Hulk kept Thor occupied.',
    limit:
      'Loki and Dormammu tricked both groups into fighting, and even a successful retrieval played into their hands.',
    reading: 'Defenders (1972) #8–11 and Avengers (1963) #115–118',
    links: [
      {
        label: 'The Virtues of Captain America · The crossover',
        url: 'https://thevirtuesofcaptainamerica.com/2019/05/06/avengers-116-118-and-defenders-10-11-october-december-1973/',
      },
      {
        label: 'ComicAttack · The Evil Eye',
        url: 'https://comicattack.net/yosc-avengdefendwar2/',
      },
    ],
    assessment:
      'Having both Hulk and the Surfer gives the Defenders a 10 for impact. Their habit of splitting up gives them a 7 for teamwork.',
  },
  {
    id: 2007,
    slug: 'legion-of-doom',
    name: 'Legion of Doom',
    publisher: 'DC',
    palette: ['#431872', '#AFFF92', '#05804D'],
    era: 'The Totality · 2018',
    faces: [43, 282, 288, 117, 155, 248],
    stats: [8, 7, 9, 7, 6, 10],
    terrain: {
      neutral: 0,
      city: 2,
      ocean: 1,
    },
    attacks: ['mind', 'trap'],
    risks: ['rush', 'scatter'],
    gamePlan:
      'Cheetah can keep a speedster busy while Grodd or Sinestro attacks the rest of the team through fear and misdirection.',
    setup: 'Luthor can plant a second threat that punishes anyone who rushes to stop the first.',
    scope:
      'Lex Luthor recruits the Joker, Gorilla Grodd, Sinestro, Cheetah and Black Manta to attack the Justice League on several fronts.',
    feat: 'Lex and the Joker slipped inside Superman and Martian Manhunter. Elsewhere, Cheetah and Black Manta forced Wonder Woman into an underwater fight.',
    limit:
      'With no time to plant a trap, the Legion loses the chance to choose where and how its rivals fight.',
    reading: 'Justice League (2018) #4–7, The Totality',
    links: [
      {
        label: 'DC · Sinister Stowaways',
        url: 'https://www.dc.com/blog/2018/07/16/first-look-justice-leagues-sinister-stowaways',
      },
      {
        label: 'DC · Justice League #7',
        url: 'https://www.dc.com/comics/justice-league-2018/justice-league-7',
      },
    ],
    assessment:
      'Luthor gets 10 for planning. His elaborate schemes can put each opponent in exactly the wrong place. Getting six villains to improvise together is much harder.',
  },
  {
    id: 2008,
    slug: 'cabal',
    name: 'Cabal',
    publisher: 'Marvel',
    palette: ['#104837', '#FFE686', '#A32BDB'],
    era: 'Norman Osborn’s Dark Reign · 2008–09',
    faces: [42, 44, 168, 50, 188],
    stats: [8, 8, 9, 6, 3, 10],
    terrain: {
      neutral: 0,
      city: 2,
      ocean: 1,
    },
    attacks: ['mind', 'arcane', 'trap'],
    risks: ['rush', 'scatter'],
    gamePlan:
      'Doom, Loki and Emma Frost can each win without trading blows. Trust is the scarce resource when their plans collide.',
    setup:
      'Doom can prepare proxies and Loki can conceal them, assuming everyone still wants the same outcome.',
    scope:
      'Norman Osborn draws Doctor Doom, Loki, Emma Frost, Namor and the Hood into a secret council. Each has a private agenda and a reason to play along.',
    feat: 'After the Skrull invasion, Osborn offered Doom the return of Latveria and proposed dividing power among the six. The alliance began with a threat in case any of them stepped out of line.',
    limit:
      'A bargain between rivals is fragile under fire, especially when one of them can profit from another’s defeat.',
    reading: 'Secret Invasion: Dark Reign (2008) #1 and Dark Reign: The Cabal (2009) #1',
    links: [
      {
        label: 'Comic Book Roundup · The Cabal',
        url: 'https://comicbookroundup.com/comic-books/reviews/marvel-comics/dark-reign-the-cabal/1',
      },
      {
        label: 'Nick Peron · The first meeting',
        url: 'https://www.nickperon.com/secret-invasion-2000s/secret-invasion-dark-reign-1',
      },
    ],
    assessment:
      'Three master planners can each devise a winning move. We give them a 3 for teamwork because each also has a reason to sabotage the others.',
  },
  {
    id: 2009,
    slug: 'birds-of-prey',
    name: 'Birds of Prey',
    publisher: 'DC',
    palette: ['#331650', '#FFF348', '#E21A46'],
    era: 'Megadeath · 2023–24',
    faces: [9, 230, 95, 45],
    stats: [6, 6, 6, 5, 9, 8],
    terrain: {
      neutral: 0,
      city: 3,
      ocean: -3,
    },
    attacks: ['breach', 'trap'],
    risks: ['siege', 'mind'],
    gamePlan:
      'Big Barda can draw heavy fire while Black Canary and Cassandra reach the target. That combination is strongest in close quarters.',
    setup: 'Dinah can turn a map of the site into a route that keeps the team out of an open firefight.',
    scope:
      'Black Canary recruits Cassandra Cain, Big Barda, Zealot and Harley Quinn for a rescue on Themyscira.',
    feat: 'Dinah’s team reached her sister Sin on the Amazons’ island. When the threat changed, the Birds joined the Amazons against Megaera.',
    limit:
      'Barda can trade blows with a god, but the others need cover against an enemy attacking from orbit.',
    reading: 'Birds of Prey (2023) #1–6, Megadeath',
    links: [
      {
        label: 'DC · Megadeath',
        url: 'https://www.dc.com/graphic-novels/birds-of-prey-2023/birds-of-prey-vol-1-megadeath',
      },
      {
        label: 'DC · Birds of Prey #5',
        url: 'https://www.dc.com/comics/birds-of-prey-2023/birds-of-prey-5',
      },
    ],
    assessment:
      'Getting a hostage off Themyscira takes exceptional coordination. The Birds earn 9 for teamwork, but Barda has no equally durable replacement.',
  },
  {
    id: 2010,
    slug: 'marvel-knights',
    name: 'Marvel Knights',
    publisher: 'Marvel',
    palette: ['#181821', '#FFFFFF', '#DF203A'],
    era: 'Daredevil’s street team · 2001',
    faces: [20, 22, 206, 279, 207],
    stats: [4, 5, 5, 5, 7, 7],
    terrain: {
      neutral: 0,
      city: 4,
      ocean: -8,
    },
    attacks: ['trap'],
    risks: ['siege', 'mind', 'arcane'],
    gamePlan:
      'Luke Cage can draw fire while Daredevil locates opponents and Dagger denies them cover. They need to get within striking distance.',
    setup: 'Surveillance gives Black Widow and Moon Knight time to isolate a target in a confined space.',
    scope:
      'Daredevil, Black Widow, Dagger and Shang-Chi team up with Moon Knight, who brings in Luke Cage to bolster their defenses.',
    feat: 'When Zaran attacked, the Knights fought on two fronts. Black Widow and Dagger faced a killer double of Nick Fury while the rest took on Zaran’s warriors.',
    limit: 'After their headquarters fell, Moon Knight decided to walk away from the team.',
    reading: 'Marvel Knights (2000) #11–15',
    links: [
      {
        label: 'Marvel · Defenders of the Streets',
        url: 'https://books.google.com/books/about/Marvel_Knights_By_Dixon_Barreto_Defender.html?id=fcxnDwAAQBAJ',
      },
      {
        label: 'Daredevil Resource · Issue guide',
        url: 'https://daredevil.dreamhosters.com/knights.htm',
      },
    ],
    assessment:
      'The Knights get a four-point boost on city streets, where cover brings opponents within reach. Open water takes most of their fighting positions away.',
  },
  {
    id: 2011,
    slug: 'green-lantern-corps',
    name: 'Green Lantern Corps',
    publisher: 'DC',
    palette: ['#005838', '#DDFFF2', '#50E86D'],
    era: 'Sinestro Corps War · 2007',
    faces: [346, 7, 348],
    stats: [9, 9, 8, 10, 9, 8],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 1,
    },
    attacks: ['scatter', 'siege'],
    risks: ['arcane', 'drain'],
    gamePlan:
      'Lanterns can rotate shield duty, divide the field and rescue trapped officers. Their depth comes from trained squads responding together.',
    setup:
      'Sector coordination lets the Corps bring more officers into position and layer containment fields before the opening strike.',
    scope:
      'The Corps fields the squads that can respond together to one crisis under officers such as Hal Jordan, John Stewart and Guy Gardner. We exclude the Guardians and the power of Ion.',
    feat: 'Hal and John helped lead the Corps to victory over the Yellow Lanterns. A ring can turn a defensive wall into a weapon without waiting for fresh equipment.',
    limit:
      'DC puts 7,200 officers across 3,600 sectors. We assume most are on patrol elsewhere when a fight breaks out.',
    reading: 'Green Lantern (2005) #21–25 and Green Lantern Corps (2006) #14–19',
    links: [
      {
        label: 'DC · Green Lantern Corps',
        url: 'https://www.dc.com/characters/green-lantern-corps',
      },
      {
        label: 'DC · Emerald Allies',
        url: 'https://www.dc.com/blog/2023/03/07/emerald-allies-hal-jordan-and-john-stewart-s-close-friendship',
      },
    ],
    assessment:
      'Coordinated squads give the Corps a 10 for depth. Most officers rely on the same technology, so disrupting the rings can neutralize several squads at once.',
  },
  {
    id: 2012,
    slug: 'annihilators',
    name: 'Annihilators',
    publisher: 'Marvel',
    palette: ['#35286B', '#FAE468', '#E52E33'],
    era: 'The Galador mission · 2011',
    faces: [58, 128, 72, 73, 74],
    stats: [10, 10, 9, 7, 8, 7],
    terrain: {
      neutral: 0,
      city: -1,
      ocean: 1,
    },
    attacks: ['siege', 'drain'],
    risks: ['mind', 'trap'],
    gamePlan:
      'Gladiator and Bill can fight at close range while the Surfer, Quasar and Ronan handle energy on a stellar scale. Almost every member can anchor a front.',
    setup:
      'Ikon can separate the rescue operation from the main attack so the heavy hitters can use their full range.',
    scope:
      'Silver Surfer, Beta Ray Bill, Gladiator, Quasar and Ronan the Accuser answer a call from Ikon, a Spaceknight of Galador. She joins the team in the field.',
    feat: 'When the Dire Wraiths’ dark sun threatened Galador’s star, the team crossed into Limbo to stop a stellar disaster while fighting Immortus’s forces.',
    limit:
      'These champions answer to different worlds, and it takes time to agree on how much force to use near civilians.',
    reading: 'Annihilators (2011) #1–4',
    links: [
      {
        label: 'Marvel collection',
        url: 'https://www.penguinrandomhouse.com/books/831070/guardians-of-the-galaxy-modern-era-epic-collection-annihilators-by-dan-abnett/',
      },
      {
        label: 'Major Spoilers · Galador',
        url: 'https://majorspoilers.substack.com/p/review-annihilators-4',
      },
    ],
    assessment:
      'Three front-line fighters can draw fire while Quasar shields the others. Their ability to fight through a stellar disaster earns 10 for defense as well as impact.',
  },
  {
    id: 2013,
    slug: 'outsiders',
    name: 'Outsiders',
    publisher: 'DC',
    palette: ['#172044', '#FFE354', '#17B8FB'],
    era: 'Batman and the Outsiders · 2019–20',
    faces: [226, 229, 230, 239, 11],
    stats: [5, 5, 6, 5, 8, 9],
    terrain: {
      neutral: 0,
      city: 4,
      ocean: -6,
    },
    attacks: ['machines', 'trap'],
    risks: ['siege', 'mind'],
    gamePlan:
      'Duke can spot an ambush while Black Lightning disrupts the field. Cassandra and Katana are most dangerous once they get close.',
    setup: 'Batman’s surveillance helps Jefferson choose an entrance the other side has left unguarded.',
    scope:
      'Black Lightning leads Katana, Cassandra Cain as Orphan and Duke Thomas as the Signal. Batman supplies intelligence and joins the operation when needed.',
    feat: 'The team took on the job of protecting Sofia Barrera from Ra’s al Ghul. Their mission grew into a race to destroy his weapon while Lady Shiva courted two of their own.',
    limit:
      'The other operatives have few ways to cover a wide area if an enemy takes Black Lightning out first.',
    reading: 'Batman and the Outsiders (2019) #1 and #16',
    links: [
      {
        label: 'DC · A New Team Rises',
        url: 'https://www.dc.com/blog/2019/05/16/gotham-gazette-a-new-team-rises',
      },
      {
        label: 'DC · Batman and the Outsiders #16',
        url: 'https://www.dc.com/comics/batman-and-the-outsiders-16',
      },
    ],
    assessment:
      'The Outsiders score 9 for planning. Intelligence and infiltration count for much more once the team knows which target to reach.',
  },
  {
    id: 2014,
    slug: 'x-force',
    name: 'X-Force',
    publisher: 'Marvel',
    palette: ['#272F42', '#EFF6FF', '#FF3440'],
    era: 'The Apocalypse Solution · 2010–11',
    faces: [8, 254],
    stats: [6, 6, 7, 5, 7, 9],
    terrain: {
      neutral: 0,
      city: 3,
      ocean: -5,
    },
    attacks: ['mind', 'trap'],
    risks: ['siege', 'scatter'],
    gamePlan:
      'Psylocke can hide an approach that puts Wolverine or Deadpool inside a defensive perimeter. Their healing lets them take risks on entry.',
    setup: 'Fantomex can seed a misdirection in advance and have a second extraction route ready.',
    scope:
      'Wolverine brings together Archangel, Psylocke, Deadpool and Fantomex for covert missions. Betsy Braddock is the team’s telepath in this run.',
    feat: 'The team tracked down a reborn Apocalypse, only to find a child. While the others wrestled with what to do, Fantomex made the decision for them.',
    limit: 'They can get past an enemy’s defenses and still disagree about what counts as a win.',
    reading: 'Uncanny X-Force (2010) #1–4',
    links: [
      {
        label: 'Marvel · The Apocalypse Solution',
        url: 'https://www.penguinrandomhouse.com/books/863292/uncanny-x-force-the-apocalypse-solution-marvel-brick-by-tba/',
      },
      {
        label: 'Key Collector · Uncanny X-Force #4',
        url: 'https://www.keycollectorcomics.com/issue/uncanny-x-force-1-4-2%2C34242/',
      },
    ],
    assessment:
      'Fantomex and Psylocke can prepare multiple layers of deception. That earns a 9 for planning. Five agents have few reserves if the mission turns into a siege.',
  },
  {
    id: 2015,
    slug: 'justice-society',
    name: 'Justice Society',
    publisher: 'DC',
    palette: ['#9F1131', '#FFF1A1', '#0155AB'],
    era: 'Princes of Darkness · 2003',
    faces: [139, 233, 39, 392, 393],
    stats: [9, 8, 10, 9, 8, 9],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 0,
    },
    attacks: ['arcane', 'scatter'],
    risks: ['rush', 'trap'],
    gamePlan:
      'Alan Scott, Fate and Jakeem offer distinct ways to bind an opponent while Power Girl and Captain Marvel hold the front.',
    setup:
      'Mister Terrific can organize a fallback for an interrupted spell. The Society has enough veterans to keep a second plan alive.',
    scope:
      'Jay Garrick, Alan Scott, Doctor Fate, Power Girl, Billy Batson as Captain Marvel, Mister Terrific, Jakeem Thunder and Sand fight alongside the rest of the active Society.',
    feat: 'While Alan Scott freed his son from the darkness, Jakeem briefly trapped Mordru and Sand dove into Earth’s core to hold the planet together.',
    limit:
      'Mordru escaped Jakeem’s pen. Even a brilliant magical counter may only buy the team a few moments.',
    reading: 'JSA (1999) #50, Princes of Darkness',
    links: [
      {
        label: 'DC · Princes of Darkness',
        url: 'https://www.dc.com/graphic-novels/jsa-1999/jsa-princes-of-darkness',
      },
      {
        label: 'DCU Guide · JSA #50',
        url: 'https://dcuguide.com/JSA_50',
      },
    ],
    assessment:
      'The Society scores 10 for control. A rival who escapes one binding spell may still face a wish from Jakeem or a construct from Alan.',
  },
  {
    id: 2016,
    slug: 'ultimates',
    name: 'Ultimates',
    publisher: 'Marvel',
    palette: ['#0C285C', '#FFFCEE', '#FEC42B'],
    era: 'The Earth-616 Ultimates · 2015–16',
    faces: [70, 205, 16, 204, 32],
    stats: [9, 9, 10, 6, 9, 10],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 1,
    },
    attacks: ['breach', 'drain'],
    risks: ['rush', 'mind'],
    gamePlan:
      'Spectrum can scout in energy form and America can open a route past armor. Blue Marvel and Captain Marvel give them the force to exploit it.',
    setup:
      'T’Challa and Adam Brashear can design a countermeasure specific to the energy source they expect to face.',
    scope:
      'Black Panther and Blue Marvel work out the physics. America Chavez opens portals while Spectrum and Captain Marvel manipulate energy on the other side.',
    feat: 'With T’Challa holding Galactus’s attention, his teammates put the World Devourer back inside his cosmic incubator. He emerged as the Lifebringer.',
    limit:
      'That solution required the original incubator and a plan tailored to Galactus, who remains an outside ally.',
    reading: 'Ultimates (2015) #1–2 and Ultimates 2 (2016) #1',
    links: [
      {
        label: 'Marvel · Monica Rambeau',
        url: 'https://share.marvel.com/comics/discover/1584/monica-rambeau',
      },
      {
        label: 'World of Black Heroes · Ultimates #2',
        url: 'https://worldofblackheroes.com/2015/12/11/ultimates-2-review/',
      },
    ],
    assessment:
      'The Ultimates earn 10 for planning and control. Their best solution changed what Galactus was. Five specialists leave little room to replace a casualty.',
  },
  {
    id: 2017,
    slug: 'suicide-squad',
    name: 'Suicide Squad',
    publisher: 'DC',
    palette: ['#281831', '#FFBEDC', '#ED265A'],
    era: 'Task Force X · 2011',
    faces: [298, 45, 340, 335],
    stats: [4, 5, 4, 5, 4, 8],
    terrain: {
      neutral: 0,
      city: 4,
      ocean: -2,
    },
    attacks: ['trap'],
    risks: ['mind', 'siege'],
    gamePlan:
      'Deadshot can cover a precise extraction and King Shark can take the fight underwater. The team struggles when it has to hold a broad front.',
    setup:
      'Waller can arrange the battlefield around one objective, but the operatives still have to trust her orders.',
    scope:
      'Amanda Waller directs Deadshot, Harley Quinn, King Shark, El Diablo, Black Spider and Voltaic in the field.',
    feat: 'The Squad had to get past a military cordon and recover a target inside a stadium packed with infected civilians. The mission cost them a teammate.',
    limit:
      'Waller can order the team into a deadly situation, but she can’t make every operative risk a life to protect the others.',
    reading: 'Suicide Squad (2011) #2',
    links: [
      {
        label: 'DC Universe Infinite · Suicide Squad #2',
        url: 'https://www.dcuniverseinfinite.com/comics/book/suicide-squad-2011-2/526445b7-5c2e-4617-a428-c3ba83399ba5',
      },
      {
        label: 'Inside Pulse · The field team',
        url: 'https://insidepulse.com/2011/10/17/dc-comics-relaunch-suicide-squad-2-deathstroke-2-shade-1-new-52-lethal-reviews/',
      },
    ],
    assessment:
      'Waller rates highly for planning. The cost of treating operatives as expendable shows up in a 4 for teamwork.',
  },
  {
    id: 2018,
    slug: 'brotherhood',
    name: 'Brotherhood of Mutants',
    publisher: 'Marvel',
    palette: ['#53116F', '#FFFFFF', '#DB153C'],
    era: 'Magneto’s original Brotherhood · 1964',
    faces: [6, 28, 252],
    stats: [8, 7, 8, 5, 4, 7],
    terrain: {
      neutral: 0,
      city: 4,
      ocean: 0,
    },
    attacks: ['machines', 'rush'],
    risks: ['mind', 'scatter'],
    gamePlan:
      'Magneto can control a steel skyline and Quicksilver can exploit the confusion. A change of heart by the twins can undo that advantage.',
    setup:
      'Mastermind can make a small group look like an army while Magneto moves the real threat into place.',
    scope:
      'Magneto commands Mastermind, Toad, Quicksilver and the Scarlet Witch. At this point Wanda’s hexes disrupt the odds on a much smaller scale than her later reality changes.',
    feat: 'Mastermind conjured a phantom army that helped Magneto seize Santo Marco. When Magneto tried to destroy the island, Quicksilver disarmed his bomb.',
    limit: 'The twins will defy Magneto when his plans put civilians in danger.',
    reading: 'X-Men (1963) #4',
    links: [
      {
        label: 'HipComic · The X-Men #4',
        url: 'https://www.hipcomic.com/catalog/issue/the-x-men/4/15244',
      },
      {
        label: 'Marvel · The twins’ first appearance',
        url: 'https://share.marvel.com/comics/discover/185/the-best-of-the-worst-marvel-villains',
      },
    ],
    assessment:
      'Magneto gives the team an 8 for impact and a city full of metal adds four points. His willingness to sacrifice civilians costs him the twins’ cooperation.',
  },
  {
    id: 2019,
    slug: 'new-gods',
    name: 'New Gods',
    publisher: 'DC',
    palette: ['#A00923', '#FFDF52', '#0F55BD'],
    era: 'New Genesis in Godhead · 2014',
    faces: [67, 93, 193],
    stats: [10, 9, 9, 9, 9, 9],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 0,
    },
    attacks: ['breach', 'scatter'],
    risks: ['trap'],
    gamePlan:
      'Highfather can send specialists through Boom Tubes to hit separate objectives at once. Orion brings the force to break even a planet’s defenses.',
    setup:
      'Metron can study the opposing power source and Highfather can assign a strike team to each weak point.',
    scope:
      'Highfather commands the Council of Eight. Orion, Metron, Lightray, Bekka, Hyalt, Shadowfall, Malhedron and Uggha represent New Genesis.',
    feat: 'Highfather sent his forces after a ring of each color. Orion took a ring from the living planet Mogo, and Bekka stripped Arkillo of his yellow ring.',
    limit:
      'Capturing the rings took a coordinated campaign. The team starts without its spoils or the Life Equation.',
    reading: 'Green Lantern/New Gods: Godhead (2014) #1',
    links: [
      {
        label: 'DC · Godhead #1',
        url: 'https://www.dc.com/comics/green-lantern-2011/green-lantern-new-gods-godhead-1',
      },
      {
        label: 'DCU Guide · Council of Eight',
        url: 'https://www.dcuguide.com/Green_Lantern/New_Gods:_Godhead_1',
      },
    ],
    assessment:
      'Taking a ring from a living planet earns a 10 for impact. The council can also field several independent strike teams, giving it a 9 for depth.',
  },
  {
    id: 2020,
    slug: 'champions',
    name: 'Champions',
    publisher: 'Marvel',
    palette: ['#FFD446', '#131C4F', '#D2163B'],
    era: 'The founding six · 2016',
    faces: [202, 201, 220],
    stats: [6, 6, 7, 6, 7, 7],
    terrain: {
      neutral: 0,
      city: 2,
      ocean: -1,
    },
    attacks: ['machines', 'breach'],
    risks: ['mind', 'siege'],
    gamePlan:
      'Viv can phase through barriers and Miles can disappear. Nova and Amadeus give the team the muscle to protect a rescue.',
    setup:
      'Kamala can organize a diversion while Viv and Amadeus work out how to bypass the target’s defenses.',
    scope:
      'Kamala Khan, Miles Morales and Sam Alexander’s Nova recruit Viv Vision and Amadeus Cho, then fighting as the Hulk. A teenage Cyclops joins them.',
    feat: 'In Sharzad, the team took its cue from local activist Amal. Kamala and Miles blended into a rally while the others waited underground to protect the crowd.',
    limit: 'The six were still arguing over who should call the shots as they headed into a war zone.',
    reading: 'Champions (2016) #1–3',
    links: [
      {
        label: 'Marvel · Kamala Khan',
        url: 'https://share.marvel.com/comics/discover/1426/ms-marvel-kamala-khan',
      },
      {
        label: 'Bam Smack Pow · Champions #3',
        url: 'https://bamsmackpow.com/2016/12/10/champions-3-review-saving-world-without-leader/',
      },
    ],
    assessment:
      'These six can cover a rescue from the air, on the ground and out of sight. Their uncertainty over command keeps teamwork at 7.',
  },
  {
    id: 2021,
    slug: 'legion-of-super-heroes',
    name: 'Legion of Super-Heroes',
    publisher: 'DC',
    palette: ['#153799', '#fffbd4', '#ef2027'],
    era: 'The Great Darkness Saga · 1982',
    faces: [376],
    stats: [9, 8, 10, 10, 9, 10],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 0,
    },
    attacks: ['mind', 'scatter'],
    risks: ['rush', 'machines'],
    gamePlan:
      'Saturn Girl can coordinate a large force while Element Lad changes what the enemy is standing on. Mon-El gives those specialists time to work.',
    setup:
      'Brainiac 5 can divide the Legion into complementary squads and build a counter to the enemy’s most unusual power.',
    scope:
      'Brainiac 5, Saturn Girl, Cosmic Boy, Lightning Lad, Mon-El, Element Lad, Ultra Boy and Wildfire are among the 30th-century Legion’s active specialists. We exclude emergency reinforcements.',
    feat: 'The Legion helped break Darkseid’s control over an entire planet of Daxamites. Superboy, Supergirl and an Orion clone joined the struggle.',
    limit:
      'That victory required extraordinary reinforcements. The regular team has to keep its specialists in contact to coordinate a response.',
    reading: 'Legion of Super-Heroes (1980) #290–294',
    links: [
      {
        label: 'DC · Darkseid versus the Legion',
        url: 'https://www.dc.com/blog/2026-03-05/six-infamous-darkseid-battles-and-what-they-tell-us-about-beating-him',
      },
      {
        label: 'DCU Guide · Legion #294',
        url: 'https://www.dcuguide.com/Legion_of_Super-Heroes_Vol._2_294',
      },
    ],
    assessment:
      'The Legion earns 10 for depth, planning and control. It can change matter and minds across multiple fronts. Its less durable specialists still need protection.',
  },
  {
    id: 2022,
    slug: 'fantastic-four',
    name: 'Fantastic Four',
    publisher: 'Marvel',
    palette: ['#0061bb', '#ffffff', '#83deff'],
    era: 'The Galactus Trilogy · 1966',
    faces: [257, 258, 259, 260],
    stats: [7, 8, 8, 5, 10, 10],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: -1,
    },
    attacks: ['scatter', 'trap'],
    risks: ['mind', 'rush'],
    gamePlan:
      'Sue’s force fields and Ben’s resilience can protect Reed long enough to find a solution. Four family members can act on it without a long briefing.',
    setup: 'Reed can engineer a device for this particular opponent while Sue prepares the containment plan.',
    scope:
      'Reed Richards, Sue Storm, Johnny Storm and Ben Grimm are the original four. Their family knows how to buy Reed time to solve a problem that brute force cannot touch.',
    feat: 'While the Silver Surfer fought Galactus, the Watcher helped Johnny retrieve the Ultimate Nullifier. Reed persuaded Galactus to spare Earth by threatening to use it.',
    limit:
      'That victory depended on two outsiders and a borrowed device that the Four do not carry into a rematch.',
    reading: 'Fantastic Four (1961) #48–50',
    links: [
      {
        label: 'Marvel · The Fantastic Four’s plans',
        url: 'https://share.marvel.com/comics/discover/2510/the-fantastic-fours-wildest-plans',
      },
      {
        label: 'Sequential Scholars · The Galactus Trilogy',
        url: 'https://sequentialscholars.com/?page_id=3976',
      },
    ],
    assessment:
      'The Four earn 10 for planning and teamwork. With only four people, losing a single specialist can eliminate their best answer to a threat.',
  },
  {
    id: 2023,
    slug: 'authority',
    name: 'The Authority',
    publisher: 'DC',
    palette: ['#073747', '#e3fcff', '#32dbcf'],
    era: 'The first two missions · 1999',
    faces: [],
    stats: [9, 8, 9, 7, 9, 8],
    terrain: {
      neutral: 0,
      city: 3,
      ocean: 0,
    },
    attacks: ['breach', 'arcane'],
    risks: ['machines', 'trap'],
    gamePlan:
      'The Carrier’s doors let the Doctor and Apollo attack from several directions. Hawksmoor gains a particular advantage in a city.',
    setup:
      'The Engineer can prepare the right equipment for a strike that Midnighter has already thought through.',
    scope:
      'Jenny Sparks leads Apollo, Midnighter, the Doctor, the Engineer, Swift and Jack Hawksmoor. They operate from the Carrier, a ship that crosses dimensions.',
    feat: 'The original seven stopped an invasion from a parallel Earth. Midnighter can anticipate an opponent’s moves while the Doctor changes the fight with magic.',
    limit:
      'Cut off access to the Carrier and the team loses its quickest way to move a whole strike force across dimensions.',
    reading: 'The Authority (1999) #1–8, Relentless and Shiftships',
    links: [
      {
        label: 'DC Universe Infinite · The Authority #8',
        url: 'https://www.dcuniverseinfinite.com/comics/book/the-authority-1999-8/28600d47-5fcb-4229-a39d-0dcbcfd8057b',
      },
      {
        label: 'DC · Meet the Authority',
        url: 'https://www.dc.com/blog/2021/07/20/meet-the-authority-the-anti-justice-league',
      },
    ],
    assessment:
      'The Carrier lets the Authority choose where to engage, earning 9 for control. In a city, Hawksmoor can turn the terrain itself into a weapon.',
  },
  {
    id: 2024,
    slug: 'guardians-of-the-galaxy',
    name: 'Guardians of the Galaxy',
    publisher: 'Marvel',
    palette: ['#171b54', '#f6cd48', '#e21c46'],
    era: 'The Knowhere team · 2008',
    faces: [274, 275, 278, 276, 138, 277],
    stats: [7, 7, 8, 7, 8, 8],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 0,
    },
    attacks: ['breach', 'arcane'],
    risks: ['machines', 'scatter'],
    gamePlan:
      'Warlock and Phyla can contain a cosmic threat while Rocket targets the machinery behind it. The Guardians depend on keeping both efforts in sync.',
    setup:
      'Rocket can rig a surprise for the next arrival while Mantis helps the field team anticipate trouble.',
    scope:
      'Star-Lord leads Gamora, Drax, Rocket Raccoon, Adam Warlock and Phyla-Vell as Quasar. Mantis supports them from Knowhere while Groot regrows.',
    feat: 'When a temple ship entered a tear in space, Rocket blew its control deck. Warlock and Quasar absorbed the energy before the breach could spread.',
    limit: 'Their fastest deployments depend on Knowhere’s teleporters, a clear target for sabotage.',
    reading: 'Guardians of the Galaxy (2008) #1–3',
    links: [
      {
        label: 'Dr. K’s Waiting Room · The first mission',
        url: 'https://drkwaitingroom.com/2023/05/19/back-issues-guardians081/',
      },
      {
        label: 'Now Read This! · Legacy',
        url: 'https://www.comicsreview.co.uk/nowreadthis/2014/01/15/guardians-of-the-galaxy-legacy/',
      },
    ],
    assessment:
      'Warlock and Phyla give the Guardians an 8 for control. Their strongest defense took two specialists working together, leaving less cover for the rest.',
  },
  {
    id: 2025,
    slug: 'sinestro-corps',
    name: 'Sinestro Corps',
    publisher: 'DC',
    palette: ['#ffce00', '#181026', '#d78400'],
    era: 'Sinestro Corps War · 2007',
    faces: [117],
    stats: [9, 8, 8, 9, 7, 8],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 1,
    },
    attacks: ['siege', 'scatter'],
    risks: ['drain', 'arcane'],
    gamePlan:
      'Even opponents who feel no fear have to get through overlapping yellow constructs. Sinestro can turn that pressure against several fronts.',
    setup:
      'Sinestro can study which threat each target fears and build a tailored construct to keep it occupied.',
    scope:
      'Sinestro leads a force of yellow ring wielders, including Arkillo and Karu-Sil. The Anti-Monitor and the possessed Kyle Rayner stay out of the regular ranks.',
    feat: 'Sinestro’s forces brought the sentient planet Ranx to attack Mogo while the living Green Lantern was wounded.',
    limit:
      'An attack on that scale takes time to assemble. Rivals who can resist intimidation have a better chance to disrupt it.',
    reading: 'Green Lantern Corps (2006) #15, The Battle of Mogo',
    links: [
      {
        label: 'DC · The Sinestro Corps War',
        url: 'https://www.dc.com/graphic-novels/green-lantern-2005/green-lantern-the-sinestro-corps-war',
      },
      {
        label: 'DC · Green Lantern Corps #15',
        url: 'https://www.dc.com/comics/green-lantern-corps-2006/green-lantern-corps-15',
      },
    ],
    assessment:
      'The yellow rings let a large force attack on many fronts. The 9 for depth counts regular officers without treating the Anti-Monitor as a permanent recruit.',
  },
  {
    id: 2026,
    slug: 'illuminati',
    name: 'Illuminati',
    publisher: 'Marvel',
    palette: ['#073341', '#ffd451', '#1bcabd'],
    era: 'The first incursions · 2013',
    faces: [16, 26, 257, 30, 152, 188, 270, 14],
    stats: [9, 8, 9, 7, 5, 10],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 1,
    },
    attacks: ['arcane', 'trap'],
    risks: ['rush', 'scatter'],
    gamePlan:
      'Black Bolt and Strange offer immediate ways to end the fight. Deciding which option the entire council will accept takes longer.',
    setup:
      'Richards, Stark, T’Challa and Beast can divide an engineering problem while Strange works on a magical alternative.',
    scope:
      'Black Panther joins Iron Man, Mister Fantastic, Doctor Strange, Black Bolt, Namor, Beast and Captain America when two Earths are on a collision course.',
    feat: 'When an alternate Earth threatened their own, the Illuminati assembled the Infinity Gauntlet. Captain America pushed the other planet away, but the Gems scattered or shattered and his teammates erased his memory of the mission.',
    limit:
      'They lose time arguing over acceptable losses, and the Infinity Gauntlet is off the table in a standard matchup.',
    reading: 'New Avengers (2013) #1–3',
    links: [
      {
        label: 'Marvel · The incursion storyline',
        url: 'https://www.penguinrandomhouse.com/books/693822/avengers-by-jonathan-hickman-the-complete-collection-vol-1-by-jonathan-hickman/',
      },
      {
        label: 'Comic Book Syndicate · New Avengers #3',
        url: 'https://comicbooksyndicate.com/new-avengers-3-hickman-review/',
      },
    ],
    assessment:
      'The council earns 10 for planning and only 5 for teamwork. Its members can devise a solution to an incursion and still split over whether to use it.',
  },
  {
    id: 2027,
    slug: 'crime-syndicate',
    name: 'Crime Syndicate',
    publisher: 'DC',
    palette: ['#521119', '#ffec95', '#ed3331'],
    era: 'Forever Evil · 2013–14',
    faces: [],
    stats: [9, 8, 8, 8, 5, 8],
    terrain: {
      neutral: 0,
      city: 4,
      ocean: -1,
    },
    attacks: ['rush', 'machines'],
    risks: ['mind', 'trap'],
    gamePlan:
      'Johnny Quick and Ultraman can strike before a defense forms. In a city, Grid adds control of communications and electricity.',
    setup: 'Owlman can map the enemy’s dependencies and turn them into a chain of failures.',
    scope:
      'Ultraman, Superwoman, Owlman, Power Ring, Johnny Quick, Deathstorm, Atomica and Grid fight together in Earth-3’s invasion of the main DC universe.',
    feat: 'The Syndicate took control of Earth’s infrastructure. Grid could cut communications and disrupt power while the others hunted down resistance.',
    limit:
      'Grid has fewer targets on an empty battlefield, and the Syndicate’s rivalries make it hard to trust a teammate with a rescue.',
    reading: 'Forever Evil (2013) #1–7 and Justice League (2011) #26',
    links: [
      {
        label: 'DC · The Syndicate’s takeover',
        url: 'https://www.dc.com/blog/2014/02/07/this-just-happened-the-crime-syndicate-is-about-to-meet-their-match',
      },
      {
        label: 'DC · Justice League #26',
        url: 'https://www.dc.com/comics/justice-league-2011/justice-league-26',
      },
    ],
    assessment:
      'Grid, Johnny Quick and Ultraman earn the Syndicate a 9 for impact. A city gives Grid a network to seize, worth four extra points.',
  },
  {
    id: 2028,
    slug: 'black-order',
    name: 'Black Order',
    publisher: 'Marvel',
    palette: ['#221336', '#f1ddfa', '#964ccc'],
    era: 'Thanos’s five generals · 2013',
    faces: [],
    stats: [8, 7, 9, 6, 7, 8],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: -1,
    },
    attacks: ['mind', 'scatter'],
    risks: ['rush', 'trap'],
    gamePlan:
      'The generals can turn one opponent against another. Corvus and Proxima make closing the distance dangerous even for someone who resists mind control.',
    setup: 'Ebony Maw can identify a weak link in the command chain before the others commit.',
    scope:
      'Corvus Glaive leads Proxima Midnight, Ebony Maw, Supergiant and Black Dwarf. Thanos gives the orders and stays outside the matchup.',
    feat: 'During the invasion of Earth, Ebony Maw compromised Doctor Strange. Supergiant forced Black Bolt to turn his voice against the Illuminati.',
    limit:
      'The generals often strike separately, leaving a lone attacker exposed when a target like Wakanda has time to prepare.',
    reading: 'Infinity (2013) #1–6 and New Avengers (2013) #8–12',
    links: [
      {
        label: 'ComicBook · The five generals',
        url: 'https://comicbook.com/marvel/news/avengers-infinity-war-thanos-black-order/',
      },
      {
        label: 'SpiderFan · Infinity #6',
        url: 'https://spiderfan.org/review/comics/infinity/006.html',
      },
    ],
    assessment:
      'Ebony Maw’s influence and Supergiant’s mind control earn the Order a 9 for control. Losing one of the five generals removes a distinct specialty.',
  },
  {
    id: 2029,
    slug: 'red-lantern-corps',
    name: 'Red Lantern Corps',
    publisher: 'DC',
    palette: ['#930621', '#ffffff', '#ff5139'],
    era: 'Rage of the Red Lanterns · 2008–09',
    faces: [119],
    stats: [9, 8, 6, 8, 5, 4],
    terrain: {
      neutral: 0,
      city: -1,
      ocean: 1,
    },
    attacks: ['siege', 'drain'],
    risks: ['mind', 'scatter'],
    gamePlan:
      'Atrocitus leads a fast assault that can burn through other Corps’ constructs. The Reds have less control once the fight splits into smaller engagements.',
    setup:
      'Atrocitus can choose a target for the opening charge but sustaining a coordinated second move is harder.',
    scope:
      'Atrocitus commands the original rage-fueled Corps, including Bleez, Laira and Dex-Starr. Hal Jordan’s brief time in red gives them no extra firepower here.',
    feat: 'The Reds captured Sinestro and took him to Ysmault. His own Corps had to come after him.',
    limit:
      'Their fury makes a first strike dangerous, but an enemy who draws them into a chase can break their formation.',
    reading: 'Final Crisis: Rage of the Red Lanterns #1 and Green Lantern (2005) #36–38',
    links: [
      {
        label: 'DC Universe Infinite · Green Lantern #37',
        url: 'https://www.dcuniverseinfinite.com/comics/book/green-lantern-2005-37/01c77958-2690-423a-862c-5f1bbf60c50c',
      },
      {
        label: 'DCU Guide · Rage of the Red Lanterns',
        url: 'https://dcuguide.com/Final_Crisis:_Rage_of_the_Red_Lanterns_1',
      },
    ],
    assessment:
      'The Reds score 9 for impact and 4 for planning. They can tear through a defensive line, but an organized enemy can lure them away from the objective.',
  },
  {
    id: 2030,
    slug: 'inhumans',
    name: 'Inhumans',
    publisher: 'Marvel',
    palette: ['#0a2651', '#94f6ef', '#7f90ff'],
    era: 'Royal Family · 2009',
    faces: [152, 312],
    stats: [8, 7, 8, 7, 9, 9],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 1,
    },
    attacks: ['breach', 'siege'],
    risks: ['mind', 'scatter'],
    gamePlan:
      'Lockjaw can move Black Bolt into position for one decisive word. Crystal and Medusa can protect the approach without drowning out Karnak’s instructions.',
    setup: 'Karnak can look for a structural weakness and Maximus can build the tool to exploit it.',
    scope:
      'Black Bolt and Medusa command the Royal Family of Attilan. Crystal, Karnak, Gorgon, Triton, Maximus and Lockjaw supply elemental power, precision, engineering and transport.',
    feat: 'Karnak found a flaw in the Kree shield over Hala. Inhuman assault teams teleported past it and destroyed the relays, opening the way for Black Bolt’s forces.',
    limit:
      'Breaking a planetary blockade required troops and the city-ship Attilan, both beyond a family field mission.',
    reading: 'Secret Invasion: War of Kings (2009) #1',
    links: [
      {
        label: 'Comic Book Revolution · The assault on Hala',
        url: 'https://www.comicbookrevolution.com/comic-book-review-secret-invasion-war/',
      },
      {
        label: 'Nick Peron · War of Kings',
        url: 'https://nickperon.squarespace.com/secret-invasion-2000s/secret-invasion-war-of-kings-1',
      },
    ],
    assessment:
      'The royal family earns 9 for planning. Karnak can find a weakness for the others to exploit. Their score excludes the firepower of Attilan’s army.',
  },
  {
    id: 2031,
    slug: 'doom-patrol',
    name: 'Doom Patrol',
    publisher: 'DC',
    palette: ['#c33b12', '#ffffff', '#ffd32b'],
    era: 'The Painting That Ate Paris · 1989–90',
    faces: [388],
    stats: [6, 7, 9, 5, 7, 8],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: -2,
    },
    attacks: ['scatter', 'arcane'],
    risks: ['rush'],
    gamePlan:
      'Crazy Jane’s changing powers and Rebis’s unusual physiology give the Patrol options when ordinary physical rules stop working.',
    setup:
      'The Chief can research a strange phenomenon while Jane and Cliff work out how to survive inside it.',
    scope:
      'Robotman, Crazy Jane and Rebis go into the field with the Chief, Niles Caulder, directing the team.',
    feat: 'The Patrol pursued the Brotherhood of Dada into a painting that swallowed Paris. Together they lured the Fifth Horseman into the Dada layer, where it became a rocking horse.',
    limit:
      'The Patrol needed its enemies’ help inside the painting. An opponent who presses the attack immediately gives them little time to figure out the rules.',
    reading: 'Doom Patrol (1987) #26–29, The Painting That Ate Paris',
    links: [
      {
        label: 'DC Universe Infinite · Doom Patrol #29',
        url: 'https://www.dcuniverseinfinite.com/comics/book/doom-patrol-1987-29/f12cad20-09ae-41a1-a7d9-9d1f38731ed2',
      },
      {
        label: 'DCU Guide · The painting',
        url: 'https://www.dcuguide.com/Painting_That_Ate_Paris',
      },
    ],
    assessment:
      'We give the Patrol 9 for control. The chance to change the rules of an encounter matters most against an enemy that Cliff cannot physically stop.',
  },
  {
    id: 2032,
    slug: 'thunderbolts',
    name: 'Thunderbolts',
    publisher: 'Marvel',
    palette: ['#19284f', '#ffe530', '#cf1e31'],
    era: 'Red Hulk’s unit · 2012–13',
    faces: [192, 24, 254, 265],
    stats: [7, 6, 5, 5, 4, 7],
    terrain: {
      neutral: 0,
      city: 2,
      ocean: -4,
    },
    attacks: ['trap'],
    risks: ['mind', 'siege'],
    gamePlan:
      'Red Hulk can draw the attention of an entire squad while Elektra and Venom move in. The plan falls apart if the others ignore Ross.',
    setup: 'Frank Castle can prepare a choke point that lets a few fighters cover several approaches.',
    scope:
      'General Ross leads as Red Hulk, with Elektra, Deadpool, the Punisher and Flash Thompson as Agent Venom.',
    feat: 'In Kata Jaya, Deadpool and the Punisher brought down Madman while Venom slipped inside the dictator’s base to reach Elektra.',
    limit: 'Ross withheld the truth about the Leader and nearly lost the team on its first assignment.',
    reading: 'Thunderbolts (2012) #1–6',
    links: [
      {
        label: 'Marvel · Every Thunderbolts Team',
        url: 'https://share.marvel.com/comics/discover/2491/every-thunderbolts-team',
      },
      {
        label: 'Spider-Man Crawlspace · The first mission',
        url: 'https://www.spidermancrawlspace.com/2013/04/thunderbolts-no-quarter/',
      },
    ],
    assessment:
      'Red Hulk gives this unit a 7 for impact. Ross’s secrecy and his recruits’ competing loyalties leave teamwork at 4.',
  },
  {
    id: 2033,
    slug: 'quintessence',
    name: 'Quintessence',
    publisher: 'DC',
    palette: ['#240e60', '#ffdd50', '#a74dec'],
    era: 'The end of the Justice/Doom War · 2020–21',
    faces: [57, 67, 97, 378],
    stats: [10, 10, 10, 8, 9, 10],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 0,
    },
    attacks: ['arcane', 'scatter'],
    risks: ['rush'],
    gamePlan:
      'The Spectre and his five allies hid the Justice League from Perpetua. We give them the edge because a team that can move a whole group out of reach could end the fight in one move.',
    setup:
      'The council can prepare a refuge beyond the fight and shield its members from detection while they act.',
    scope:
      'The Spectre, Highfather, Hera, Ganthet, the Phantom Stranger and the wizard Shazam serve on this six-member cosmic council.',
    feat: 'When Perpetua meant to kill the Justice League, the council moved the heroes to safety and cloaked them in its own energy.',
    limit:
      'On Earth Omega, a newly reconstituted Darkseid caught the council by surprise and struck it down.',
    reading: 'Justice League (2018) #39 and Infinite Frontier (2021) #0',
    links: [
      {
        label: 'DC · Justice League #39',
        url: 'https://www.dc.com/comics/justice-league-2018/justice-league-39',
      },
      {
        label: 'Justice League #39 recap',
        url: 'https://www.comicbookrevolution.com/justice-league-39-review/',
      },
      {
        label: 'The Earth Omega ambush',
        url: 'https://comicbook.com/dc/news/dc-inifnite-frontier-spoilers-quintessence-dead-killed-darkseid/',
      },
    ],
    assessment:
      'The council earns 10 for defense and control for its rescue of the League. Its 10 for impact rests on a bigger assumption. We think it could also remove an unwilling opponent from a fight.',
  },
  {
    id: 2034,
    slug: 'infinity-watch',
    name: 'Infinity Watch',
    publisher: 'Marvel',
    palette: ['#182c61', '#ffffff', '#ff9e10'],
    era: 'Original Watch · 1992',
    faces: [138, 275, 278],
    stats: [9, 8, 10, 6, 7, 8],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 0,
    },
    attacks: ['mind', 'breach'],
    risks: ['rush', 'scatter'],
    gamePlan:
      'Moondragon can attack the mind while Pip moves the team through space. Separating the Gems puts several different ways to win in play.',
    setup: 'Warlock can keep the Gem holders apart until the instant they need to combine their tactics.',
    scope:
      'Adam Warlock, Gamora, Drax, Moondragon and Pip guard one Gem apiece. Thanos keeps the Reality Gem separately, so the field team has five Gems and no assembled Gauntlet.',
    feat: 'Warlock lured the Infinity Thrall into wrecking the machinery that fed it. When the exhausted Warlock could barely move, the rest of the Watch teleported everyone off the crashing ship.',
    limit: 'Man-Beast captured four guardians and tapped their Gems to power the very threat they faced.',
    reading: 'Warlock and the Infinity Watch (1992) #2–6',
    links: [
      {
        label: 'The five active guardians',
        url: 'https://www.marveldirectory.com/group.php?slug=infinity-watch-616',
      },
      {
        label: 'The rescue in issue #6',
        url: 'https://www.keycollectorcomics.com/issue/warlock-and-the-infinity-watch-6-410565%2C410565/',
      },
    ],
    assessment:
      'Five separately held Gems earn a 10 for control. Capturing a guardian can take an entire power off the board, limiting depth to 6.',
  },
  {
    id: 2035,
    slug: 'dark-knights',
    name: 'Dark Knights',
    publisher: 'DC',
    palette: ['#151821', '#ffe8d0', '#e6092c'],
    era: 'Dark Nights: Metal · 2017',
    faces: [],
    stats: [9, 8, 9, 7, 7, 10],
    terrain: {
      neutral: 0,
      city: 2,
      ocean: 0,
    },
    attacks: ['rush', 'machines', 'trap'],
    risks: ['arcane'],
    gamePlan:
      'Seven versions of Batman can attack speed, technology and brute strength at once. Their best traps demand precise knowledge of the target.',
    setup:
      'Each Knight can build a separate trap around an opponent’s habits, then cut off the routes between victims.',
    scope:
      'The Batman Who Laughs leads Red Death, Dawnbreaker, the Drowned, the Merciless, the Devastator and the Murder Machine. This is the original seven, before the leader became the Darkest Knight.',
    feat: 'The Knights split the Justice League across Batcaves tailored to each hero, then took the beaten Leaguers prisoner in Gotham.',
    limit: 'The traps depended on advance knowledge, and Cyborg found a way to free his teammates.',
    reading: 'Justice League (2016) #32–33, Bats Out of Hell',
    links: [
      {
        label: 'DC · Justice League #32',
        url: 'https://www.dc.com/comics/justice-league-2016/justice-league-32',
      },
      {
        label: 'Justice League #33 recap',
        url: 'https://dccomicsnews.com/2017/11/15/review-justice-league-33/',
      },
    ],
    assessment:
      'Building a different prison for each member of the Justice League earns the Knights a 10 for planning. Their best advantage shrinks in a surprise encounter.',
  },
  {
    id: 2036,
    slug: 'imperial-guard',
    name: 'Shi’ar Imperial Guard',
    publisher: 'Marvel',
    palette: ['#510469', '#ffe773', '#ce2c4c'],
    era: 'The Dark Phoenix Saga · 1980',
    faces: [72],
    stats: [9, 8, 8, 8, 8, 7],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 0,
    },
    attacks: ['mind', 'rush'],
    risks: ['arcane', 'scatter'],
    gamePlan:
      'Oracle can locate the vulnerable mind in a formation while Gladiator draws its strongest defender. Manta makes hiding in shadows a poor escape plan.',
    setup: 'Gladiator can assign each specialist an opponent whose defenses they can get through.',
    scope:
      'Gladiator commands the lunar combat detail, including Oracle, Smasher, Hussar, Earthquake, Warstar and Manta. The Shi’ar fleet stays out of the match.',
    feat: 'Hussar caught Storm, Manta tracked Nightcrawler in the shadows and Gladiator outlasted Colossus in the X-Men’s trial by combat.',
    limit:
      'Kree and Skrull observers interfered against Wolverine, and Jean made the final choice that stopped Dark Phoenix.',
    reading: 'X-Men (1963) #137',
    links: [
      {
        label: 'The lunar duel, blow by blow',
        url: 'https://xmenxpert.wordpress.com/2013/03/26/x-men-137-1980-september/',
      },
      {
        label: 'Tom Brevoort on X-Men #137',
        url: 'https://tombrevoort.com/2020/06/13/perfect-game-x-men-137/',
      },
    ],
    assessment:
      'The Guard gets 8 for depth. Even a limited deployment can field a telepath, a tracker and several fighters capable of stopping an X-Man alone.',
  },
  {
    id: 2037,
    slug: 'super-family',
    name: 'Super-Family',
    publisher: 'DC',
    palette: ['#164aab', '#ffe451', '#f11621'],
    era: 'Rise of Metallo · 2023',
    faces: [1, 31, 143, 236, 244],
    stats: [10, 9, 6, 9, 9, 8],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 1,
    },
    attacks: ['rush', 'siege'],
    risks: ['arcane', 'mind', 'trap'],
    gamePlan:
      'Multiple Kryptonians can intercept the same attack at super-speed. A defense that works against one of them may also stop several at once.',
    setup:
      'The Steels can design protection against a common weakness, leaving the Kryptonians free to handle the rescue.',
    scope:
      'Clark and Jon Kent fight alongside Supergirl, Superboy, New Super-Man, the Super-Twins and both Steels, John Henry and Natasha Irons.',
    feat: 'As Superman engaged Cyborg Superman, Superboy and Steel fought off drones. Their unlikely ally Metallo tore apart the villain’s new body.',
    limit: 'Kryptonite can weaken several members at once, leaving the armored Steels to cover the gap.',
    reading: 'Action Comics #1051–1056',
    links: [
      {
        label: 'DCU Guide · #1056 cast',
        url: 'https://dcuguide.com/Action_Comics_1056',
      },
      {
        label: 'The battle in Metropolis',
        url: 'https://www.supermanhomepage.com/comics/2023-comic-reviews/c-review-2023.php?topic=action1056',
      },
    ],
    assessment:
      'Multiple Kryptonians give the family a 10 for impact. Similar powers leave fewer ways to answer magic or mental attacks, which holds control to 6.',
  },
  {
    id: 2038,
    slug: 'eternals',
    name: 'Eternals',
    publisher: 'Marvel',
    palette: ['#074644', '#ffdc71', '#cfa312'],
    era: 'Only Death Is Eternal · 2021',
    faces: [],
    stats: [8, 9, 8, 7, 8, 7],
    terrain: {
      neutral: 0,
      city: 0,
      ocean: 0,
    },
    attacks: ['scatter', 'mind'],
    risks: ['machines'],
    gamePlan:
      'Ikaris can hold the front while Sersi changes the matter around an opponent. The Eternals’ resilience gives them time for a second approach.',
    setup: 'The Eternals can use their long history together to pick a feint their opponent has never seen.',
    scope:
      'Ikaris and Sprite investigate a murder that draws in Sersi, Kingo, Thena and Gilgamesh. Their investigation takes them from the Eternals’ cities into the Great Machine.',
    feat: 'The group gained the upper hand against Thanos before a teleport scattered them. Ikaris gave his life to stabilize the Great Machine and save Earth.',
    limit:
      'The Great Machine can bring an Eternal back at a human life’s cost, but it cannot erase a battlefield defeat.',
    reading: 'Eternals (2021) #1–6',
    links: [
      {
        label: 'The investigation and its cost',
        url: 'https://biblionerdreflections.com/2021/07/28/comic-book-recap-review-eternals-2021-only-death-is-eternal/',
      },
      {
        label: 'Comic Watch · Eternals #5',
        url: 'https://comic-watch.com/comic-book-reviews/eternals-5-we-didnt-start-the-fire-it-was-always-burning-since-the-worlds-been-turning',
      },
    ],
    assessment:
      'The Eternals earn 9 for defense on durability alone. Resurrection after a loss earns no extra points in a single encounter.',
  },
  {
    id: 2039,
    slug: 'shazam-family',
    name: 'Shazam Family',
    publisher: 'DC',
    palette: ['#9e0c20', '#fff8a8', '#ffbc11'],
    era: 'The New 52 · 2013',
    faces: [39, 200],
    stats: [8, 8, 6, 6, 7, 5],
    terrain: {
      neutral: 0,
      city: 1,
      ocean: 1,
    },
    attacks: ['rush', 'arcane'],
    risks: ['mind', 'scatter'],
    gamePlan:
      'A family of magical flyers can rescue and strike at the same time. The siblings are still learning when to separate and when to reunite.',
    setup: 'Rehearsing who gets the power and when gives Billy a way to concentrate it for a decisive move.',
    scope:
      'Billy Batson shares the wizard’s magic with Mary Bromfield, Freddy Freeman, Darla Dudley, Pedro Peña and Eugene Choi.',
    feat: 'Billy and Mary knocked Black Adam away from Darla with a double punch. The siblings then helped civilians escape the monster the Seven Deadly Sins had created.',
    limit:
      'Billy has to share his power across six people. The siblings also learn to use it during the fight itself.',
    reading: 'Justice League (2011) #21',
    links: [
      {
        label: 'DC · Shazam Family',
        url: 'https://www.dc.com/characters/shazam-family',
      },
      {
        label: 'Justice League #21 recap',
        url: 'https://www.supermanhomepage.com/comics/2013-comic-reviews/c-review-2013.php?topic=justiceleague21',
      },
    ],
    assessment:
      'Sharing power puts six flyers in the air. They earn 8 for impact and 5 for planning because they have little experience coordinating their attacks.',
  },
  {
    id: 2040,
    slug: 'heralds-of-galactus',
    name: 'Heralds of Galactus',
    publisher: 'Marvel',
    palette: ['#34154c', '#e7f4ff', '#bd59ee'],
    era: 'The Herald Ordeal · 1992',
    faces: [58, 144, 142],
    stats: [10, 9, 8, 6, 6, 6],
    terrain: {
      neutral: 0,
      city: -1,
      ocean: 1,
    },
    attacks: ['siege', 'drain'],
    risks: ['mind', 'trap'],
    gamePlan:
      'The heralds can fight across open space with sustained cosmic fire. Terrax and the Surfer have very different ideas about how to finish a battle.',
    setup:
      'The Surfer can assign each herald a separate route to the same target. The hard part is getting Terrax to stick to the plan.',
    scope:
      'Silver Surfer, Firelord, Terrax, Air-Walker and Frankie Raye as Nova join forces to stop Morg. Galactus stays out of their matchup.',
    feat: 'While the others kept Morg occupied, the Surfer persuaded Galactus to withdraw Morg’s Power Cosmic. Terrax then used Morg’s own axe against him.',
    limit: 'Even with Galactus intervening, the five lost Nova to Morg.',
    reading: 'Silver Surfer (1987) #70–75',
    links: [
      {
        label: 'Silver Surfer #75 synopsis',
        url: 'https://www.keycollectorcomics.com/issue/silver-surfer-3-75%2C309908/',
      },
      {
        label: 'Morg and the former heralds',
        url: 'https://comicbook.com/comics/news/best-galactus-heralds-ranked-marvel-comics-silver-surfer-fantastic-four/',
      },
    ],
    assessment:
      'The Power Cosmic earns the five heralds a 10 for impact. With conflicting loyalties and no Galactus to settle the fight, they score 6 for teamwork.',
  },
]
