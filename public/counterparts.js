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
    'A blink too late',
    'Pietro sees a world that moves in slow motion. Wally draws on the Speed Force. Who can make the other slow down?',
  ],
  [
    56,
    55,
    'The cosmic tyrants',
    'Jim Starlin recalled that editor Roy Thomas suggested a bigger, Darkseid-like build for Thanos. What happens without the Infinity Gems?',
    'https://nerdist.com/article/thanos-and-darkseid-parallel-history-comics/',
    'Starlin’s account',
    true,
  ],
  [
    254,
    47,
    'The two Wilsons',
    'Slade Wilson and Wade Wilson both take contracts and carry swords. Rob Liefeld disputes the idea that one design came from the other.',
    'https://comicbook.com/marvel/news/rob-liefeld-explains-why-deadpool-is-not-deathstroke/',
    'Liefeld’s account',
  ],
  [
    353,
    376,
    'A genius in every century',
    'Lunella builds gadgets from scrap. Querl Dox puts a twelfth-level intellect to work for the Legion. Can Moon Girl crack a force field from the future?',
    'https://www.dc.com/comics/legion-secret-origin-2011/legion-secret-origin-3',
    'Querl’s twelfth-level intellect',
  ],
  [
    357,
    383,
    'Big hits in miniature',
    'Hank Pym discovered Pym particles. Ray Palmer fashioned a white dwarf lens. Which scientist can land the heavier punch at the size of an ant?',
    'https://www.dc.com/characters/atom',
    'How Ray changes his mass',
  ],
  [
    355,
    388,
    'The human experiment',
    'Herbert Wyndham created the New Men. Niles Caulder engineered the accidents that made the Doom Patrol. Can the Chief turn the geneticist into a test subject?',
    'https://nerdist.com/article/who-is-high-evolutionary-in-guardians-of-the-galaxy-marvel-comics-history-origins-powers/',
    'The making of the New Men',
  ],
  [
    359,
    389,
    'A penny for your thoughts',
    'The Mad Thinker calculates a rival’s next move. Clifford DeVoe’s Thinking Cap lets him read minds. Which Thinker can make the other second-guess himself?',
    'https://www.dc.com/blog/2017/12/05/the-thinker-get-to-know-de-voe',
    'DeVoe’s Thinking Cap',
  ],
  [
    351,
    381,
    'Architects of a better Earth',
    'The Maker rewrote the origins of a world’s heroes. Alexander Luthor Jr. hunted for a perfect Earth. Which architect gets to choose where the other ends up?',
    'https://comicbook.com/marvel/news/ultimate-invasion-every-marvel-hero-killed-changed-reed-richards-maker/',
    'The Maker’s altered timeline',
  ],
  [
    352,
    51,
    'Civilizations under glass',
    'The Supreme Intelligence holds generations of Kree minds. Brainiac bottles whole cities. Can a collector put an empire’s worth of thought on a shelf?',
    'https://time.com/5537334/captain-marvel-aliens-kree-skrull/',
    'The Kree collective mind',
  ],
  [
    357,
    384,
    'When the inventors fight',
    'Hank Pym built Ultron. Professor Ivo built Amazo. With both androids sitting this one out, can Giant-Man get a grip on a scientist who conquered death?',
    'https://share.marvel.com/comics/discover/188/ultron-the-living-automaton',
    'Pym’s creation of Ultron',
  ],
  [
    356,
    380,
    'One last wager',
    'The Grandmaster once gambled with Death. Adrian Veidt gambled with the future of humanity. Can Ozymandias get a cosmic Elder to play by his rules?',
    'https://www.denofgeek.com/comics/thor-ragnarok-who-is-the-grandmaster-and-what-is-the-contest-of-champions/',
    'The Grandmaster’s wager with Death',
  ],
  [
    354,
    391,
    'The science fair final',
    'Valeria Richards grew up in the Baxter Building. Hiro Okamura builds toys fit for Superman. Can a remote-controlled toy get past Val’s force field?',
    'https://www.dc.com/blog/2022/07/26/power-up-looking-for-mech-pilots-in-the-dc-universe',
    'Hiro’s robot designs',
  ],
  [
    361,
    382,
    'A little stage magic',
    'Bentley Wittman made a career out of scientific stage tricks. Sivana built weapons to fight a champion of magic. Can a ray gun bring down a flying Wizard?',
    'https://www.dc.com/characters/doctor-sivana',
    'Sivana’s scientific arsenal',
  ],
  [
    370,
    47,
    'Off the page',
    'Deathstroke reads a fight from the slightest shift in someone’s stance. Gwenpool reads the page they’re on. Where does a mercenary aim between panels?',
    'https://retcon-punch.com/2017/11/15/gwen-is-armed-with-head-canon-in-the-unbelievable-gwenpool-22/',
    'Gwenpool steps outside the panels',
  ],
  [
    366,
    395,
    'An inside job',
    'Jessica Drew turned on Hydra. Stephanie Brown put on a mask to foil her father’s crimes. Can Gotham’s Spoiler get the drop on a trained spy?',
    'https://nerdist.com/article/spider-woman-comic-book-history-jessica-drew/',
    'Jessica’s years with Hydra',
  ],
  [
    362,
    398,
    'A second opinion',
    'James Bradley carries hypodermic guns. Surgeon Tommy Elliot favors twin pistols. In a duel between doctors, who spots the first opening?',
    'https://www.dc.com/characters/hush',
    'Tommy Elliot’s surgical career',
  ],
  [
    372,
    399,
    'High noon in the 31st century',
    'Yondu guards the galaxy with a bow. Jonah Hex hunted bounties in the Old West. Can the quickest draw beat an arrow that turns on a whistle?',
    'https://www.dc.com/blog/2026-10-08/gunning-for-trouble-five-things-you-didn-t-know-about-jonah-hex',
    'The fastest gun in the Old West',
  ],
  [
    373,
    400,
    'A sudden thaw',
    'Alex Summers turns cosmic energy into searing plasma. Tora Olafsdotter raises walls of ice. Who gets the advantage when the first wall turns to steam?',
    'https://comicbook.com/comics/news/x-men-cyclops-family-ranked-power-scott-summers-jean-grey/',
    'How Havok generates plasma',
  ],
  [
    371,
    392,
    'A footstep ahead',
    'Heimdall stands watch over the Bifrost. Jay Garrick was the first Flash to patrol Keystone City. Can the keenest ears in Asgard catch a speedster?',
    'https://www.dc.com/characters/jay-garrick',
    'Jay Garrick’s first run',
  ],
  [
    369,
    334,
    'A dog and a squirrel',
    'Doreen Green once talked Galactus out of eating Earth. Krypto can hear a call for help from miles away. Can Squirrel Girl talk a Superdog out of a fight?',
    'https://comicbook.com/comics/news/the-best-avengers-recruit-of-the-last-20-years-puts-the-mcus-og-heroes-to-shame/',
    'How Doreen handled Galactus',
  ],
  [
    364,
    345,
    'A quick study',
    'David Alleyne absorbs skills from people nearby. Tim Drake deduced Batman’s identity as a kid. Can Red Robin spot his own training in an opponent’s moves?',
    'https://comicbook.com/comics/news/young-avengers-members-ranked-power-marvel-comics/',
    'How Prodigy learns new skills',
  ],
  [
    367,
    394,
    'A split second of warning',
    'Cindy Moon senses danger before it lands. Bart Allen grew up racing through a virtual world. Can Silk get a web into the path of Impulse?',
    'https://comicbook.com/comics/news/cindy-moon-silk-most-underrated-spider-hero-spider-man-marvel-comics/',
    'Cindy Moon’s spider-sense',
  ],
  [
    368,
    23,
    'Nine lives and a lucky streak',
    'Domino takes jobs with impossible odds. Catwoman slips through impossible security. Can a master thief steal the edge from a mutant who bends luck?',
    'https://share.marvel.com/comics/discover/934/domino',
    'Domino’s mercenary career',
  ],
  [
    374,
    175,
    'Two ways into darkness',
    'Cloak opens a door to the Darkforce Dimension. The Shade turns shadows into solid objects. If both step into the dark, who can close the way out?',
    'https://www.dc.com/blog/2016/11/15/the-flash-who-is-shade',
    'Richard Swift’s shadow powers',
  ],
  [
    307,
    329,
    'New faces under old masks',
    'Gwen got the spider bite on Earth-65. Terry got the Batsuit in Neo-Gotham. Can spider-sense pick up an invisible Batman?',
    'https://www.thepopverse.com/comics-spider-gwen-stacy-spidergwen-ghost-spider-man-spiderman-marvel',
    'Gwen’s powers',
  ],
  [
    308,
    330,
    'A head start in time',
    'Barry Allen can run through time. Kang can pick the instant he returns to a fight. Whose clock sets the pace?',
    'https://share.marvel.com/comics/discover/2358/timeline-of-kang',
    'Kang’s timeline',
  ],
  [
    309,
    331,
    'Claws against swords',
    'Wolverine’s daughter faces Deathstroke’s daughter. If Rose Wilson pins both of Laura Kinney’s hands, has she stopped all the claws?',
    'https://comicbook.com/marvel/news/who-is-x-23-guide-laura-kinney-marvel-comics/',
    'Laura’s claws',
  ],
  [
    312,
    334,
    'A game of fetch',
    'One guards the Inhuman royal family. The other flies with Superman. Does a dog who can jump across space even need to give chase?',
    'https://www.dc.com/characters/krypto',
    'Krypto’s powers',
  ],
  [
    313,
    335,
    'Directors in the field',
    'Nick Fury runs S.H.I.E.L.D. Amanda Waller runs Task Force X. With no agents to call in, who can bluff the other into surrender?',
    'https://www.dc.com/characters/amanda-waller',
    'Waller’s tactics',
  ],
  [
    314,
    336,
    'Smoke and mirrors',
    'Quentin Beck can fake a roomful of reflections. Sam Scudder can step through a real one. Who sees through the trick first?',
    'https://www.dc.com/blog/2022/03/22/rogues-five-superpowers-that-would-be-handy-in-a-heist',
    'The mirror dimension',
  ],
  [
    315,
    337,
    'Following the same lead',
    'Jessica Jones follows leads for a living. Rorschach follows them whatever the cost. When each detective is the other’s target, who spots the tail?',
    'https://share.marvel.com/comics/discover/1444/self-contained-stories',
    'Alias Investigations',
  ],
  [
    316,
    43,
    'A problem that thinks back',
    'The Leader designs weapons to stop the Hulk. Lex Luthor builds armor to fight Superman. Which inventor fares better against another genius?',
    'https://comicbook.com/marvel/news/steve-ditko-10-best-marvel-creations/',
    'The Leader’s origin',
  ],
  [
    317,
    339,
    'Who gets the last volt?',
    'A power line changed Max Dillon’s life. Lightning changed radio host Leslie Willis. If each can feed on electricity, who risks firing first?',
    'https://www.dc.com/blog/2024/04/11/up-to-task-five-other-villains-who-could-kill-the-justice-league',
    'Livewire’s powers',
  ],
  [
    318,
    340,
    'A taste for the hunt',
    'Kraven hunts the most dangerous prey he can find. Nanaue is the son of a shark god. When they pick up each other’s scent, who gives chase?',
    'https://www.dc.com/characters/king-shark',
    'King Shark’s history',
  ],
  [
    319,
    341,
    'Whose sand is it?',
    'Tara Markov can move the earth. Flint Marko can turn his body into sand. Who controls the grains when they both try to move them?',
    'https://www.dc.com/blog/2017/04/18/dc-comics-101-why-the-judas-contract-matters',
    'Terra’s powers',
  ],
  [
    320,
    342,
    'Return to sender',
    'Bullseye can turn a coin into a weapon. Captain Boomerang can miss on purpose. Which throw is more dangerous on the way back?',
    'https://www.dc.com/characters/captain-boomerang',
    'Digger’s arsenal',
  ],
  [
    322,
    344,
    'Two cures gone wrong',
    'Curt Connors wanted his arm back. Kirk Langstrom wanted a bat’s hearing. Which scientist got the better deal when he tested his own serum?',
    'https://www.dc.com/graphic-novels/batman-arkham-2015/batman-arkham-man-bat',
    'Man-Bat’s origin',
  ],
  [
    324,
    288,
    'A battle of wills',
    'M.O.D.O.K. seized control of A.I.M. Grodd wants Gorilla City. What happens when two telepaths used to giving orders try to command each other?',
    'https://nerdist.com/article/marvel-modok-explained-antman-and-the-wasp-quantumania-comics-mcu/',
    'M.O.D.O.K.’s headband',
  ],
  [
    328,
    350,
    'Wings of fire',
    'Both men built their own way into the sky. Adrian Toomes brought wings. Garfield Lynns brought a flamethrower. How close can Vulture get?',
    'https://www.dc.com/comics/batman-streets-of-gotham-2009/batman-streets-of-gotham-2',
    'Firefly in Gotham',
  ],
  [
    181,
    38,
    'Two androids, one mission',
    'Both were sent to destroy a team they later joined. The android Red Tornado and the Vision debuted just eight weeks apart in 1968.',
    'https://50yearoldcomics.com/2018/09/23/avengers-58-november-1968/',
    'Publication history',
  ],
  [
    188,
    15,
    'Kings of Atlantis',
    'Two rulers of Atlantis with different kingdoms. Namor can take the fight into the air. Arthur can call on life beneath the waves.',
    'https://nerdist.com/article/aquaman-sub-mariner-parallel-comics-histories/',
    'Parallel histories',
  ],
  [
    23,
    250,
    'A pair of cat burglars',
    'Jewels, rooftops and a soft spot for a local hero. Black Cat writer Marv Wolfman traced Felicia’s luck to a Tex Avery cartoon.',
    'https://www.inquirer.com/philly/entertainment/20140616_Comic_book_legend_Marv_Wolfman_looks_forward_to_Wizard_Philly_2014.html',
    'Wolfman interview',
  ],
  [
    165,
    256,
    'Out of the swamp',
    'Two scientists met disaster in a swamp. One creature speaks for plant life. The other follows the strongest emotion in the room.',
  ],
  [
    7,
    76,
    'On cosmic patrol',
    'John Stewart and Richard Rider both wear the uniform of an interstellar police force. One carries a power ring, the other the Nova Force.',
  ],
  [
    12,
    225,
    'School after a showdown',
    'Dwayne McDuffie cited teenage Peter Parker as an influence on his early idea for Static. Both have to finish their homework after saving the neighborhood.',
    'https://dcanimated.com/static-shock/static-backstage/static-backstage-interviews-mcduffiewf/',
    'McDuffie interview',
    true,
  ],
  [
    17,
    18,
    'The trick shot',
    'A net, a flare or an explosive tip? Oliver Queen and Clint Barton each have a whole tool kit in a quiver.',
    'https://www.dc.com/blog/2024/04/25/emerald-arsenal-green-arrows-five-best-trick-arrows',
    'Oliver’s arrows',
  ],
  [
    236,
    210,
    'Steel and circuits',
    'John Henry Irons and Riri Williams each saw a hero in the sky and built a suit of armor to follow. His hammer meets her repulsors.',
    'https://share.marvel.com/comics/discover/2498/every-ironheart-armor',
    'Ironheart’s armor',
  ],
  [
    190,
    1,
    'A mirror of Superman',
    'Roy Thomas created the Squadron Sinister as a mirror of the Justice League. Hyperion filled Superman’s place. This matchup features the later Marcus Milton.',
    'https://www.gamesradar.com/squadron-supreme-explained/',
    'Squadron history',
    true,
  ],
  [
    85,
    30,
    'Doctors of magic',
    'One learned from the Ancient One. The other wears the Helmet of Fate and shares a mind with Nabu. Whose spell gets through first?',
    'https://www.dc.com/blog/2022/10/13/paging-doctor-fate-meet-d-cs-sorcerer-superhero',
    'DC on the two doctors',
  ],
  [
    16,
    11,
    'A plan for every fight',
    'Wealth, martial arts and custom equipment give both hunters an edge in the dark. Give each a week to study the other and try again.',
    'https://comicbook.com/comicbook/news/why-the-black-panther-is-marvels-answer-to-batman/',
    'Character comparison',
  ],
  [
    66,
    1,
    'The burden of power',
    'Two caped figures with the strength to move mountains. Bob Reynolds has to keep his darker half in check every time he takes flight.',
    'https://comicbook.com/marvel/news/thunderbolts-sentry-creator-interview-exclusive/',
    'Paul Jenkins interview',
  ],
  [
    193,
    56,
    'The man in the chair',
    'Before the broad shoulders, there was the visor. Jim Starlin identified Metron as an early visual influence on Thanos.',
    'https://comicbookhistorians.com/jim-starlin-biographical-interview-by-alex-grand/',
    'Starlin interview',
    true,
  ],
  [
    255,
    40,
    'A clash of giants',
    'Two towering brawlers who have come back from the dead. This fight ends when one can no longer stand. A return from the grave can wait.',
  ],
  [
    249,
    26,
    'The armor workshop',
    'Two engineers go to war in machines of their own making. Tony Stark has a company behind him. Curtis Metcalf built his suit under his boss’s nose.',
  ],
  [
    251,
    20,
    'Justice after dark',
    'A Gotham detective and a Hell’s Kitchen lawyer both go looking for trouble after work. How far will the right lead take a fighter against radar senses?',
  ],
  [
    253,
    212,
    'Brazilian firepower',
    'A pair of Brazilian heroes take to the sky. Bea becomes green fire. Roberto stores sunlight and releases it in bursts.',
  ],
  [
    7,
    73,
    'Light takes shape',
    'John’s power ring and Wendell’s Quantum Bands can turn an idea into a solid object. How do you hold a rival who can absorb energy?',
  ],
  [
    225,
    201,
    'A shock to the system',
    'Virgil Hawkins charges metal and rides the magnetic field. Miles Morales can disappear from sight and deliver a bioelectric sting.',
  ],
  [
    2,
    39,
    'Lightning strikes twice',
    'One calls the storm through Mjolnir. The other calls on the power of six legendary figures with a single word.',
  ],
  [
    3,
    134,
    'Warriors of myth',
    'An Amazon champion and an Asgardian Valkyrie bring enchanted weapons and centuries of training to the same battlefield.',
  ],
  [
    29,
    28,
    'Inherited magic',
    'Raven disciplines her emotions to control her demonic inheritance. Wanda draws on chaos magic to bend the odds.',
  ],
  [
    51,
    52,
    'Intelligence without limits',
    'A collector of cities faces a machine obsessed with replacing humanity. Give both a year to work out how the other is built.',
  ],
  [
    72,
    1,
    'An imperial homage',
    'The Imperial Guard echoed the Legion of Super-Heroes. Gladiator’s model was Clark Kent as Superboy. Here he meets the adult Clark.',
    'https://www.gamesradar.com/heroes-reborn-gives-marvel-its-own-superboy-and-legion-of-super-heroes/',
    'Imperial Guard history',
    true,
  ],
  [
    8,
    99,
    'Hard to keep down',
    'A healing mutant and a regenerating bounty hunter can both survive a terrible beating. Who can keep the other out of the fight?',
  ],
  [
    57,
    78,
    'Judgment day',
    'One serves as the voice of divine vengeance. The other judges threats to a multiverse. How far does each being’s authority extend?',
  ],
  [
    27,
    182,
    'A life in magic',
    'Zatanna learned stagecraft from her father. Clea grew up among the powers of the Dark Dimension. Both can change a battlefield with a spell.',
  ],
  [
    213,
    230,
    'Reading the body',
    'Maya learns a move by watching it. Cassandra can read an attack in an opponent’s posture. Who sees the opening first?',
  ],
  [
    206,
    247,
    'Masters of the fist',
    'Both made a lifetime of close combat. Can Shang-Chi adapt to a martial artist who can spot a weakness after one exchange?',
  ],
  [
    223,
    71,
    'The darkness inside',
    'Martin Li can invert the loyalties of people he touches. Eclipso finds a route into the mind through a moment of rage.',
  ],
  [
    215,
    235,
    'Give it back',
    'Bishop stores incoming energy and fires it back. Rocket’s belt converts the force of an impact into a shield. Who benefits when the pressure rises?',
  ],
  [
    36,
    85,
    'A power on loan',
    'Jean Grey shares her mind with a cosmic force. Kent Nelson shares his with a Lord of Order. How much control can a host hold on to?',
  ],
  [
    25,
    26,
    'Armor and identity',
    'Victor Stone lives with a machine built into his body. Tony Stark can rebuild his armor between encounters. Both fight on digital and physical fronts.',
  ],
  [
    189,
    10,
    'Borrowed power',
    'Vixen can call on the abilities of an animal. Rogue can borrow an opponent’s powers by touch. What happens when their sources overlap?',
  ],
  [
    214,
    233,
    'Invention on demand',
    'Forge can design technology by instinct. Michael Holt uses T-Spheres to gather intelligence and coordinate an attack. Give them time to build.',
  ],
  [
    32,
    228,
    'A uniform among the stars',
    'Carol Danvers and Jessica Cruz serve as protectors in space. Carol absorbs energy while Jessica shapes it into solid objects.',
  ],
  [
    156,
    242,
    'Deep freeze',
    'Bobby Drake can rebuild his own body from ice. Miiyahbin Marten draws power from the seasons. This is her winter form.',
  ],
  [
    20,
    9,
    'Sound and fury',
    'Daredevil maps a room with his senses. Black Canary can fill it with a sonic cry. Both are elite hand-to-hand fighters.',
  ],
  [
    24,
    229,
    'A blade with a past',
    'Elektra’s twin sai meet a sword that traps souls. Neither fighter needs a long reach to end a duel.',
  ],
  [
    13,
    205,
    'Faster than a flash',
    'Wally can lend or take speed. Monica can become light itself. How do you catch an opponent who can vanish into the radio spectrum?',
  ],
  [
    43,
    44,
    'The armored masterminds',
    'Lex Luthor and Victor von Doom are obsessed with outdoing a brilliant rival. What could they build if each had a year to study the other?',
  ],
  [
    19,
    203,
    'Taking the lead',
    'Dick Grayson and Sam Wilson each inherited an iconic mantle. Here, Nightwing takes on the Falcon in his wing harness.',
  ],
  [
    234,
    130,
    'Strength of legend',
    'The son of Zeus and the queen of the Amazons both come from Greek myth. Nubia’s precision faces a god who loves to wrestle.',
  ],
  [
    14,
    3,
    'Shield against bracelets',
    'Steve Rogers carries a shield that absorbs impacts. Diana can turn a volley aside with her bracelets. Both have led teams into battle.',
  ],
  [
    187,
    202,
    'Stretching the limits',
    'Patrick O’Brian can turn himself into almost any shape. Kamala Khan can stretch a hand across the street or grow to giant size.',
  ],
  [
    4,
    181,
    'Masters of the wind',
    'Ororo can change the weather overhead. The android can summon a cyclone from within. Who controls the eye of the storm?',
  ],
  [
    227,
    210,
    'Armor with a mind',
    'Jaime Reyes works with the alien intelligence in his scarab. Riri Williams programs her own armor. Both have to trust the machine at their back.',
  ],
  [
    101,
    102,
    'The stuff of dreams',
    'Morpheus rules the Dreaming. Nightmare draws strength from terrified sleepers. The same sleeping mind can be home turf for both.',
  ],
  [
    103,
    98,
    'At the end of life',
    'Death of the Endless meets people at the end of their stories. Marvel’s Death embodies the end of life. What could victory mean between two beings like these?',
  ],
  [
    37,
    166,
    'Mind to mind',
    'Both can link an entire team by thought. If Charles Xavier brings the fight onto the astral plane, how much does a Martian body help?',
  ],
  [
    150,
    169,
    'A pact with hell',
    'Johnny Blaze and Jason Blood each share a life with a supernatural being. Both can wield hellfire. Only one brings the Penance Stare.',
  ],
  [
    31,
    32,
    'Energy in flight',
    'Kara draws strength from a yellow sun. Carol can absorb a blast and send the energy back. Who wants to trade fire at a distance?',
  ],
  [
    53,
    120,
    'Unstoppable force',
    'One broke through Superman’s defenses. The other barrels through obstacles with the power of Cyttorak. What happens when neither steps aside?',
  ],
  [
    257,
    187,
    'The limits of stretch',
    'Reed solves problems with a scientist’s tools. Eel can take almost any shape and pull himself back together. What does it take to hold either one still?',
  ],
  [
    258,
    7,
    'Invisible architecture',
    'Sue makes invisible fields. John builds hard-light structures with an architect’s eye. Can one of them find a seam in the other’s defense?',
  ],
  [
    259,
    135,
    'A matter of heat',
    'Two young heroes took to the sky wreathed in fire. Johnny can control flame itself. Firestorm can change the matter that feeds it.',
  ],
  [
    260,
    255,
    'The second round',
    'Ben and Grundy have both waded through walls to get at an opponent. Can a trained boxer drop a giant who keeps coming back?',
  ],
  [
    263,
    231,
    'Below eye level',
    'Scott Lang and Ryan Choi both shrink to slip past a guard. Scott brings an army of scouts. Ryan can change the mass behind a punch.',
  ],
  [
    264,
    232,
    'A sting in the air',
    'Janet and Karen both fly on wings and fire stings. One helped found the Avengers. The other built her way into the Titans.',
  ],
  [
    284,
    46,
    'Faces in the crowd',
    'Gar borrows the bodies of animals. Raven Darkhölme can copy the features of nearly anyone she meets. Whose disguise lasts longer?',
  ],
  [
    306,
    52,
    'A body to spare',
    'Hank transfers his mind between machines. Ultron builds replacements for himself. Who can take control of the hardware first?',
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
  const action = all ? 'Explore all ' + counterparts.length + ' pairs' : 'See the ' + recentPairs.length + ' new matchups'
  return 'Pick a pair and vote on who would win. <a class="new-link" data-duel href="/?' + next + '">' + action + '</a>'
}
export function pairList(q, scene) {
  return `<section class="library pairs-page">
    ${title('Comic', 'counterparts')}
    <p class="subheading">${pairNote(q.kind, scene)}</p>
    <div class="browser">
      <p class="editor-line"><b>Documented influences</b> have a creative connection on record. <b>Parallels</b> share traits, powers or stories.</p>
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
