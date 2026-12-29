import { arenas, prepTimes } from './scenes.js'
import { arrivals } from './arrivals.js'
import { lookup } from './characters.js'
import { head, nameplate, clean, searchKeys, noMatches, searchBar, selectBox, matchURL, title, icon } from './ui.js'

// Each influence has an attribution. The other pairings are editorial
// parallels only. Publication dates alone cannot establish intent.
const records = [
  [
    13,
    252,
    'Waiting for everyone else',
    'Pietro once compared talking to the rest of us to waiting in line behind someone who can’t work a cash machine. Here’s one person who might make him feel slow.',
  ],
  [
    56,
    55,
    'Why Thanos got bigger',
    'Jim Starlin’s first design for Thanos was a lot leaner. He remembers editor Roy Thomas suggesting he bulk him up, more in the mold of Darkseid.',
    'https://nerdist.com/article/thanos-and-darkseid-parallel-history-comics/',
    'Starlin’s account',
    true,
  ],
  [
    254,
    47,
    'The two Wilsons',
    'Two mercenaries in masks, both carrying swords. Even Wade Wilson and Slade Wilson sound alike. Deadpool co-creator Rob Liefeld disputes the idea that he based the design on Deathstroke.',
    'https://comicbook.com/marvel/news/rob-liefeld-explains-why-deadpool-is-not-deathstroke/',
    'Liefeld’s account',
  ],
  [
    353,
    376,
    'A thousand years of homework',
    'Lunella Lafayette builds gadgets out of whatever she can find around school. Querl Dox has a thousand years of scientific progress on his side.',
    'https://www.dc.com/comics/legion-secret-origin-2011/legion-secret-origin-3',
    'Querl’s twelfth-level intellect',
  ],
  [
    357,
    383,
    'Down to the size of an ant',
    'Hank Pym had to discover a new kind of particle to shrink himself. Ray Palmer did it with a piece of a dead star.',
    'https://www.dc.com/characters/atom',
    'How Ray changes his mass',
  ],
  [
    355,
    388,
    'Who volunteered for this?',
    'The High Evolutionary created the New Men in his lab. The Doom Patrol spent years thinking their powers came from accidents before they found out what Niles Caulder had done.',
    'https://nerdist.com/article/who-is-high-evolutionary-in-guardians-of-the-galaxy-marvel-comics-history-origins-powers/',
    'The making of the New Men',
  ],
  [
    359,
    389,
    'The two Thinkers',
    'The Mad Thinker uses math to predict what you’ll do next. Clifford DeVoe can put on his Thinking Cap and listen in while you decide.',
    'https://www.dc.com/blog/2017/12/05/the-thinker-get-to-know-de-voe',
    'DeVoe’s Thinking Cap',
  ],
  [
    351,
    381,
    'Starting over on Earth',
    'Alexander Luthor Jr. went looking for the perfect Earth. The Maker picked one and went back through its history, quietly crossing heroes off the guest list.',
    'https://comicbook.com/marvel/news/ultimate-invasion-every-marvel-hero-killed-changed-reed-richards-maker/',
    'The Maker’s altered timeline',
  ],
  [
    352,
    51,
    'What’s worth saving?',
    'The Kree kept their greatest minds alive in one computer. Brainiac likes to take a whole city home with him, people and all.',
    'https://time.com/5537334/captain-marvel-aliens-kree-skrull/',
    'The Kree collective mind',
  ],
  [
    357,
    384,
    'Ultron and Amazo’s creators',
    'It’s probably a good thing Hank Pym and Professor Ivo have to fight this one themselves. Neither has had much luck getting his android to follow orders.',
    'https://share.marvel.com/comics/discover/188/ultron-the-living-automaton',
    'Pym’s creation of Ultron',
  ],
  [
    356,
    380,
    'A bet with the Grandmaster',
    'Adrian Veidt bet the future of humanity on a hunch about how people would react to an alien invasion. The Grandmaster once sat down to a game with Death.',
    'https://www.denofgeek.com/comics/thor-ragnarok-who-is-the-grandmaster-and-what-is-the-contest-of-champions/',
    'The Grandmaster’s wager with Death',
  ],
  [
    354,
    391,
    'The science fair final',
    'Hiro Okamura builds toys that even Superman takes seriously. When Valeria Richards designed a panic button, it could move three floors of the Baxter Building.',
    'https://www.dc.com/blog/2022/07/26/power-up-looking-for-mech-pilots-in-the-dc-universe',
    'Hiro’s robot designs',
  ],
  [
    361,
    382,
    'Scientists and stage magicians',
    'The Wizard got famous passing science off as magic. Doctor Sivana’s spent years trying to beat an actual wizard’s champion with a ray gun.',
    'https://www.dc.com/characters/doctor-sivana',
    'Sivana’s scientific arsenal',
  ],
  [
    370,
    47,
    'Off the page',
    'Slade can read a change in someone’s stance. Gwen can read the page they’re on and climb out of the panel if she doesn’t like what she sees.',
    'https://retcon-punch.com/2017/11/15/gwen-is-armed-with-head-canon-in-the-unbelievable-gwenpool-22/',
    'Gwenpool steps outside the panels',
  ],
  [
    366,
    395,
    'An inside job',
    'Jessica Drew turned on the people who trained her at Hydra. Stephanie Brown’s first case as Spoiler was ruining a job for her father, the Cluemaster.',
    'https://nerdist.com/article/spider-woman-comic-book-history-jessica-drew/',
    'Jessica’s years with Hydra',
  ],
  [
    362,
    398,
    'Doctors with pistols',
    'Tommy Elliot is a surgeon who usually carries two pistols. Doctor Nemesis carries a pair too, only his fire hypodermic needles.',
    'https://www.dc.com/characters/hush',
    'Tommy Elliot’s surgical career',
  ],
  [
    372,
    399,
    'High noon in the 31st century',
    'Jonah Hex earned his living with a quick draw in the Old West. Yondu still carries a bow a thousand years from now. His arrow turns when he whistles.',
    'https://www.dc.com/blog/2026-10-08/gunning-for-trouble-five-things-you-didn-t-know-about-jonah-hex',
    'The fastest gun in the Old West',
  ],
  [
    373,
    400,
    'Ice against plasma',
    'Bury Alex Summers under a wall of ice and he can blast his way out with superheated plasma. Tora can make another wall out of the water.',
    'https://comicbook.com/comics/news/x-men-cyclops-family-ranked-power-scott-summers-jean-grey/',
    'How Havok generates plasma',
  ],
  [
    371,
    392,
    'On watch at the Bifrost',
    'Jay Garrick has spent years getting to the scene of a crime before anyone hears him coming. Sneaking up on the watchman of Asgard might be asking a lot.',
    'https://www.dc.com/characters/jay-garrick',
    'Jay Garrick’s first run',
  ],
  [
    369,
    334,
    'A dog and a squirrel',
    'Doreen talked Galactus out of eating Earth. We’d like to think she could settle this one with a tennis ball.',
    'https://comicbook.com/comics/news/the-best-avengers-recruit-of-the-last-20-years-puts-the-mcus-og-heroes-to-shame/',
    'How Doreen handled Galactus',
  ],
  [
    364,
    345,
    'A quick study',
    'David Alleyne picks up skills from people nearby. Tim Drake might be the first detective to realize he’s fighting someone with his own training.',
    'https://comicbook.com/comics/news/young-avengers-members-ranked-power-marvel-comics/',
    'How Prodigy learns new skills',
  ],
  [
    367,
    394,
    'A split second of warning',
    'Cindy’s Silk-Sense gives her a little advance warning. Against Bart Allen, that might be just enough time to put a web where he’s going to be.',
    'https://comicbook.com/comics/news/cindy-moon-silk-most-underrated-spider-hero-spider-man-marvel-comics/',
    'Cindy Moon’s spider-sense',
  ],
  [
    368,
    23,
    'Nine lives and a lucky streak',
    'Imagine Selina picking the lock on a safe just as the alarm fails. If Domino’s in the room, that bit of luck is probably working in someone else’s favor.',
    'https://share.marvel.com/comics/discover/934/domino',
    'Domino’s mercenary career',
  ],
  [
    374,
    175,
    'Two ways into darkness',
    'Tyrone Johnson could open his cloak and swallow a whole room in darkness. Richard Swift would have plenty of material to work with.',
    'https://www.dc.com/blog/2016/11/15/the-flash-who-is-shade',
    'Richard Swift’s shadow powers',
  ],
  [
    307,
    329,
    'New faces under old masks',
    'On Earth-65 it was Gwen Stacy who got the spider bite. In Neo-Gotham it’s Terry McGinnis under the cowl, and his Batsuit can turn invisible.',
    'https://www.thepopverse.com/comics-spider-gwen-stacy-spidergwen-ghost-spider-man-spiderman-marvel',
    'Gwen’s powers',
  ],
  [
    308,
    330,
    'A head start in time',
    'Most opponents have to wonder where the Flash will turn up next. Kang can leave the fight and come back yesterday.',
    'https://share.marvel.com/comics/discover/2358/timeline-of-kang',
    'Kang’s timeline',
  ],
  [
    309,
    331,
    'A family business',
    'Deathstroke’s daughter has two swords. Wolverine’s daughter has claws in her hands, and a spare in each foot.',
    'https://comicbook.com/marvel/news/who-is-x-23-guide-laura-kinney-marvel-comics/',
    'Laura’s claws',
  ],
  [
    312,
    334,
    'A game of fetch',
    'Lockjaw can teleport the Inhuman royal family across the universe. Even Krypto might be a little surprised to find him waiting at the other end of a throw.',
    'https://www.dc.com/characters/krypto',
    'Krypto’s powers',
  ],
  [
    313,
    335,
    'Off the clock',
    'Fury usually has S.H.I.E.L.D. agents a phone call away. Waller can send in the Suicide Squad. This time they have to do the job themselves.',
    'https://www.dc.com/characters/amanda-waller',
    'Waller’s tactics',
  ],
  [
    314,
    336,
    'Smoke and mirrors',
    'Sam Scudder can walk right through a mirror. Quentin Beck can make a solid wall look exactly like one.',
    'https://www.dc.com/blog/2022/03/22/rogues-five-superpowers-that-would-be-handy-in-a-heist',
    'The mirror dimension',
  ],
  [
    315,
    337,
    'Private investigators',
    'Rorschach and Jessica Jones both do their best work after dark. Only one of these detectives can jump to the roof to see who’s following.',
    'https://share.marvel.com/comics/discover/1444/self-contained-stories',
    'Alias Investigations',
  ],
  [
    316,
    43,
    'A change of opponent',
    'The Leader has spent years trying to outsmart the Hulk. Lex usually has Superman to worry about. This time the other guy can check the math.',
    'https://comicbook.com/marvel/news/steve-ditko-10-best-marvel-creations/',
    'The Leader’s origin',
  ],
  [
    317,
    339,
    'Who gets the last volt?',
    'Max Dillon was working on a power line when lightning struck. Leslie Willis was a radio host before she became Livewire. Both can recharge straight from the grid.',
    'https://www.dc.com/blog/2024/04/11/up-to-task-five-other-villains-who-could-kill-the-justice-league',
    'Livewire’s powers',
  ],
  [
    318,
    340,
    'A taste for the hunt',
    'Kraven has a habit of going after animals that might kill him. Nanaue is the son of a shark god.',
    'https://www.dc.com/characters/king-shark',
    'King Shark’s history',
  ],
  [
    319,
    341,
    'Whose sand is it?',
    'Flint Marko turns into sand. Tara Markov can move tons of the stuff with a thought. We’d like a ruling on who gets to move Flint.',
    'https://www.dc.com/blog/2017/04/18/dc-comics-101-why-the-judas-contract-matters',
    'Terra’s powers',
  ],
  [
    320,
    342,
    'Return to sender',
    'If Bullseye misses with a coin, you got lucky. If Digger Harkness misses with a boomerang, duck.',
    'https://www.dc.com/characters/captain-boomerang',
    'Digger’s arsenal',
  ],
  [
    322,
    344,
    'Two experiments gone wrong',
    'Curt Connors was trying to grow back an arm. Kirk Langstrom wanted a bat’s hearing. Each thought he’d test the formula on himself.',
    'https://www.dc.com/graphic-novels/batman-arkham-2015/batman-arkham-man-bat',
    'Man-Bat’s origin',
  ],
  [
    324,
    288,
    'Who’s in charge?',
    'M.O.D.O.K. took over the lab that created him. Grodd has his sights on Gorilla City. Neither telepath is used to taking orders.',
    'https://nerdist.com/article/marvel-modok-explained-antman-and-the-wasp-quantumania-comics-mcu/',
    'M.O.D.O.K.’s headband',
  ],
  [
    328,
    350,
    'Wings of fire',
    'The Vulture built a set of wings so he could rob people from the air. Firefly went with a jetpack and a flamethrower.',
    'https://www.dc.com/comics/batman-streets-of-gotham-2009/batman-streets-of-gotham-2',
    'Firefly in Gotham',
  ],
  [
    181,
    38,
    'Eight weeks apart',
    'The android Red Tornado and the Vision made their debuts eight weeks apart in 1968. Both went on to join the team they’d been sent to destroy.',
    'https://50yearoldcomics.com/2018/09/23/avengers-58-november-1968/',
    'Publication history',
  ],
  [
    188,
    15,
    'Kings of Atlantis',
    'Each publisher has a king of Atlantis. You can tell them apart by the little wings on Namor’s ankles. They work.',
    'https://nerdist.com/article/aquaman-sub-mariner-parallel-comics-histories/',
    'Parallel histories',
  ],
  [
    23,
    250,
    'A pair of cat burglars',
    'A jewel thief in a catsuit falls for the local superhero. It happened to Batman and Spider-Man. As for Felicia’s knack for causing bad luck, writer Marv Wolfman credits a Tex Avery cartoon.',
    'https://www.inquirer.com/philly/entertainment/20140616_Comic_book_legend_Marv_Wolfman_looks_forward_to_Wizard_Philly_2014.html',
    'Wolfman interview',
  ],
  [
    165,
    256,
    'Out of the swamp',
    'Alec Holland and Ted Sallis were both scientists running for their lives when they ended up in the swamp. What came out is a much longer story.',
  ],
  [
    7,
    76,
    'Space cops',
    'A power ring made John Stewart responsible for a sector of space. Richard Rider was still in high school when a dying Nova gave him the job.',
  ],
  [
    12,
    225,
    'School on Monday',
    'Static co-creator Dwayne McDuffie had the teenage Peter Parker in mind when he was working on Virgil Hawkins. Saving the neighborhood still leaves you with homework.',
    'https://dcanimated.com/static-shock/static-backstage/static-backstage-interviews-mcduffiewf/',
    'McDuffie interview',
    true,
  ],
  [
    17,
    18,
    'The trick shot',
    'Oliver Queen keeps a boxing glove in his quiver. Clint Barton has an arrow that can put a net over a car. Sooner or later somebody’s going to run out of tricks.',
    'https://www.dc.com/blog/2024/04/25/emerald-arsenal-green-arrows-five-best-trick-arrows',
    'Oliver’s arrows',
  ],
  [
    236,
    210,
    'Homemade armor',
    'John Henry Irons built a suit to carry on Superman’s work after he died. Riri Williams built hers at MIT before she’d even met Tony Stark.',
    'https://share.marvel.com/comics/discover/2498/every-ironheart-armor',
    'Ironheart’s armor',
  ],
  [
    190,
    1,
    'Superman’s opposite number',
    'Roy Thomas needed a counterpart for each member of the Justice League when he created the Squadron Sinister. Hyperion got Superman’s spot. We’re using the later Marcus Milton version here.',
    'https://www.gamesradar.com/squadron-supreme-explained/',
    'Squadron history',
    true,
  ],
  [
    85,
    30,
    'The sorcerers’ teachers',
    'Stephen Strange had the Ancient One. Kent Nelson studied with Nabu, who still has a say in things whenever Kent puts on the Helmet of Fate.',
    'https://www.dc.com/blog/2022/10/13/paging-doctor-fate-meet-d-cs-sorcerer-superhero',
    'DC on the two doctors',
  ],
  [
    16,
    11,
    'A week to prepare',
    'Both men can afford to build just about anything they dream up. Try this fight cold, then give Bruce a week with the Batcomputer and T’Challa a week in his lab.',
    'https://comicbook.com/comicbook/news/why-the-black-panther-is-marvels-answer-to-batman/',
    'Character comparison',
  ],
  [
    66,
    1,
    'The man behind the cape',
    'Bob Reynolds can fly and lift mountains just like Clark. Part of him is terrified of what happens when people remember he’s the Sentry.',
    'https://comicbook.com/marvel/news/thunderbolts-sentry-creator-interview-exclusive/',
    'Paul Jenkins interview',
  ],
  [
    193,
    56,
    'Thanos’s first look',
    'Darkseid usually gets the comparison. Jim Starlin says the New God he originally had in mind when he drew Thanos was Metron.',
    'https://comicbookhistorians.com/jim-starlin-biographical-interview-by-alex-grand/',
    'Starlin interview',
    true,
  ],
  [
    255,
    40,
    'One fall decides it',
    'Grundy has a habit of coming back from the dead. The Hulk’s done it too. For this one, we’re calling the fight the first time either of them stays down.',
  ],
  [
    249,
    26,
    'The armor workshop',
    'Tony Stark’s name is on the factory. Curtis Metcalf had to build his armor in secret because the man who owned the place was the guy he planned to fight.',
  ],
  [
    251,
    20,
    'Two ways to work a case',
    'Renee Montoya learned to follow a suspect in Gotham. Matt Murdock can hear the heartbeat of the detective following him.',
  ],
  [
    253,
    212,
    'Brazilian firepower',
    'Beatriz da Costa and Roberto da Costa share a last name and a home country. Look for Bea’s green flames and Roberto’s jet-black silhouette.',
  ],
  [
    7,
    73,
    'Light takes shape',
    'John Stewart can build a prison out of green light. Wendell Vaughn’s Quantum Bands can absorb energy. He might be out in time for dinner.',
  ],
  [
    225,
    201,
    'A shock to the system',
    'Virgil Hawkins can send a shock through a metal fence. For a venom strike, Miles Morales has to get close enough to touch you.',
  ],
  [
    2,
    39,
    'Lightning strikes twice',
    'Billy Batson can bring down lightning with one word. Thor can have a storm waiting for him when it arrives.',
  ],
  [
    3,
    134,
    'Warriors of myth',
    'Diana grew up among the Amazons. Brunnhilde rode with the Valkyries, choosing warriors for Valhalla. Both know their way around an enchanted sword.',
  ],
  [
    29,
    28,
    'Keeping a spell together',
    'Raven spent years learning to live with her father Trigon’s influence. Wanda had Agatha Harkness to teach her what she could do with a hex.',
  ],
  [
    51,
    52,
    'A year in the lab',
    'Give Brainiac and Ultron a year to prepare and it’s hard to imagine either of them showing up with just one body.',
  ],
  [
    72,
    1,
    'A Superboy in space',
    'Marvel’s Imperial Guard was a nod to the Legion of Super-Heroes. Gladiator filled Superboy’s spot. He’s facing a grown-up Clark Kent here.',
    'https://www.gamesradar.com/heroes-reborn-gives-marvel-its-own-superboy-and-legion-of-super-heroes/',
    'Imperial Guard history',
    true,
  ],
  [
    8,
    99,
    'Hard to keep down',
    'Logan has come back from some pretty ugly injuries. Lobo has come back from a drop of blood. Getting the other guy out of the arena might be easier.',
  ],
  [
    57,
    78,
    'Judgment day',
    'The Spectre carries out divine vengeance. The Living Tribunal can pass judgment on an entire universe. For once, each of them has to answer to somebody.',
  ],
  [
    27,
    182,
    'A life in magic',
    'Zatanna learned the family trade backstage with her father. Clea grew up in the Dark Dimension, where her uncle Dormammu ruled.',
  ],
  [
    213,
    230,
    'Reading the body',
    'Give Maya Lopez a good look at a move and she can do it herself. Cass can usually see it coming before the first punch.',
  ],
  [
    206,
    247,
    'Masters of the fist',
    'Lady Shiva has made a career of seeking out the best hand-to-hand fighters alive. It’d be a shame if she never got a round with Shang-Chi.',
  ],
  [
    223,
    71,
    'The darkness inside',
    'Martin Li can turn your best friend against you with a touch. Eclipso likes to wait for someone to get angry.',
  ],
  [
    215,
    235,
    'Give it back',
    'Bishop can store energy and shoot it back. Raquel’s belt turns a hard hit into a stronger shield. Either might regret going first.',
  ],
  [
    36,
    85,
    'Sharing a mind',
    'Jean Grey has the Phoenix Force in her head. Kent Nelson has Nabu. In both cases the person wearing the costume has had to fight for control.',
  ],
  [
    25,
    26,
    'Armor and identity',
    'Tony can hang up the armor at the end of the day. For Victor Stone the machines are part of his body and a big part of what keeps him alive.',
  ],
  [
    189,
    10,
    'Borrowed power',
    'Mari can borrow a cheetah’s speed. Rogue can borrow Mari’s powers by touching her, if she can catch her.',
  ],
  [
    214,
    233,
    'A workshop each',
    'Forge can picture a working machine before he knows how to build it. Michael Holt usually has a few flying computers on hand to help him test an idea.',
  ],
  [
    32,
    228,
    'Green light and cosmic energy',
    'Jessica Cruz can put a wall of green light between herself and Carol Danvers. Carol’s been known to absorb more than a wall’s worth of energy.',
  ],
  [
    156,
    242,
    'Deep freeze',
    'Miiyahbin Marten’s powers change with the seasons. We picked winter for her meeting with Bobby Drake, who can rebuild his body out of ice.',
  ],
  [
    20,
    9,
    'Sound and fury',
    'Daredevil can fight in the dark by listening to someone breathe. Against a woman who can knock down a wall with her voice, that hearing could be a problem.',
  ],
  [
    24,
    229,
    'A blade with a past',
    'Elektra’s sai are good for trapping a sword between the prongs. Katana’s sword has a habit of trapping souls.',
  ],
  [
    13,
    205,
    'Racing a beam of light',
    'Monica Rambeau can become light. If Wally catches her, she can always try switching to radio waves.',
  ],
  [
    43,
    44,
    'The armored masterminds',
    'Lex has Superman. Victor has Reed Richards. Imagine how much work these two could get done if they spent a year thinking about each other instead.',
  ],
  [
    19,
    203,
    'Taking the lead',
    'Dick Grayson has been Batman. Sam Wilson has been Captain America. For this fight Dick’s back in the Nightwing suit and Sam has his Falcon wings.',
  ],
  [
    234,
    130,
    'Strength of legend',
    'Nubia trained with the Amazons and went on to rule them. Hercules made a name for himself wrestling everything from giants to the Nemean Lion.',
  ],
  [
    14,
    3,
    'Shield against bracelets',
    'When Steve Rogers throws his shield, he counts on knowing where it’ll bounce. Diana can change the angle with a flick of her wrist.',
  ],
  [
    187,
    202,
    'Stretching the limits',
    'Kamala can make a fist as big as a car. Eel O’Brian can make himself look like the car, right down to the tires.',
  ],
  [
    4,
    181,
    'Masters of the wind',
    'Ororo can change the weather over an entire city. Red Tornado can start a cyclone right where he’s standing.',
  ],
  [
    227,
    210,
    'Armor with a mind',
    'Riri Williams designed every piece of her armor at MIT. Jaime Reyes sometimes has to argue with the alien scarab that makes his.',
  ],
  [
    101,
    102,
    'The stuff of dreams',
    'Every time somebody goes to sleep they enter Dream’s territory. If the dream turns frightening, Nightmare has an interest in it too.',
  ],
  [
    103,
    98,
    'Two Deaths',
    'Most people meet Death once. Here the woman with the ankh from The Sandman meets the cosmic being Thanos fell in love with.',
  ],
  [
    37,
    166,
    'Mind to mind',
    'J’onn and Charles can each keep a whole team in touch by thought. On the astral plane, Charles might get a fair fight against someone who can lift a building.',
  ],
  [
    150,
    169,
    'A pact with hell',
    'Johnny Blaze has Zarathos to contend with. Jason Blood has Etrigan. That’s a lot of hellfire for a fight between two men.',
  ],
  [
    31,
    32,
    'Energy in flight',
    'Kara gets her strength from yellow sunlight. Carol can take in energy from all kinds of sources, possibly including Kara’s heat vision.',
  ],
  [
    53,
    120,
    'Unstoppable force',
    'Doomsday fought Superman to the death in Metropolis. Juggernaut draws his strength from Cyttorak, a god who makes sure that once Cain Marko starts running, he’s very hard to stop.',
  ],
  [
    257,
    187,
    'The limits of stretch',
    'Reed Richards can slide under a door. Plastic Man could be the door.',
  ],
  [
    258,
    7,
    'Force fields',
    'Sue Storm and John Stewart can each put up a wall in midair. His lights up bright green. You usually find hers by walking into it.',
  ],
  [
    259,
    135,
    'A matter of heat',
    'Johnny Storm can set the sky on fire. Firestorm could change the chemical makeup of the air he needs to keep it burning.',
  ],
  [
    260,
    255,
    'The second round',
    'Ben Grimm could box long before his fists turned to rock. A ten-count would settle this match, though it’s never kept Solomon Grundy out of a rematch.',
  ],
  [
    263,
    231,
    'Below eye level',
    'Scott Lang and Ryan Choi can both slip under a locked door. Scott can bring an army of ants with him. Ryan can put his full weight behind a very small fist.',
  ],
  [
    264,
    232,
    'A sting in the air',
    'Janet van Dyne helped found the Avengers. Karen Beecher built a suit to give the Teen Titans trouble and wound up joining them. Both got the wings and the sting.',
  ],
  [
    284,
    46,
    'Faces in the crowd',
    'Gar can turn into almost any animal. Raven Darkhölme can turn into somebody you’ve known all your life.',
  ],
  [
    306,
    52,
    'A body to spare',
    'Hank Henshaw can move his mind from machine to machine. The spare bodies Ultron keeps for emergencies might come in handy for both of them.',
  ],
]
export const counterparts = records.map(([left, right, topic, text, url, source, influence]) => ({
  a: lookup.get(left),
  b: lookup.get(right),
  topic,
  text,
  url,
  source,
  kind: influence ? 'inspiration' : 'parallel',
}))
const recentPairs = counterparts.filter(({ a, b }) => arrivals.has(a.id) || arrivals.has(b.id))
const pairKeywords = new Map(counterparts.map((pair) => {
  const { a, b, topic, text } = pair
  const names = [a, b].flatMap((c) => [c.name, c.identity, c.version, ...c.abilities, ...(c.aliases || [])])
  return [pair, searchKeys([...names, topic, text, a.name + ' vs ' + b.name, b.name + ' vs ' + a.name])]
}))
export const pairKinds = {
  all: 'All connections',
  recent: 'New matchups',
  parallel: 'Parallels',
  inspiration: 'Documented influences',
}
export const pairFilter = () => ({ search: '', kind: 'all' })
export function pairFor(a, b) {
  return counterparts.find((x) => (x.a === a && x.b === b) || (x.a === b && x.b === a))
}
export function related(c) {
  return counterparts.filter(({ a, b }) => c === a || c === b).map(({ a, b }) => (c === a ? b : a))
}
function pairNote(kind, scene) {
  const next = new URLSearchParams({ view: 'counterparts' })
  const all = kind === 'recent'
  if (!all) next.set('kind', 'recent')
  if (scene.arena !== 'neutral') next.set('arena', scene.arena)
  if (scene.prep !== 'none') next.set('prep', scene.prep)
  const action = all ? 'See all ' + counterparts.length + ' pairs' : 'See the ' + recentPairs.length + ' new matchups'
  return 'Pick a pair to put it to a vote. <a class="new-link" data-duel href="/?' + next + '">' + action + '</a>'
}
export function pairList(q, scene) {
  return `<section class="library pairs-page">
    ${title('Comic', 'counterparts')}
    <p class="subheading">${pairNote(q.kind, scene)}</p>
    <div class="browser">
      <p class="editor-line">For <b>documented influences</b>, we found an account of how one character helped inspire the other. <b>Parallels</b> are similarities we noticed.</p>
      <div class="filters">
        ${searchBar('Name, power or theme', 'Find counterparts')}
        ${selectBox('Connection', 'kind', pairKinds, q.kind)}
      </div>
      <div class="roster-meta"></div><div class="browse-results"></div>
    </div>
  </section>`
}
export function twinPanel(a, b, scene, eager = false) {
  const side = (c) => `<span class="duo-side">${head(c, eager)}${nameplate(c)}</span>`
  return `<a class="duo" data-duel href="${matchURL(a, b, scene)}" aria-label="Vote on ${a.name} versus ${b.name}">
      ${side(a)}<img src="/art/vs.webp?v=6" class="duo-vs" loading="lazy" alt="vs">${side(b)}
    </a>`
}
function pairCard(p, scene, index) {
  const { a, b, topic, text, source, url } = p
  return `<article class="pair-card ${p.kind}">
    <header><span>${p.kind === 'inspiration' ? 'Documented influence' : 'Parallel'}</span><h2>${topic}</h2></header>
    ${twinPanel(a, b, scene, index < 3)}
    <p>${text}${source ? ` <a class="inline-source" href="${url}" rel="noopener noreferrer" target="_blank">${source}</a>` : ''}</p>
    <div class="pair-bottom">
      <button class="citation" data-action="pair-info" data-id="${a.id}" data-vs="${b.id}">Both profiles</button>
      <a class="small-button" data-duel href="${matchURL(a, b, scene)}" aria-label="Open ${a.name} vs ${b.name}">${icon('ballot')} Match up</a>
    </div>
  </article>`
}
export function findPairs(q) {
  const term = clean(q.search)
  const pairs = q.kind === 'recent' ? recentPairs : counterparts
  return pairs.filter((pair) => {
    if (q.kind !== 'recent' && q.kind !== 'all' && q.kind !== pair.kind) return false
    return !term || pairKeywords.get(pair).some((key) => key.startsWith(term))
  })
}
export function fillPairs(root, q, scene) {
  const matches = findPairs(q)
  root.querySelector('.subheading').innerHTML = pairNote(q.kind, scene)
  root.querySelector('.roster-meta').innerHTML =
    `<span aria-live="polite">${matches.length} ${matches.length === 1 ? 'pair' : 'pairs'}</span>
    <button class="text-tool" data-action="scene">${icon('change')} ${arenas[scene.arena].label} · ${prepTimes[scene.prep].label}</button>`
  root.querySelector('.browse-results').innerHTML = matches.length
    ? `<div class="pair-grid">${matches.map((p, i) => pairCard(p, scene, i)).join('')}</div>`
    : noMatches()
}
