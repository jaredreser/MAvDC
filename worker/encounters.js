// Reading notes only. A story may follow a different version of a character.
// After a vote, offer the full account when there's a matching archive entry.
// Each row holds the comic, note, reference URL and optional Battle History slug.
const score = 'https://www.dc.com/blog/2024/11/04/dc-vs-marvel-the-score'
const crossover = 'https://www.dc.com/graphic-novels/jla/avengers-2003/jla/avengers'
export const encounters = {
  '15-188': [
    'DC vs. Marvel (1996)',
    'Arthur called in a whale. It landed on Namor. The writers settled this one themselves, and we’d love to see the rematch in deeper water.',
    score,
    'aquaman-namor',
  ],
  '13-252': [
    'DC vs. Marvel (1996)',
    'Wally West beat Pietro Maximoff. The writers settled this race themselves and left five other fights to the readers.',
    score,
    'flash-quicksilver-1996',
  ],
  '8-99': [
    'DC vs. Marvel (1996)',
    'Readers chose Wolverine over Lobo. The two went behind the bar and only Logan got back up, so there’s still plenty of room to argue about how he did it.',
    score,
    'wolverine-lobo',
  ],
  '12-143': [
    'DC vs. Marvel (1996)',
    'Readers gave Spider-Man the win over Superboy. Ben Reilly was Spider-Man at the time. Here Conner’s up against Peter Parker.',
    score,
    'spider-man-superboy',
  ],
  '216-345': [
    'DC vs. Marvel (1996)',
    'Tim Drake was still Robin when he tricked Jubilee with his cape and tied her up. The writers picked the winner in this one.',
    score,
    'robin-jubilee',
  ],
  '60-86': [
    'Fantastic Four #604 (2012)',
    'The adult Franklin and Galactus fought on the same side against the Mad Celestials. Young Franklin had saved up some power for his older self to use that day.',
    'https://www.nickperon.com/fantastic-four-2010s/fantastic-four-604',
  ],
  '1-109': [
    'Justice League #25 (2019)',
    'Clark flew through a whole string of suns on the way to the World Forge. Keep that in mind when you see what one punch did to the Forger’s plans.',
    'https://www.dc.com/comics/justice-league-2018/justice-league-25',
    'superman-world-forger',
  ],
  '62-80': [
    'Secret Wars II #9 (1986)',
    'Owen caught the Beyonder in the middle of trying to become mortal. The real trick was finding somewhere safe to put all that power once it got loose.',
    'https://uncannyxmen.net/comics/issue/secret-wars-ii-9',
  ],
  '1-87': [
    'Infinite Crisis #7 (2006)',
    'It took two Supermen to fly Prime through a red sun. By the time they got to the other side all three had lost their powers.',
    'https://www.dc.com/blog/2026-05-27/a-super-primer-on-superboy-prime',
  ],
  '83-198': [
    'Dark Nights: Death Metal #6 (2020)',
    'The Darkest Knight turned on Perpetua after they’d worked together. Their fight came down to who could keep drawing on Crisis energy.',
    'https://www.dc.com/comics/dark-nights-death-metal-2020/dark-nights-death-metal-6',
    'knight-perpetua',
  ],
  '77-79': [
    'Lucifer #13 (2001)',
    'The brothers worked together here. Michael provided the energy and Lucifer shaped it into a universe.',
    'https://www.dc.com/characters/lucifer',
  ],
  '1-2': [
    'Avengers/JLA #2 (2003)',
    'Superman won by a whisker. He barely had time to catch his breath before the rest of the Avengers came after him.',
    crossover,
    'superman-thor',
  ],
  '1-40': [
    'DC vs. Marvel (1996)',
    'The readers picked Superman in 1996. He fought the merged Hulk, who had Bruce Banner’s brains and a lot more to say. We’ve put Clark up against the Savage Hulk this time.',
    score,
    'superman-hulk-1996',
  ],
  '3-4': [
    'DC vs. Marvel (1996)',
    'Diana could have gone into this fight carrying Thor’s hammer. She put it down to give Storm a fair fight. Readers picked Storm.',
    score,
    'storm-wonder-woman',
  ],
  '11-14': [
    'DC vs. Marvel (1996)',
    'Readers picked Batman. In the comic, a sudden rush of water through the sewers caught Steve off guard.',
    score,
    'batman-captain-america-1996',
  ],
  '2-39': [
    'DC vs. Marvel (1996)',
    'The writers gave Thor the win. Billy called down the lightning and Thor got Mjolnir in the way.',
    score,
    'thor-shazam',
  ],
  '23-24': ['DC vs. Marvel (1996)', 'Elektra beat Selina. This was one of the six fights the writers decided.', score, 'elektra-catwoman'],
  '35-36': [
    'The Uncanny X-Men and The New Teen Titans (1982)',
    'Starfire’s blasts went straight into Dark Phoenix, who absorbed them. Our Jean is the White Phoenix from much later in the comics.',
    score,
    'starfire-phoenix',
  ],
  '55-60': [
    'Darkseid vs. Galactus: The Hunger (1995)',
    'Galactus took Darkseid’s best shot and brought him to his knees. Darkseid still got what he wanted. Galactus left without a meal.',
    score,
    'darkseid-galactus',
  ],
  '1-12': [
    'Superman vs. The Amazing Spider-Man (1976)',
    'Lex Luthor gave Peter a temporary boost with red sunlight. Clark waited it out, and suddenly Peter was punching Superman with his usual strength.',
    score,
    'superman-spider-man-1976',
  ],
  '7-58': [
    'DC vs. Marvel (1996)',
    'The Silver Surfer beat Green Lantern in 1996. That was Kyle Rayner wearing the ring. This time it’s John Stewart.',
    score,
    'silver-surfer-green-lantern-1996',
  ],
  '56-63': [
    'Green Lantern/Silver Surfer: Unholy Alliances (1995)',
    'While Hal and Thanos fought, each had talked someone else into fighting for him. Kyle Rayner was the first to realize he and the Surfer had both been had.',
    score,
    'parallax-thanos',
  ],
  '1-53': [
    'Superman #75 (1992)',
    'In the streets of Metropolis, Clark and Doomsday landed their last punches at the same time. Neither got back up.',
    null,
    'superman-doomsday',
  ],
  '40-66': [
    'World War Hulk #5 (2007)',
    'The two hit each other until they both turned human again. Bruce was the Green Scar in this story, fresh back from Sakaar.',
    null,
    'hulk-sentry',
  ],
  '2-54': [
    'Uncanny Avengers #6 (2013)',
    'Young Thor had to retreat the first time. He came back with an enchantment on his axe Jarnbjorn that could cut through Apocalypse’s Celestial armor.',
    null,
    'thor-apocalypse-tavern',
  ],
  '57-59': [
    'Crisis on Infinite Earths #10 (1985)',
    'Earth’s sorcerers lent the Spectre their power when he fought the Anti-Monitor at the dawn of time. Here Jim Corrigan has to go it alone.',
    null,
    'spectre-anti-monitor',
  ],
  '6-8': [
    'X-Men #25 (1993)',
    'Magneto pulled the adamantium right off Logan’s bones. It nearly killed him.',
    null,
    'magneto-wolverine',
  ],
  '1-11': [
    'Batman: The Dark Knight Returns #4 (1986)',
    'An older Bruce fought in armor and had Green Arrow standing by with a Kryptonite arrow. Ollie sits this one out.',
    null,
    'batman-superman',
  ],
  '2-40': [
    'The Avengers #3 (1964)',
    'Hulk and Thor got a chance to test each other’s strength early in the Avengers’ run, with Namor and the rest of the team in the thick of it too.',
  ],
  '14-26': [
    'Civil War #7 (2007)',
    'Steve had Tony down. Then he looked at the damage in New York and the people trying to stop him, and he surrendered.',
    null,
    'captain-america-iron-man',
  ],
  '8-40': [
    'The Incredible Hulk #181 (1974)',
    'Logan’s first full appearance put him between the Hulk and the Wendigo. He went after both of them.',
  ],
  '1-3': [
    'Wonder Woman #219 (2005)',
    'Maxwell Lord had control of Clark’s mind. Diana was trying to stop a friend who thought he was fighting a monster.',
    null,
    'wonder-woman-superman',
  ],
  '1-39': [
    'Kingdom Come #4 (1996)',
    'In this possible future, Billy keeps calling down lightning and dodging at the last second so the bolts hit Superman.',
  ],
  '1-55': [
    'Superman/Batman #13 (2004)',
    'Clark took the fight far from Earth and used a Boom Tube to leave Darkseid stranded.',
  ],
  '2-58': [
    'Silver Surfer #4 (1968)',
    'Loki talked the Surfer into going after Thor and lent him some extra power for the job.',
    null,
    'surfer-thor',
  ],
}
