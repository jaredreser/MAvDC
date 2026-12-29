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
      'By the time J’onn gets all seven talking telepathically, Wally could already be behind the other team. Superman and Wonder Woman can hit from the front together.',
    setup: 'Give Batman a week with a list of names and he’ll know who to go after first. Kyle can shield the team while Wally gets everyone into position.',
    scope:
      'We’re using the seven from Grant Morrison’s first JLA story. Superman, Wonder Woman, Batman, Aquaman and Martian Manhunter fight alongside Wally West as the Flash and Kyle Rayner as Green Lantern.',
    feat: 'The Hyperclan beat the League in separate fights. Batman exposed their Martian weakness, and the League turned fire against an invasion force.',
    limit: 'Separate Bruce from J’onn early and the rest of the League may never hear the plan.',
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
      'Batman only had to figure out the Hyperclan’s secret once. With J’onn there, all seven can know what Bruce knows in an instant. That’s a 10 for teamwork. If the first seven go down, though, they have fewer people to call than the Avengers.',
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
      'It’s easy to lose track of Manifold when you’ve got Thor, Hulk and Hyperion coming at you. That’s how a second group of Avengers ends up behind you.',
    setup:
      'Steve can divide the 18 Avengers into squads and Tony can equip each one for a different job. They can even have a rescue party ready if the first group gets stuck.',
    scope:
      'Six Avengers go to Mars first. That’s Captain America, Iron Man, Thor, Hulk, Black Widow and Hawkeye. We count the twelve who come to the rescue too. They’re Captain Universe, Hyperion, Captain Marvel, Smasher, Manifold, Falcon, Spider-Man, Spider-Woman, Wolverine, Shang-Chi, Sunspot and Cannonball.',
    feat: 'On Mars, Hyperion checked a mind-controlled Hulk while Spider-Man and Wolverine freed their teammates. Captain Universe destroyed Aleph and persuaded Ex Nihilo and Abyss to spare Earth.',
    limit:
      'Captain Universe makes up her own mind about when to intervene. Even Steve Rogers can’t give her orders.',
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
      'We gave them a 10 for depth. Lose six Avengers on Mars and you still have enough people to send two more teams the same size.',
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
      'Raven can take a few Titans with her when she teleports. Dick can use that to catch an opponent alone and bring the team right to them.',
    setup: 'Cyborg can work out several ways in and out. That gives Nightwing the freedom to split up the team and bring everyone back together for a rescue.',
    scope:
      'Nightwing leads Starfire, Cyborg, Donna Troy as Wonder Girl, Changeling, Jericho and Raven. We’re counting Raven while she’s free of Trigon’s control.',
    feat: 'Trigon conquered Earth and turned Raven against her friends. The Titans fought to free both Raven and the planet, with help from Lilith and Arella.',
    limit:
      'The Titans have gone up against Trigon, but they won that fight with help they won’t have here.',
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
      'Think of the trouble it took to get Raven back. The Titans pulled off the rescue with one of their most powerful friends on the other side. That earned them a 9 for teamwork.',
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
      'Storm and Iceman can leave exactly one safe route through a blizzard. Jean can tell both teams where it is and Scott can aim straight down it.',
    setup:
      'A few rehearsals in the Danger Room give Scott and Ororo a chance to find out who can take over if someone’s powers stop working.',
    scope:
      'Cyclops leads the Blue team with Wolverine, Rogue, Gambit, Beast and Betsy Braddock as Psylocke. Storm’s Gold team includes Jean Grey, Iceman, Colossus and Archangel. Forge and Banshee join the rescue too.',
    feat: 'Storm’s squad infiltrated Asteroid M to rescue Professor X and the Blue team. Both groups escaped as Magneto held off a plasma cannon.',
    limit:
      'Get control of one X-Man’s mind and the others may have to spend the fight trying to save a friend.',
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
      'There’s a whole second team ready to come for the first. Blue and Gold know each other’s moves well enough to swap jobs halfway through a fight. We gave them 9 for depth and 10 for teamwork.',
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
      'Get past Wonder Woman fast or Zatanna and Doctor Fate have time to put you in chains, or in another dimension.',
    setup:
      'Constantine and Detective Chimp have a knack for finding the one thing that will break a curse. Zatanna and Fate can have the spell ready before the fight starts.',
    scope:
      'Wonder Woman, Zatanna, Swamp Thing, Detective Chimp, Man-Bat and Khalid Nassour as Doctor Fate are fighting the Otherkind. We’re including John Constantine, who gets pulled into it too.',
    feat: 'The Upside-Down Man overwhelmed Diana, Zatanna and Swamp Thing together. The team bought Zatanna another chance to work a spell against him.',
    limit: 'Their biggest spells take time. A fast opponent can get to the magician before the magic starts.',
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
      'A fight Diana can’t win with her fists might be over as soon as Zatanna finishes a spell. Between her and Doctor Fate, this team can find a way to send almost anybody home. We gave them a 10 for control.',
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
      'While Hulk and Namor wrestle the biggest threats, Doctor Strange can open a portal and the Surfer can drain the power from an incoming blast.',
    setup:
      'Strange could have protective spells and a way home ready for everybody. Getting Namor to stick to the plan might take the rest of the week.',
    scope:
      'Doctor Strange coordinates Hulk, Silver Surfer, Namor, Valkyrie and Hawkeye on a worldwide search for the pieces of the Evil Eye.',
    feat: 'Hawkeye got away from Iron Man with one fragment. Strange secured another against Black Panther and Mantis, while Hulk kept Thor occupied.',
    limit:
      'Loki and Dormammu once talked the Defenders into doing their work for them. It helps to get the story to them before they compare notes.',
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
      'The Hulk and the Silver Surfer on the same team are worth a 10 for impact. Getting them to stay in the same place is another matter. We stopped at 7 for teamwork.',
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
      'Cheetah can keep a speedster busy while Grodd gets inside the other team’s heads. Sinestro is at his best once people start getting scared.',
    setup: 'Lex likes to give the other team a crisis they can’t ignore. That way he knows exactly where they’ll be when he springs the real trap.',
    scope:
      'Lex Luthor recruits the Joker, Gorilla Grodd, Sinestro, Cheetah and Black Manta to attack the Justice League on several fronts.',
    feat: 'Lex and the Joker slipped inside Superman and Martian Manhunter. Elsewhere, Cheetah and Black Manta forced Wonder Woman into an underwater fight.',
    limit:
      'Catch the Legion by surprise and Lex loses his favorite advantage. He can’t choose where everybody will be standing.',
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
      'Lex can arrange for Wonder Woman to be underwater just when Black Manta needs her there. A 10 for planning comes easily. We’d be less sure of the six of them working together after a surprise.',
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
      'Emma Frost can make a whole team see the wrong thing. If anyone gets through the illusion, Doom’s still there in armor and Loki has plenty of tricks left.',
    setup:
      'Loki could make it almost impossible to tell Doom from his Doombots. Emma would know who saw through it.',
    scope:
      'Norman Osborn’s secret council includes Doctor Doom, Loki, Emma Frost, Namor and the Hood. Each wants something different from Osborn.',
    feat: 'After the Skrull invasion, Osborn offered Doom the return of Latveria and proposed dividing power among the six. The alliance began with a threat in case any of them stepped out of line.',
    limit:
      'Several members of the Cabal stand to gain if a teammate loses.',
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
      'You get a 10 for planning with Doom, Loki and Norman Osborn at the same table. The 3 for teamwork is for the odds of all three of them sticking to the deal.',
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
      'Big Barda attracts enough attention for Dinah and Cass to get within striking distance. In a tight space the Canary Cry can reach everyone at once.',
    setup: 'Give Dinah a map and she’ll find a way to get Cass and Zealot in close without making the whole team run through gunfire.',
    scope:
      'Black Canary recruits Cassandra Cain, Big Barda, Zealot and Harley Quinn for a rescue on Themyscira.',
    feat: 'Dinah’s team reached her sister Sin on the Amazons’ island. When the threat changed, the Birds joined the Amazons against Megaera.',
    limit:
      'Barda can take a hit from a god. The others need cover against an attack from above.',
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
      'Getting to Sin on Themyscira took the five of them working together, sometimes with people they’d just been fighting. That’s a 9 for teamwork. Nobody else here can take Barda’s place.',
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
      'Matt can tell Dagger where the other side is hiding. Luke can walk right into the line of fire while she flushes them out.',
    setup: 'Natasha and Marc can follow a target long enough to find out where they’ll be alone. That’s the fight the Knights want.',
    scope:
      'Daredevil, Black Widow, Dagger and Shang-Chi join forces with Moon Knight. He brings in Luke Cage for extra muscle.',
    feat: 'When Zaran attacked, the Knights fought on two fronts. Black Widow and Dagger faced a killer double of Nick Fury while the rest took on Zaran’s warriors.',
    limit: 'They’re vulnerable if an enemy finds their base. The last time they lost it, Moon Knight quit.',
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
      'The Knights get four extra points in the city. Around a blind corner or down a stairwell, most fights start close enough for Shang-Chi to get a hand on somebody. At sea, good luck finding a corner.',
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
      'One squad can keep a shield up while another splits the opposition into smaller groups. If a Lantern tires, somebody else can take over without dropping the shield.',
    setup:
      'With time to call neighboring sectors, the Lanterns can have a second line of shields in place before anyone fires a shot.',
    scope:
      'Hal Jordan, John Stewart and Guy Gardner are among the officers on duty. We’re counting the squads close enough to answer the same distress call. The Guardians and Ion stay out of it.',
    feat: 'Hal and John helped lead the Corps to victory over the Yellow Lanterns. A ring can turn a defensive wall into a weapon without waiting for fresh equipment.',
    limit:
      'The Corps has 7,200 officers spread across 3,600 sectors. Most will be on patrol somewhere else when the fight starts.',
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
      'We gave the Corps a 10 for depth. If an officer goes down, another trained Lantern can pick up the job. Trouble with the rings is a different story. Most of the Corps uses the same equipment.',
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
      'While Bill and Gladiator keep the other side busy up close, Quasar can shield the team and the Silver Surfer can start draining energy from incoming attacks.',
    setup:
      'Ikon can get the rescue party clear before the shooting starts. That leaves Ronan, Quasar and the Surfer room to use the kind of power it took to save Galador.',
    scope:
      'Silver Surfer, Beta Ray Bill, Gladiator, Quasar and Ronan the Accuser answer a call from Ikon, a Spaceknight of Galador. She joins the team in the field.',
    feat: 'When the Dire Wraiths’ dark sun threatened Galador’s star, the team crossed into Limbo to stop a stellar disaster while fighting Immortus’s forces.',
    limit:
      'They answer to different worlds and don’t always agree on how much damage is acceptable.',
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
      'They kept fighting while Galador’s sun was in danger. With Quasar on shields and the Surfer controlling energy, Bill and Gladiator had room to hit back. Impact and defense both get 10s.',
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
      'Duke can spot an ambush and Jefferson can knock out the lights. That gives Cass and Katana a chance to get right up close.',
    setup: 'Bruce can watch the entrances long enough to tell Jefferson which one the guards forget to check.',
    scope:
      'Black Lightning leads Katana, Cassandra Cain as Orphan and Duke Thomas as the Signal. Batman supplies intelligence and joins the operation when needed.',
    feat: 'The team took on the job of protecting Sofia Barrera from Ra’s al Ghul. Their mission grew into a race to destroy his weapon while Lady Shiva courted two of their own.',
    limit:
      'Take Black Lightning out of the fight and the rest of the Outsiders have a lot of ground to cover.',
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
      'We gave them a 9 for planning. Once Bruce has a name and an address, he and Jefferson can usually find a way in that doesn’t involve getting shot at.',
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
      'Psylocke can hide Logan and Wade from the minds of the guards. They can heal from most of what happens if somebody spots them.',
    setup: 'Fantomex can give the other team a convincing idea of where X-Force will be. He can even let them find the getaway route, as long as he has a second one.',
    scope:
      'Wolverine brings together Archangel, Psylocke, Deadpool and Fantomex for covert missions. Betsy Braddock is the team’s telepath in this run.',
    feat: 'The team tracked down a reborn Apocalypse, only to find a child. While the others wrestled with what to do, Fantomex made the decision for them.',
    limit: 'They can get all the way to the target before they find out they disagree about what to do next.',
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
      'Between Betsy and Fantomex they can set up a convincing illusion and keep you from noticing anything’s wrong. That earned a 9 for planning. There are only five of them if it goes wrong.',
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
      'Power Girl and Captain Marvel can hold off the heavy hitters while Alan, Fate and Jakeem figure out which kind of magic will keep them there.',
    setup:
      'Mister Terrific can plan a second attempt in case a spell fails. The Society has enough experienced hands to run both attempts at once.',
    scope:
      'Jay Garrick, Alan Scott, Doctor Fate, Power Girl, Billy Batson as Captain Marvel, Mister Terrific, Jakeem Thunder and Sand fight alongside the rest of the active Society.',
    feat: 'While Alan Scott freed his son from the darkness, Jakeem briefly trapped Mordru and Sand dove into Earth’s core to hold the planet together.',
    limit:
      'Mordru once escaped from Jakeem’s pen. A spell that holds for a few seconds might be all they get.',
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
      'Getting out of a spell from Doctor Fate still leaves you inside Alan Scott’s ring construct, with Jakeem waiting to make a wish. That’s a 10 for control.',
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
      'Monica can slip through defenses as a beam of light. Once she finds a way in, America can open a door for Blue Marvel and Captain Marvel.',
    setup:
      'T’Challa and Adam Brashear can work out what powers the other team and start figuring out how to turn it off.',
    scope:
      'We’re using the five who went after Galactus. Black Panther and Blue Marvel work out the physics, America Chavez opens the doors and Spectrum and Captain Marvel handle the energy on the other side.',
    feat: 'With T’Challa holding Galactus’s attention, his teammates put the World Devourer back inside his cosmic incubator. He emerged as the Lifebringer.',
    limit:
      'The Ultimates needed Galactus’s original incubator to change him. They rarely have that handy a solution, and Galactus is sitting this one out.',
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
      'They set out to stop Galactus from eating planets and ended up with a Galactus who gives them life. We gave them 10s for control and planning. Each of the five would be hard to replace.',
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
      'Deadshot can cover a rescue from a long way off. If anyone tries to get away by water, King Shark can go after them.',
    setup:
      'Waller can pick the one person she needs the Squad to get to and work out exactly how to get them there.',
    scope:
      'Amanda Waller directs Deadshot, Harley Quinn, King Shark, El Diablo, Black Spider and Voltaic in the field.',
    feat: 'The Squad had to get past a military cordon and recover a target inside a stadium packed with infected civilians. The mission cost them a teammate.',
    limit:
      'Waller can make people go on the mission. She can’t make them look out for each other.',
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
      'The 8 for planning mostly belongs to Waller. The 4 for teamwork comes from expecting people to take a bullet for someone they’ve only just met.',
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
      'Magneto can pin down anyone carrying metal. While the rest figure out what to do about him, Pietro has time to disarm them.',
    setup:
      'Mastermind once made five mutants look like an army. That’s plenty of cover for Magneto to get the real attack ready.',
    scope:
      'Magneto commands Mastermind, Toad, Quicksilver and the Scarlet Witch. At this point Wanda’s hexes disrupt the odds on a much smaller scale than her later reality changes.',
    feat: 'Mastermind conjured a phantom army that helped Magneto seize Santo Marco. When Magneto tried to destroy the island, Quicksilver disarmed his bomb.',
    limit: 'Wanda and Pietro will turn on Magneto if he goes too far. Pietro once disarmed his own leader’s bomb.',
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
      'Magneto’s worth an 8 for impact practically on his own. Put him in a city full of steel and we give the Brotherhood four extra points. Getting Wanda and Pietro to follow orders is another matter.',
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
      'A Boom Tube can deliver Orion to the middle of the fight and the other New Gods to half a dozen places at once.',
    setup:
      'Metron can study the source of the other side’s powers. Highfather can then send each member of the council after a different piece of it.',
    scope:
      'Highfather leads the Council of Eight. Orion, Metron, Lightray, Bekka, Hyalt, Shadowfall, Malhedron and Uggha fight for New Genesis.',
    feat: 'Highfather sent his forces after a ring of each color. Orion took a ring from the living planet Mogo, and Bekka stripped Arkillo of his yellow ring.',
    limit:
      'Highfather has to start from scratch here. He doesn’t get the rings he took in Godhead or the Life Equation.',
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
      'Orion took a power ring off a living planet. That’s our case for a 10 in impact. The council can split up and still have enough people to lead several attacks at once.',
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
      'Viv goes through the wall and Miles disappears. Most people will be too busy with Nova and the Hulk to wonder where the other two went.',
    setup:
      'Kamala knows how to get people’s attention. While she does that, Viv and Amadeus can be working on a quiet way in.',
    scope:
      'Kamala Khan, Miles Morales and Sam Alexander’s Nova recruit Viv Vision and Amadeus Cho, then fighting as the Hulk. A teenage Cyclops joins them.',
    feat: 'In Sharzad, the team took its cue from local activist Amal. Kamala and Miles blended into a rally while the others waited underground to protect the crowd.',
    limit: 'At this point in their career, six Champions can mean six people giving orders.',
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
      'Sam can cover the sky while Miles and Viv go in unseen. We stopped at 7 for teamwork because the six were still deciding who should be in charge on the way to a war zone.',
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
      'While Mon-El draws fire, Element Lad can change the ground under the other team’s feet. Saturn Girl can tell everybody on her side where it’s safe to stand.',
    setup:
      'With enough warning, Brainiac 5 can build something to deal with the one power the Legion hasn’t seen before and pick a squad to get it there.',
    scope:
      'We count the regular 30th-century Legion, including Brainiac 5, Saturn Girl, Cosmic Boy, Lightning Lad, Mon-El, Element Lad, Ultra Boy and Wildfire. The extra help they got against Darkseid was a one-time deal.',
    feat: 'The Legion helped break Darkseid’s control over an entire planet of Daxamites. Superboy, Supergirl and an Orion clone joined the struggle.',
    limit:
      'They had some big names helping out against Darkseid. This time the regulars have to protect their own scientists and telepaths.',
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
      'Brainiac 5 can put together a squad for just about any job. He can even send someone to change what a planet’s made of. We gave the Legion 10s for depth, control and planning.',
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
      'Ben can take the first hit and Sue can put a field around the family. That leaves Johnny free to get behind the other team while Reed works out what will stop them.',
    setup: 'Give Reed time in the lab and Sue time to work out where to put her force fields. The other team could find itself trapped in a room full of equipment built just for them.',
    scope:
      'The original four from the first Galactus story are Reed Richards, Sue Storm, Johnny Storm and Ben Grimm. Sue was still going by Invisible Girl at the time.',
    feat: 'While the Silver Surfer fought Galactus, the Watcher helped Johnny retrieve the Ultimate Nullifier. Reed persuaded Galactus to spare Earth by threatening to use it.',
    limit:
      'Johnny doesn’t get directions from the Watcher this time, and nobody’s lending the family an Ultimate Nullifier.',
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
      'The Galactus story is why we gave the Four 10s for teamwork and planning. We gave them a 5 for depth. If Johnny can’t make a trip like that, who else is going to go?',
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
      'A door opens in front of you and out comes Apollo. While you’re dealing with him, the Doctor can step through another one behind you.',
    setup:
      'Midnighter can play out a fight in his head before anyone throws a punch. That leaves the Engineer time to make what he’ll need.',
    scope:
      'Jenny Sparks leads Apollo, Midnighter, the Doctor, the Engineer, Swift and Jack Hawksmoor. They operate from the Carrier, a ship that crosses dimensions.',
    feat: 'The original seven stopped an invasion from a parallel Earth. Midnighter can anticipate an opponent’s moves while the Doctor changes the fight with magic.',
    limit:
      'Keep them away from the Carrier and it gets much harder to move all seven between dimensions.',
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
      'The Carrier’s doors give the Authority a 9 for control. The seven can step out wherever they’re needed, including right behind you. Jack Hawksmoor is another reason to avoid fighting them in a city.',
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
      'Rocket goes after the controls while Warlock and Phyla deal with whatever the machine is putting out. It worked on a temple ship.',
    setup:
      'Mantis can warn the team what’s coming. Give Rocket a little notice and he’ll have something waiting for it when it arrives.',
    scope:
      'Star-Lord leads Gamora, Drax, Rocket Raccoon, Adam Warlock and Phyla-Vell as Quasar. Mantis supports them from Knowhere while Groot regrows.',
    feat: 'When a temple ship entered a tear in space, Rocket blew its control deck. Warlock and Quasar absorbed the energy before the breach could spread.',
    limit: 'The teleporters on Knowhere are the fastest way to get these Guardians where they need to be. They’re also an obvious target.',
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
      'Warlock and Phyla get most of the credit for the 8 in control. The two of them kept a tear in space from spreading. That did leave the others to look after themselves.',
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
      'Even if Sinestro can’t frighten the other team, his Lanterns can still bury them under a pile of yellow constructs.',
    setup:
      'Sinestro has time to learn what scares each opponent. The rings can take care of making those fears look real.',
    scope:
      'Sinestro leads the Yellow Lanterns, including Arkillo and Karu-Sil. We left out the Anti-Monitor and the possessed Kyle Rayner.',
    feat: 'Sinestro’s forces brought the sentient planet Ranx to attack Mogo while the living Green Lantern was wounded.',
    limit:
      'An enemy who can keep a cool head has a chance to get to Sinestro before his Lanterns are all in place.',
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
      'We gave the yellow rings a 9 for depth just counting the regulars. Imagine getting past Arkillo and Karu-Sil and finding another squad behind them. We left the Anti-Monitor out of it.',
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
      'The other team has about as long as it takes Black Bolt to say a word or Stephen Strange to finish a spell.',
    setup:
      'Reed, Tony, T’Challa and Hank can split the work in the lab. Stephen can be ready with a spell in case the science falls short.',
    scope:
      'Black Panther joins Iron Man, Mister Fantastic, Doctor Strange, Black Bolt, Namor, Beast and Captain America when two Earths are on a collision course.',
    feat: 'When an alternate Earth threatened their own, the Illuminati assembled the Infinity Gauntlet. Captain America pushed the other planet away, but the Gems scattered or shattered and his teammates erased his memory of the mission.',
    limit:
      'The Illuminati can spend a long time arguing about who they’re willing to sacrifice. Nobody’s bringing the Infinity Gauntlet to settle it.',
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
      'They can solve a problem as big as two Earths colliding and still end the meeting by wiping Captain America’s memory. Planning gets a 10. Teamwork gets a 5.',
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
      'Johnny Quick and Ultraman can be across the field before most opponents get their bearings. Grid can cut the other team’s communications while they’re at it.',
    setup: 'Owlman can work out which piece of equipment the opposition can least afford to lose. Grid can take it from there.',
    scope:
      'Ultraman, Superwoman, Owlman, Power Ring, Johnny Quick, Deathstorm, Atomica and Grid fight together in Earth-3’s invasion of the main DC universe.',
    feat: 'The Syndicate took control of Earth’s infrastructure. Grid could cut communications and disrupt power while the others hunted down resistance.',
    limit:
      'Grid needs a network to get into. The rest of the Syndicate would have to trust one another to come to the rescue.',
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
      'Johnny Quick and Ultraman are dangerous anywhere. In a city we give their team four extra points because Grid can shut off the lights and the phones before anybody calls for help.',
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
      'It’s hard to watch out for Corvus and Proxima when Ebony Maw has just convinced your strongest teammate to switch sides.',
    setup: 'Give Ebony Maw time to learn who gives the orders and who might be persuaded to ignore them.',
    scope:
      'Corvus Glaive leads Proxima Midnight, Ebony Maw, Supergiant and Black Dwarf. Thanos gives the orders and stays outside the matchup.',
    feat: 'During the invasion of Earth, Ebony Maw compromised Doctor Strange. Supergiant forced Black Bolt to turn his voice against the Illuminati.',
    limit:
      'The generals often go in alone. Black Dwarf found out in Wakanda how badly that can go.',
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
      'A 9 for control might seem generous until you see what Supergiant did with Black Bolt’s voice. The Order only has five members, but sometimes they can borrow your best one.',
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
      'Atrocitus can lead a charge right through the other Lanterns’ shields. The red plasma eats away at the things their rings make.',
    setup:
      'Atrocitus can get everyone to agree on who to hit first. He’ll have a harder time getting them back together for a second pass.',
    scope:
      'Atrocitus commands the original rage-fueled Corps, including Bleez, Laira and Dex-Starr. Hal Jordan’s brief time in red gives them no extra firepower here.',
    feat: 'The Reds captured Sinestro and took him to Ysmault. His own Corps had to come after him.',
    limit:
      'Give one Red Lantern a reason to chase you and a good chunk of the Corps may follow.',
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
      'The Reds can burn their way through a line of power rings. That’s a 9 for impact. Getting them to do something besides chasing the Lantern who made them angry is why planning is down at 4.',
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
      'Lockjaw can put Black Bolt just about anywhere. Crystal and Medusa can keep the opposition busy until the king opens his mouth.',
    setup: 'Karnak can find a crack in the defenses. Given enough time, Maximus can build something to pry it open.',
    scope:
      'This is the royal family of Attilan. Black Bolt and Medusa lead Crystal, Karnak, Gorgon, Triton, Maximus and Lockjaw.',
    feat: 'Karnak found a flaw in the Kree shield over Hala. Inhuman assault teams teleported past it and destroyed the relays, opening the way for Black Bolt’s forces.',
    limit:
      'The royal family had an army and the city of Attilan behind them at Hala. This time it’s just the family.',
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
      'Karnak spotted a flaw in a shield big enough to protect a planet. With Lockjaw there to take the others straight to the weak spot, we gave the family a 9 for planning.',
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
      'Jane has a different power for each of her personalities. Between her and Rebis, the Patrol can keep fighting in some very strange places.',
    setup:
      'Niles can study whatever’s gone wrong and tell Cliff and Jane what to look for once they’re inside.',
    scope:
      'Robotman, Crazy Jane and Rebis go into the field with the Chief, Niles Caulder, directing the team.',
    feat: 'The Patrol pursued the Brotherhood of Dada into a painting that swallowed Paris. Together they lured the Fifth Horseman into the Dada layer, where it became a rocking horse.',
    limit:
      'The Patrol needed the Brotherhood of Dada’s help to get Paris back. They may have to work things out on their own this time.',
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
      'The Doom Patrol helped turn a Horseman of the Apocalypse into a rocking horse. That was a much better use of their time than trying to get Cliff to punch it. We gave them 9 for control.',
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
      'It’s hard to pay attention to Elektra and Agent Venom when a red Hulk is running at you. That’s generally when those two get in.',
    setup: 'Frank can pick a spot where everyone coming their way has to pass through the same narrow gap. Even this small a team can cover one entrance.',
    scope:
      'General Ross leads as Red Hulk, with Elektra, Deadpool, the Punisher and Flash Thompson as Agent Venom.',
    feat: 'In Kata Jaya, Deadpool and the Punisher brought down Madman while Venom slipped inside the dictator’s base to reach Elektra.',
    limit: 'Ross nearly lost the team the first time out by keeping the truth about the Leader to himself.',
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
      'Ross alone gets them most of the way to 7 for impact. After seeing what he kept from his recruits on the very first job, we couldn’t go higher than 4 for teamwork.',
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
      'The Spectre and his five allies once moved the League somewhere even Perpetua couldn’t find them. Do that to the other team and the fight’s over.',
    setup:
      'The council has time to find a place beyond the other team’s reach. They can hide their own people there and bring them back whenever they’re needed.',
    scope:
      'The Spectre, Highfather, Hera, Ganthet, the Phantom Stranger and the wizard Shazam serve on this six-member cosmic council.',
    feat: 'When Perpetua meant to kill the Justice League, the council moved the heroes to safety and cloaked them in its own energy.',
    limit:
      'Even the Quintessence can be caught off guard. Darkseid surprised all six on Earth Omega and took them out.',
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
      'The two 10s for defense and control come from hiding the entire Justice League from Perpetua. The 10 for impact is our biggest guess on this chart. We’re betting the council could move an entire team even if nobody wanted to go.',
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
      'While Moondragon’s in your head, Pip can use the Space Gem to send you just about anywhere.',
    setup: 'Warlock can keep the five Gems miles apart until he needs them. Pip can bring everyone together in an instant.',
    scope:
      'Adam Warlock, Gamora, Drax, Moondragon and Pip guard one Gem apiece. Thanos keeps the Reality Gem separately, so the field team has five Gems and no assembled Gauntlet.',
    feat: 'Warlock lured the Infinity Thrall into wrecking the machinery that fed it. When the exhausted Warlock could barely move, the rest of the Watch teleported everyone off the crashing ship.',
    limit: 'Man-Beast once captured four members and got their own Gems working against them.',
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
      'Five different Infinity Gems make the Watch hard to pin down. We gave them a 10 for control and a 6 for depth. Lose Pip and they lose the Space Gem with him.',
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
      'There’s a Batman with the Flash’s speed, one with a power ring and one with Doomsday’s strength. Those are just three of the seven.',
    setup:
      'The Knights can build a prison for each opponent and make sure the one person who knows how to get them out is stuck in a different one.',
    scope:
      'The Batman Who Laughs leads Red Death, Dawnbreaker, the Drowned, the Merciless, the Devastator and the Murder Machine. This is the original seven, before the leader became the Darkest Knight.',
    feat: 'The Knights split the Justice League across Batcaves tailored to each hero, then took the beaten Leaguers prisoner in Gotham.',
    limit: 'Cyborg got the League out of their traps. Once the prisoners can help each other, the Knights have a much harder fight.',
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
      'They built a separate Batcave to trap each member of the Justice League. It’s hard to make a better case for a 10 in planning.',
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
      'Gladiator can keep the strongest fighter busy while Oracle searches for a mind she can get into. Even in the shadows it’s hard to hide from Manta.',
    setup: 'Gladiator has enough specialists to pick a different opponent for each. He knows to put Manta on the one who likes to hide.',
    scope:
      'We count the Guard members Gladiator took to the moon, including Oracle, Smasher, Hussar, Earthquake, Warstar and Manta. The Shi’ar fleet stays out of it.',
    feat: 'Hussar caught Storm, Manta tracked Nightcrawler in the shadows and Gladiator outlasted Colossus in the X-Men’s trial by combat.',
    limit:
      'The Guard had help from two observers against Wolverine. In the end it was Jean herself who stopped the Phoenix.',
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
      'The squad on the moon was only part of the Guard. Just among those who made the trip, they had somebody to track Nightcrawler and somebody else who could beat Colossus. Depth gets an 8.',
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
      'Even if you’re quick enough to get past Clark, there are several more people in the family who can catch you in midair.',
    setup:
      'John Henry and Natasha Irons can fit the family out with protection against Kryptonite. That puts a lot of Kryptonians back in the air.',
    scope:
      'Clark and Jon Kent fight alongside Supergirl, Superboy, New Super-Man, the Super-Twins and both Steels, John Henry and Natasha Irons.',
    feat: 'As Superman engaged Cyborg Superman, Superboy and Steel fought off drones. Their unlikely ally Metallo tore apart the villain’s new body.',
    limit: 'One piece of Kryptonite could leave most of the rescue work to the two Steels.',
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
      'A 10 for impact is easy to explain when Clark, Jon and Kara can all hit at once. Control drops to 6 because there’s a lot of overlap in what they can do, especially against magic.',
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
      'Ikaris can go a few rounds with just about anybody. While he keeps them busy, Sersi can turn the ground under their feet into quicksand.',
    setup: 'Ikaris can put himself in the path of the first attack while Sprite hides Sersi behind an illusion. That leaves Sersi free to work on a surprise for the second wave.',
    scope:
      'Ikaris and Sprite investigate a murder that draws in Sersi, Kingo, Thena and Gilgamesh. Their investigation takes them from the Eternals’ cities into the Great Machine.',
    feat: 'The group gained the upper hand against Thanos before a teleport scattered them. Ikaris gave his life to stabilize the Great Machine and save Earth.',
    limit:
      'Coming back from the dead takes time and costs a human life. It won’t change who won this fight.',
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
      'Even if the Great Machine never brings anybody back, they can take enough punishment to earn a 9 for defense. The fight’s over by the time anyone gets resurrected.',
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
      'With six people who can fly, Billy and Mary can take on the biggest threat while the others get everyone to safety.',
    setup: 'With practice, Billy can get the whole family in on the same one-two punch he landed with Mary.',
    scope:
      'Billy Batson shares the wizard’s magic with Mary Bromfield, Freddy Freeman, Darla Dudley, Pedro Peña and Eugene Choi.',
    feat: 'Billy and Mary knocked Black Adam away from Darla with a double punch. The siblings then helped civilians escape the monster the Seven Deadly Sins had created.',
    limit:
      'Those six kids are sharing one person’s magic and learning to use it as they go.',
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
      'Billy and Mary hit Black Adam together hard enough to knock him away from Darla. We put impact at 8 and planning at 5. This early on the kids are still figuring out how the magic works.',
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
      'The five heralds can spread out across space and hit the same target from all sides. Getting that far apart also keeps Terrax and the Surfer out of each other’s way.',
    setup:
      'The Surfer can give each herald a different route to the same target. He might even get Terrax to stick to it.',
    scope:
      'Silver Surfer, Firelord, Terrax, Air-Walker and Frankie Raye as Nova join forces to stop Morg. Galactus stays out of their matchup.',
    feat: 'While the others kept Morg occupied, the Surfer persuaded Galactus to withdraw Morg’s Power Cosmic. Terrax then used Morg’s own axe against him.',
    limit: 'Against Morg they needed Galactus to step in, and even then they lost Nova.',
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
      'Having five heralds with the Power Cosmic earns a 10 for impact. Look at how the Surfer and Terrax each wanted to deal with Morg and you’ll see why we stopped at 6 for teamwork.',
  },
]
