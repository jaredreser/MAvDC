// The DSM groups conditions. The three trait lists are editorial, with no clinical scores.
export const topics = [
  {
    slug: 'psychopathy',
    name: 'Psychopathic traits',
    terms: 'Psychopathy, psychopath, callousness, manipulation, remorse',
    chapter: 'traits',
    definition:
      'We looked for people who know how to hurt others, use that knowledge to get what they want and rarely show remorse. Psychopathy overlaps with antisocial personality disorder. The DSM-5-TR has no separate diagnosis of psychopathy.',
    refs: [
      [
        'American Psychological Association · A Broader View of Psychopathy',
        'https://www.apa.org/education-career/ce/broader-view-psychopathy.pdf#page=3',
      ],
      ['Psychopathy and ASPD · review', 'https://pubmed.ncbi.nlm.nih.gov/26594067/'],
    ],
    picks: [272, 282, 320, 48],
  },
  {
    slug: 'narcissism',
    name: 'Narcissistic traits',
    terms: 'Narcissism, grandiosity, narcissistic personality disorder, NPD, entitlement',
    chapter: 'traits',
    definition:
      'We looked for a need to feel superior or get credit, even at the cost of a relationship or a long-held ambition. These traits alone don’t establish narcissistic personality disorder.',
    refs: [
      [
        'American Psychiatric Association · NPD',
        'https://www.psychiatry.org/news-room/apa-blogs/what-is-narcissistic-personality-disorder',
      ],
    ],
  },
  {
    slug: 'antisocial',
    name: 'Antisocial behavior',
    terms: 'Antisocial personality disorder, ASPD, deceit, aggression, disregard for safety',
    chapter: 'traits',
    definition:
      'Antisocial behavior means repeatedly violating other people’s rights. It can include fraud, coercion and reckless disregard for safety. Antisocial personality disorder requires a person to be at least 18, with evidence of conduct disorder before 15.',
    refs: [
      [
        'MSD Manual · ASPD',
        'https://www.msdmanuals.com/professional/psychiatric-disorders/personality-disorders/antisocial-personality-disorder-aspd',
      ],
    ],
  },
  {
    slug: 'adhd',
    name: 'ADHD',
    context:
      'Some writers confirm that a character has ADHD. Other entries draw on a passing remark or our interpretation of the character’s behavior.',
    terms: 'ADHD, Attention-deficit/hyperactivity disorder, impulsivity, inattention',
    chapter: 'Neurodevelopmental disorders',
    definition:
      'ADHD can make it hard to stay focused, sit still or pause before acting. Doctors look for several symptoms before age 12, signs in at least two settings such as home and school, and an impact on daily life.',
    refs: [
      [
        'NIMH · ADHD',
        'https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know',
      ],
    ],
  },
  {
    slug: 'agoraphobia',
    name: 'Agoraphobia',
    terms: 'Avoidance, leaving home, crowds, agoraphobia',
    chapter: 'Anxiety disorders',
    definition:
      'Agoraphobia involves fear of situations where it might be hard to escape or get help. Crowds, buses and going out alone are common examples.',
    refs: [
      [
        'American Psychiatric Association · anxiety disorders',
        'https://www.psychiatry.org/patients-families/anxiety-disorders/what-are-anxiety-disorders/',
      ],
    ],
  },
  {
    slug: 'alcohol',
    name: 'Alcohol use & recovery',
    terms: 'Addiction, alcoholism, alcohol dependence, recovery, sobriety alcohol use disorder',
    chapter: 'Substance-related and addictive disorders',
    definition:
      'With alcohol use disorder, drinking becomes hard to control even when it costs someone their health, work or relationships. Some of these characters are in recovery. For others we only know about a period of heavy drinking.',
    refs: [
      [
        'NIAAA · alcohol use disorder',
        'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/understanding-alcohol-use-disorder',
      ],
    ],
  },
  {
    slug: 'anxiety',
    name: 'Anxiety & panic',
    terms: 'Panic attacks, anxiety disorders, GAD, social anxiety, generalized anxiety disorder',
    chapter: 'Anxiety disorders',
    definition:
      'Generalized anxiety involves persistent worry about many parts of life. Social anxiety centers on how others might judge you. A panic attack is a sudden wave of intense fear and can occur with either.',
    refs: [
      [
        'American Psychiatric Association · anxiety disorders',
        'https://www.psychiatry.org/patients-families/anxiety-disorders/what-are-anxiety-disorders/',
      ],
    ],
  },
  {
    slug: 'autism',
    name: 'Autism',
    terms: 'Autism spectrum disorder, ASD, autistic',
    chapter: 'Neurodevelopmental disorders',
    definition:
      'Autism involves lifelong differences in social communication and patterns of behavior, interests or sensory experience. Some characters describe themselves as autistic. Some writers drew on autism without giving their character a diagnosis.',
    refs: [
      [
        'American Psychiatric Association · autism',
        'https://www.psychiatry.org/patients-families/Autism/what-is-Autism-spectrum-disorder',
      ],
    ],
  },
  {
    slug: 'bipolar',
    name: 'Bipolar disorder',
    terms: 'Bipolar disorder, mania, hypomania',
    chapter: 'Bipolar and related disorders',
    definition:
      'Mania or hypomania involves a sustained change in mood, energy and activity. Many people also have periods of depression. We only included portrayals that name bipolar disorder.',
    refs: [['NIMH · bipolar disorder', 'https://www.nimh.nih.gov/health/publications/bipolar-disorder']],
  },
  {
    slug: 'depression',
    name: 'Depression',
    terms: 'Major depressive disorder, depression, MDD',
    chapter: 'Depressive disorders',
    definition:
      'Depression can affect sleep, appetite and the ability to enjoy things. A major depressive episode lasts at least two weeks. Comics often describe a character’s depression without saying how long it lasts.',
    refs: [['NIMH · depression', 'https://www.nimh.nih.gov/health/topics/depression']],
  },
  {
    slug: 'dissociation',
    name: 'Dissociative identity (DID)',
    terms: 'Dissociative identity disorder, DID, dissociation, alters, memory gaps',
    chapter: 'Dissociative disorders',
    definition:
      'Dissociative identity disorder (DID) involves disruptions in identity and recurring memory gaps. A secret identity or possession by another being doesn’t establish DID.',
    refs: [
      [
        'American Psychiatric Association · dissociative disorders',
        'https://www.psychiatry.org/Patients-Families/Dissociative-Disorders/What-Are-Dissociative-Disorders',
      ],
    ],
  },
  {
    slug: 'addiction',
    name: 'Drugs & addiction',
    terms: 'Addiction, substance use disorder, substance dependence, recovery, drugs',
    chapter: 'Substance-related and addictive disorders',
    definition:
      'The clearest sign here is difficulty giving up a substance despite the harm it causes. Some comics explore addiction through fictional drugs such as Venom and Brane.',
    refs: [['American Psychiatric Association · substance use', 'https://www.psychiatry.org/addiction']],
  },
  {
    slug: 'ocd',
    name: 'OCD & compulsions',
    terms: 'Obsessive compulsive disorder, OCD, compulsions, intrusive thoughts',
    chapter: 'Obsessive-compulsive and related disorders',
    definition:
      'Obsessions are intrusive, unwanted thoughts or urges. Compulsions are acts a person feels driven to repeat. For OCD, these experiences take up substantial time or cause serious distress or disruption.',
    refs: [
      [
        'NIMH · OCD',
        'https://www.nimh.nih.gov/health/publications/obsessive-compulsive-disorder-when-unwanted-thoughts-or-repetitive-behaviors-take-over',
      ],
    ],
  },
  {
    slug: 'odd',
    name: 'Oppositional defiant disorder',
    terms: 'ODD, Oppositional defiant disorder',
    chapter: 'Disruptive, impulse-control, and conduct disorders',
    definition:
      'Oppositional defiant disorder (ODD) involves a persistent pattern of irritability, defiance or vindictiveness. Clinicians look at a child’s age, circumstances and at least six months of behavior.',
    refs: [
      [
        'American Psychiatric Association · disruptive disorders',
        'https://www.psychiatry.org/patients-families/disruptive-impulse-control-and-conduct-disorders/what-are-disruptive-impulse-control-and-conduct/',
      ],
    ],
  },
  {
    slug: 'ptsd',
    name: 'PTSD & trauma',
    terms: 'Post-traumatic stress disorder, flashbacks, trauma',
    chapter: 'Trauma- and stressor-related disorders',
    definition:
      'PTSD can involve reliving an event, avoiding reminders, changes in mood and staying on alert long after danger passes. The diagnosis requires symptoms for more than a month that disrupt daily life.',
    refs: [
      [
        'NIMH · post-traumatic stress disorder',
        'https://www.nimh.nih.gov/health/publications/post-traumatic-stress-disorder-ptsd',
      ],
    ],
  },
  {
    slug: 'schizophrenia',
    name: 'Schizophrenia',
    context:
      'A comic or publisher uses the term for each of these characters. Some older stories confuse schizophrenia with having more than one identity.',
    terms: 'Schizophrenia spectrum',
    chapter: 'Schizophrenia spectrum and other psychotic disorders',
    definition:
      'Schizophrenia can affect how people think, perceive their surroundings and relate to others. Most people with schizophrenia are never violent. We include a character only when a comic or publisher uses the term. Some older stories confuse schizophrenia with having distinct identities.',
    refs: [
      [
        'NIMH · Schizophrenia and dissociative identity disorder',
        'https://www.nimh.nih.gov/health/publications/schizophrenia',
      ],
      [
        'American Psychiatric Association · Changes to the DSM',
        'https://www.psychiatry.org/File%20Library/Psychiatrists/Practice/DSM/APA_DSM_Changes_from_DSM-IV-TR_-to_DSM-5.pdf#page=3',
      ],
    ],
  },
  {
    slug: 'phobias',
    name: 'Specific phobias',
    terms: 'Claustrophobia, arachnophobia, confined spaces, specific phobia',
    chapter: 'Anxiety disorders',
    definition:
      'A specific phobia is a lasting, intense fear of a particular object or situation. Here the triggers are spiders and confined spaces.',
    refs: [
      [
        'American Psychiatric Association · specific phobias',
        'https://www.psychiatry.org/patients-families/anxiety-disorders/what-are-anxiety-disorders/',
      ],
    ],
  },
]

// Index-only characters have slugs instead of fighter IDs and no portraits.
export const guests = [
  ['blue-devil', 'Blue Devil', 'Danny Cassidy', 'DC'],
  ['jitter', 'Jitter', 'Sofia Yong', 'Marvel'],
  ['gabrielle-haller', 'Gabrielle Haller', 'Gabrielle Haller', 'Marvel'],
  ['hugo-strange', 'Hugo Strange', 'Hugo Strange', 'DC'],
  ['madame-rouge', 'Madame Rouge', 'Laura De Mille', 'DC'],
  ['murmur', 'Murmur', 'Michael Amar', 'DC'],
  ['starman', 'Starman', 'Thom Kallor', 'DC'],
].map(([slug, name, identity, publisher]) => ({ id: slug, slug, name, identity, publisher }))

// One row per character and list. The version and the basis apply to that row alone.
export const entries = [
  {
    id: 349,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Enjoyment of suffering',
    version: 'Catwoman #15 · War Games',
    note: 'Crime boss Roman Sionis knows how protective Catwoman is of her sister Maggie. He tortures Maggie and kills her husband because he wants both sisters to suffer.',
    refs: [
      [
        'DC · Catwoman #15 (2003) and War Games',
        'https://www.dc.com/blog/2020/02/10/birds-of-preys-black-mask-is-even-crazier-and-scarier-in-the-comics',
      ],
    ],
  },
  {
    id: 320,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Killing for pleasure',
    version: 'Daredevil #181 · Dark Reign: Hawkeye',
    note: 'Bullseye kills Elektra to reclaim his job as the Kingpin’s assassin. In Dark Reign, he also kills strangers for the pleasure of it, even when nobody has hired him.',
    refs: [
      [
        'GamesRadar+ · Bullseye’s comics history, Daredevil #181',
        'https://www.gamesradar.com/comics/marvel-comics/bullseye-history-explained-daredevil/',
      ],
      [
        'Marvel’s Dark Reign: Hawkeye #1 preview · Comic Book Roundup',
        'https://comicbookroundup.com/comic-books/reviews/marvel-comics/dark-reign-hawkeye/1',
      ],
    ],
  },
  {
    id: 272,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Indifference to victims',
    version: 'The Amazing Spider-Man #360–362',
    note: 'Cletus Kasady was already a serial killer when an alien called a symbiote gave him superhuman powers. He chooses one of his first victims as Carnage by flipping through a phone book until he finds a name he dislikes.',
    refs: [
      [
        'SpiderFan · The Amazing Spider-Man #345 and #360',
        'https://spiderfan.org/article/characters/carnage.html',
      ],
      [
        'SpiderFan · The Amazing Spider-Man #362',
        'https://spiderfan.org/review/comics/spiderman_amazing/362.html',
      ],
    ],
  },
  {
    id: 42,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Coercion and remorse',
    version: 'Peter Parker: Spider-Man #25 · Gold Goblin #1',
    note: 'Norman Osborn wants Peter Parker to agree to become his heir. He uses electric shocks to force Peter into a decision he insists must be voluntary. In Gold Goblin, Norman feels remorse for killing Peter’s girlfriend Gwen Stacy, after a villain called the Sin-Eater has taken away Norman’s sins.',
    refs: [
      [
        'SpiderFan · Peter Parker: Spider-Man (1999) #25',
        'https://spiderfan.org/review/comics/peter_parker_spiderman_v2/025.html',
      ],
      [
        'GamesRadar+ · Gold Goblin #1',
        'https://www.gamesradar.com/gold-goblin-1-confirms-whether-norman-osborn-is-still-the-green-goblin/',
      ],
      [
        'AIPT · A psychiatrist on Norman Osborn',
        'https://aiptcomics.com/2019/07/11/is-norman-osborn-really-a-psychopath-a-psychiatrist-looks-at-the-green-goblin/',
      ],
    ],
  },
  {
    id: 398,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Calculated revenge',
    version: 'Heart of Hush',
    note: 'Surgeon Tommy Elliot removes Catwoman’s heart and keeps her alive on a machine. He knows Batman loves her and wants him to go through the ordeal of finding her heart in time to save her.',
    refs: [
      [
        'DC · Detective Comics #846–850',
        'https://www.dc.com/blog/2025/03/21/hush-after-hush-tommy-elliot-s-twenty-year-journey',
      ],
      ['DC · Hush character profile', 'https://www.dc.com/characters/hush'],
    ],
  },
  {
    id: 282,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Exploiting a father’s love',
    version: 'The Killing Joke · Death of the Family',
    note: 'In The Killing Joke, the Joker shoots Barbara Gordon and forces her father, Police Commissioner Jim Gordon, to look at photographs of the attack. He wants to prove that enough suffering can drive even Jim to abandon his principles.',
    refs: [
      ['DC · The Joker character profile', 'https://www.dc.com/characters/the-joker'],
      [
        'DC · Twelve moments that defined the Joker',
        'https://www.dc.com/blog/2021/09/24/laughing-in-fear-twelve-moments-that-defined-the-joker',
      ],
    ],
  },
  {
    id: 176,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Treating people as expendable',
    version: 'Uncanny X-Men #241 · Inferno',
    note: 'Sinister creates Madelyne Pryor from Jean Grey’s DNA because he wants a child with the combined powers of Jean and Scott Summers. Once Jean returns, he orders Madelyne killed even though she’s raising the child he wanted.',
    refs: [
      [
        'UncannyXMen.net · Uncanny X-Men #241',
        'https://uncannyxmen.net/comics/issue/uncanny-x-men-1st-series-241',
      ],
      [
        'Marvel · Mister Sinister reading guide',
        'https://share.marvel.com/comics/discover/514/mister-sinister',
      ],
    ],
  },
  {
    id: 327,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Deceit without remorse',
    version: 'Captain America #350, #367',
    note: 'Magneto survived the Holocaust. When he confronts the Red Skull about his crimes as a Nazi, the Skull tries to turn the accusation back on Magneto by pointing to the people Magneto has killed.',
    refs: [
      [
        'UncannyXMen.net · Captain America #367',
        'https://uncannyxmen.net/comics/issue/captain-america-1st-series-367',
      ],
      [
        'UncannyXMen.net · Captain America #350',
        'https://uncannyxmen.net/comics/issue/captain-america-1st-series-350',
      ],
    ],
  },
  {
    id: 129,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Deliberate isolation',
    version: 'Flashpoint era · Eobard Thawne',
    note: 'Eobard Thawne travels back in time to make the Flash’s childhood lonelier. He erases one of Barry Allen’s friends from history, so Barry grows up without even a memory of the friendship.',
    refs: [
      [
        'DC · Reverse-Flash and Barry’s childhood',
        'https://www.dc.com/blog/2025/01/09/overreact-much-seven-of-the-pettiest-villain-motivations',
      ],
    ],
  },
  {
    id: 48,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Targeted cruelty',
    version: 'Wolverine #41 · Sabretooth War',
    note: 'Sabretooth makes a habit of attacking Wolverine on his birthday. In Sabretooth War, he kills Wolverine’s son Akihiro and leaves a birthday message so that Wolverine will know why he chose that day.',
    refs: [
      [
        'AIPT · Victor LaValle and Benjamin Percy on Wolverine',
        'https://aiptcomics.com/2023/12/04/x-men-monday-230-percy-lavalle-war/',
      ],
      [
        'ComicBook · Wolverine (2020) #41',
        'https://comicbook.com/comics/news/wolverine-sabretooth-war-quentin-quire-daken-dead/',
      ],
    ],
  },
  {
    id: 291,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Using fear for research',
    version: 'Detective Comics #835',
    note: 'Jonathan Crane studies fear by deliberately terrifying people. At Arkham Asylum he experiments on fellow patients who have no way to get away from him.',
    refs: [
      ['DC · Scarecrow character profile', 'https://www.dc.com/characters/scarecrow'],
      ['DC · Detective Comics #835', 'https://www.dc.com/comics/detective-comics-1937/detective-comics-835'],
    ],
  },
  {
    id: 44,
    topic: 'narcissism',
    basis: 'reading',
    signal: 'Rivalry with Reed',
    version: 'Doctor Doom #10 · Secret Wars #9',
    note: 'Doom meets a version of himself who made peace with Reed Richards and built a better world. Victor takes the other Doom’s advice and criticism as an insult and destroys his counterpart’s entire universe.',
    refs: [
      [
        'AIPT · Christopher Cantwell on Doctor Doom #10',
        'https://aiptcomics.com/2020/12/29/christopher-cantwell-dr-doom-interview/',
      ],
      [
        'Henchman-4-Hire · Doctor Doom #10',
        'https://henchman4hire.com/2020/12/26/hench-sized-comic-book-reviews-12-26-20/',
      ],
    ],
  },
  {
    id: 271,
    topic: 'narcissism',
    basis: 'reading',
    signal: 'Preoccupation with legacy',
    version: 'Ends of the Earth · Superior Spider-Man',
    note: 'Doctor Octopus plans to kill most of the world’s population and expects the survivors to remember his genius. Spider-Man gets him to hesitate by pointing out that the survivors may have too much brain damage to remember him.',
    refs: [
      [
        'SpiderFan · The Amazing Spider-Man #687',
        'https://spiderfan.org/review/comics/spiderman_amazing/687.html',
      ],
      [
        'SpiderFan · Superior Spider-Man #30',
        'https://spiderfan.org/review/comics/superior_spiderman/030.html',
      ],
    ],
  },
  {
    id: 42,
    topic: 'narcissism',
    basis: 'reading',
    signal: 'Sensitivity to insults',
    version: 'The Amazing Spider-Man #40 · Thunderbolts #128',
    note: 'Norman Osborn treats his son Harry’s struggles as a personal embarrassment. Years later, when the president asks whether Norman can lead a national security agency, psychiatrist Doc Samson raises concerns about Norman’s narcissism.',
    refs: [
      [
        'SpiderFan · The Amazing Spider-Man #40',
        'https://spiderfan.org/review/comics/spiderman_amazing/040.html',
      ],
      [
        'AIPT · Doc Issues on Norman Osborn',
        'https://aiptcomics.com/2019/07/11/is-norman-osborn-really-a-psychopath-a-psychiatrist-looks-at-the-green-goblin/',
      ],
      [
        'Comic Book Revolution · Thunderbolts #128',
        'https://www.comicbookrevolution.com/comic-book-review-thunderbolts-128/',
      ],
    ],
  },
  {
    id: 43,
    topic: 'narcissism',
    basis: 'reading',
    signal: 'Envy',
    version: 'Action Comics #900 · The Black Ring',
    note: 'Lex briefly gains the power to bring peace and happiness to everyone in the universe. He loses it by trying to hurt Superman, the one person he can’t stand to see share in that happiness.',
    refs: [
      [
        'DC · Twelve moments that defined Lex Luthor',
        'https://www.dc.com/blog/2021/09/30/monster-of-metropolis-twelve-moments-that-defined-lex-luthor',
      ],
      [
        'WIRED · Action Comics #900',
        'https://www.wired.com/2011/04/9-articles-for-action-comics-900-part-6-breakdown-of-historic-issue-900/',
      ],
    ],
  },
  {
    id: 314,
    topic: 'narcissism',
    basis: 'reading',
    signal: 'Demand for credit',
    version: 'Daredevil #7 · Guardian Devil',
    note: 'Quentin Beck was a special effects artist before he became Mysterio. While holding a baby hostage, he makes Daredevil listen to him explain why he deserved more recognition in Hollywood.',
    refs: [
      ['The Man Without Fear · Daredevil (1998) #7', 'https://manwithoutfear.com/issuesIIinfo.cgi?issue=7'],
    ],
  },
  {
    id: 292,
    topic: 'narcissism',
    basis: 'reading',
    signal: 'Need for recognition',
    version: 'Batman · Detective Comics',
    note: 'The Riddler wants Batman to know who outsmarted him. He’ll give Batman clues that could get him arrested for the satisfaction of taking credit for the crime.',
    refs: [
      ['DC · Riddler character profile', 'https://www.dc.com/characters/riddler'],
      ['DC · Who is the Riddler?', 'https://www.dc.com/blog/2022/02/23/who-is-the-riddler'],
    ],
  },
  {
    id: 320,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Extortion',
    version: 'Daredevil #131–132, #181',
    note: 'Bullseye wants potential clients to know what he can do as a hired killer. He threatens people for money and stages public fights with Daredevil to advertise his skills.',
    refs: [
      ['House to Astonish · Daredevil #131–132', 'https://www.housetoastonish.com/?cpage=2&p=10744'],
      [
        'GamesRadar+ · Bullseye’s comics history, Daredevil #181',
        'https://www.gamesradar.com/comics/marvel-comics/bullseye-history-explained-daredevil/',
      ],
    ],
  },
  {
    id: 272,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Endangering a child',
    version: 'Amazing Spider-Man #360–362',
    note: 'While Spider-Man and Venom are chasing him, Carnage puts a baby in danger so his pursuers will have to stop and rescue the child.',
    refs: [
      [
        'SpiderFan · The Amazing Spider-Man #362',
        'https://spiderfan.org/review/comics/spiderman_amazing/362.html',
      ],
      [
        'SpiderFan · The Amazing Spider-Man #345 and #360',
        'https://spiderfan.org/article/characters/carnage.html',
      ],
    ],
  },
  {
    id: 42,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Exploitation',
    version: 'Amazing Spider-Man #40 · Peter Parker: Spider-Man #45',
    note: 'Norman Osborn has his men force alcohol on Flash Thompson, who has been working to stay sober. They put him behind the wheel of a truck, endangering Flash and everyone in his path.',
    refs: [
      [
        'SpiderFan · The Amazing Spider-Man #40',
        'https://spiderfan.org/review/comics/spiderman_amazing/040.html',
      ],
      [
        'SpiderFan · Peter Parker: Spider-Man (1999) #45',
        'https://spiderfan.org/review/comics/peter_parker_spiderman_v2/045.html',
      ],
    ],
  },
  {
    id: 398,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Family violence',
    version: 'Hush · Thomas Elliot',
    note: 'As a child, Tommy Elliot sabotages his parents’ car hoping to inherit their fortune. His mother survives the crash. Years later, he kills her when she threatens to cut him out of her will.',
    refs: [['DC · Hush character profile', 'https://www.dc.com/characters/hush']],
  },
  {
    id: 282,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Hostages',
    version: 'A Death in the Family · No Man’s Land',
    note: 'The Joker leaves Batman’s young partner Jason Todd locked in a warehouse with a bomb. Years later, he takes babies hostage to draw the police into a confrontation in Gotham.',
    refs: [
      [
        'DC · Batman #426–429 and Detective Comics #741',
        'https://www.dc.com/blog/2021/09/24/laughing-in-fear-twelve-moments-that-defined-the-joker',
      ],
    ],
  },
  {
    id: 273,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Witness tampering',
    version: 'Born Again · Kingpin #6',
    note: 'Wilson Fisk wants to ruin the career of Matt Murdock, the lawyer who fights him as Daredevil. He pays for a police officer’s son to get medical treatment in exchange for false testimony against Matt.',
    refs: [
      ['GamesRadar+ · Daredevil #227–233', 'https://www.gamesradar.com/daredevil-born-again-explained/'],
      ['SpiderFan · Kingpin #6', 'https://spiderfan.org/review/comics/kingpin/006.html'],
    ],
  },
  {
    id: 43,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Public endangerment',
    version: '52 · Everyman Project',
    note: 'Lex Luthor runs a program that gives ordinary people superpowers. He can take those powers away remotely and does so while some of the participants are flying high above Metropolis.',
    refs: [
      [
        'DC · Lex Luthor in 52',
        'https://www.dc.com/blog/2025-08-07/putting-the-l-in-evil-five-times-lex-luthor-was-the-absolute-worst',
      ],
      [
        'DC · Action Comics #23',
        'https://www.dc.com/blog/2021/09/30/monster-of-metropolis-twelve-moments-that-defined-lex-luthor',
      ],
    ],
  },
  {
    id: 176,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Coercion',
    version: 'Cable Annual 1999',
    note: 'Nathaniel Essex, also known as Mister Sinister, engineers a relationship between Scott Summers and Madelyne Pryor. Neither of them knows he brought them together because he wanted to experiment on their child.',
    refs: [
      [
        'Marvel · Mister Sinister reading guide',
        'https://share.marvel.com/comics/discover/514/mister-sinister',
      ],
      ['UncannyXMen.net · Cable Annual 1999', 'https://uncannyxmen.net/comics/issue/cable-annual-1999'],
    ],
  },
  {
    id: 314,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Impersonation',
    version: 'Amazing Spider-Man #13, #24',
    note: 'Mysterio uses special effects to frame Spider-Man for robberies. In a later scheme he impersonates a psychiatrist and tries to get Spider-Man to reveal his identity during a session.',
    refs: [
      [
        'SpiderFan · The Amazing Spider-Man #13 and #24',
        'https://spiderfan.org/article/characters/mysterio.html',
      ],
    ],
  },
  {
    id: 129,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Staging emergencies',
    version: 'The Flash · Running Scared',
    note: 'Before becoming the Reverse-Flash, Eobard Thawne wants people to admire him the way they admire the Flash. He secretly creates emergencies so he can rescue the people he puts in danger.',
    refs: [
      [
        'DC · The Flash, Running Scared',
        'https://www.dc.com/blog/2023/06/23/barry-learns-the-truth-about-the-reverse-flash-in-running-scared',
      ],
    ],
  },
  {
    id: 291,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Experiments without consent',
    version: 'Detective Comics #835',
    note: 'Jonathan Crane exposes patients at Arkham Asylum to a toxin that makes them hallucinate their worst fears. After he escapes, he uses it on people throughout Gotham.',
    refs: [
      ['DC · Detective Comics #835', 'https://www.dc.com/comics/detective-comics-1937/detective-comics-835'],
      ['DC · Scarecrow character profile', 'https://www.dc.com/characters/scarecrow'],
    ],
  },
  {
    id: 'blue-devil',
    topic: 'adhd',
    basis: 'named',
    signal: 'ADHD in the middle school version',
    version: 'DC’s Misfits of Magic (2025)',
    note: 'The publisher describes Danny Cassidy as a middle schooler with ADHD whose Halloween costume gives him demon powers. This entry covers the younger Blue Devil in Misfits of Magic.',
    refs: [
      [
        'Publisher’s description · DC’s Misfits of Magic',
        'https://www.penguinrandomhouse.com/books/782939/dcs-misfits-of-magic-by-matthew-dow-smith/',
      ],
      ['DC · Misfits of Magic', 'https://www.dc.com/graphic-novels/dcs-misfits-of-magic'],
    ],
  },
  {
    id: 254,
    topic: 'adhd',
    basis: 'named',
    signal: 'Wade jokes about having ADHD',
    version: 'Kidpool & Spider-Boy #1 (2024)',
    note: 'Deadpool tells Spider-Boy that if Kidpool is anything like him, her ADHD will have her moving on to something else soon. Wade includes himself in the joke, but he doesn’t say whether he’s ever been diagnosed.',
    refs: [
      [
        'Whatever A Spider Can · Kidpool & Spider-Boy #1',
        'https://whateveraspidercan.com/kidpool-spider-boy-2024-1-review',
      ],
    ],
  },
  {
    id: 45,
    topic: 'adhd',
    basis: 'creator',
    signal: 'ADHD in the novels',
    version: 'DC Icons · Harley Quinn novels',
    note: 'Author Rachael Allen describes her teenage version of Harley Quinn as a scientist with ADHD. She’s talking specifically about Harleen in the DC Icons novels.',
    refs: [
      [
        'DC · Rachael Allen on her Harley Quinn trilogy',
        'https://www.dc.com/blog/2023/04/21/author-rachael-allen-talks-harley-quinn-the-super-villain-you-want-as-your-friend',
      ],
    ],
  },
  {
    id: 394,
    topic: 'adhd',
    basis: 'reading',
    signal: 'Inattention and impulsivity',
    version: 'Impulse · Bart Allen at school',
    note: 'Bart Allen grows up in a virtual world that runs at his speed. In an ordinary classroom he struggles to stay focused and often acts on impulse. Those behaviors resemble ADHD, though the comic also gives Bart a very different experience of time.',
    refs: [
      [
        'Michał Siromski · Supertherapy, p. 93',
        'https://kulturoznawstwo.amu.edu.pl/wp-content/uploads/2021/10/SK_nr_3.pdf#page=93',
      ],
    ],
  },
  {
    id: 'jitter',
    topic: 'adhd',
    basis: 'creator',
    signal: 'Writer Gail Simone confirms ADHD',
    version: 'Uncanny X-Men (2024) · The Outliers',
    note: 'Sofia Yong can master a skill for one minute at a time. Readers asked whether that power was meant to represent ADHD. Writer Gail Simone confirmed that Sofia has ADHD and described consulting experts while developing the character.',
    refs: [
      [
        'The Straits Times · Gail Simone on Jitter',
        'https://www.straitstimes.com/life/entertainment/a-to-z-of-2024-marvel-hero-jitter-creates-discourse-about-cultural-neurodivergent-stereotypes',
      ],
    ],
  },
  {
    id: 160,
    topic: 'adhd',
    basis: 'named',
    signal: 'Laura Kinney mentions ADHD in passing',
    version: 'X-Men #18 (2023)',
    note: 'When Laura Kinney, the second Wolverine, comes back to life, her whole skeleton is coated in a metal called adamantium. Before she died, only her claws had that coating. Laura jokes that Proteus, the mutant who helped rebuild her body, may have missed that detail because he has ADHD.',
    refs: [
      ['ComicsXF · X-Men #18', 'https://comicsxf.com/2023/01/11/inside-of-x-men-18-there-are-two-lauras/'],
    ],
  },
  {
    id: 228,
    topic: 'agoraphobia',
    basis: 'named',
    signal: 'Avoiding public places',
    version: 'Green Lanterns · Jessica Cruz',
    note: 'Jessica Cruz survives the murder of her friends on a hunting trip. For years afterward she’s afraid to leave her apartment. DC identifies that fear as agoraphobia.',
    refs: [
      [
        'DC · Green Lanterns and No Justice',
        'https://www.dc.com/blog/2018/05/14/first-look-the-justice-league-become-lunch',
      ],
    ],
  },
  {
    id: 66,
    topic: 'agoraphobia',
    basis: 'named',
    aliases: ['Bob Reynolds'],
    signal: 'Dr. Worth’s assessment',
    version: 'The Sentry #5 (2006)',
    note: 'Bob Reynolds is so afraid of going outside that he struggles to leave his house, even with the Sentry’s powers. Dr. Cornelius Worth calls this agoraphobia.',
    refs: [
      [
        'Issue notes · The Sentry #5',
        'https://nickperon.squarespace.com/avengers-limited-series-2000s/sentry-vol-2-5a',
      ],
      ['Psychiatric News · Paul Jenkins', 'https://psychiatryonline.org/doi/full/10.1176/appi.pn.2025.06.6.28'],
    ],
  },
  {
    id: 32,
    topic: 'alcohol',
    basis: 'named',
    signal: 'Alcoholics Anonymous',
    version: 'Iron Man #24–25 (1998 series) · Warbird',
    note: 'Carol Danvers, then fighting under the name Warbird, knocks Iron Man into the wing of an airliner while she’s drunk. She helps get the plane down safely. In the next issue she goes to her first Alcoholics Anonymous meeting.',
    refs: [
      [
        'Back Issue #54 · TwoMorrows, PDF p. 11',
        'https://www.twomorrows.com/media/BackIssue54Preview.pdf#page=11',
      ],
    ],
  },
  {
    id: 135,
    topic: 'alcohol',
    basis: 'named',
    identity: 'Ronnie Raymond',
    signal: 'Treatment',
    version: 'Showcase ’96 #6',
    note: 'Ronnie Raymond checks into a clinic for help with his drinking after it contributes to the deaths of people he tried to rescue as Firestorm.',
    refs: [['DCU Guide · Showcase ’96 #6', 'https://www.dcuguide.com/Showcase_%2796_6']],
  },
  {
    id: 130,
    topic: 'alcohol',
    basis: 'reading',
    signal: 'Avoiding a relapse',
    version: 'Hercules #6 (2015 series)',
    note: 'Hercules is trying to stay sober at a victory party where his friends are drinking. He keeps slipping away from the celebration and turns to Tony Stark, who has experience with recovery, for help.',
    refs: [['Kabooooom! · Hercules #6', 'https://kabooooom.com/2016/04/15/hercules-6-review/']],
  },
  {
    id: 26,
    topic: 'alcohol',
    basis: 'named',
    signal: 'Recovery',
    version: 'Iron Man #128 · Demon in a Bottle',
    note: 'Tony Stark admits to his friend Bethany Cabe that he can’t control his drinking and accepts her help getting sober. Later stories follow his relapse and the time it takes him to rebuild his life.',
    refs: [
      [
        '13th Dimension · Bob Layton interview',
        'https://13thdimension.com/bob-layton-on-the-origins-of-iron-mans-alcoholism/',
      ],
    ],
  },
  {
    id: 167,
    topic: 'alcohol',
    basis: 'reading',
    signal: 'Heavy drinking',
    version: 'Hellblazer #67–71',
    note: 'After his girlfriend Kit Ryan leaves him, John Constantine spends weeks drinking heavily. He pushes away friends who try to help, leaving him increasingly isolated.',
    refs: [
      [
        'Atomic Junk Shop · Garth Ennis’s Hellblazer',
        'https://atomicjunkshop.com/comics-you-should-own-hellblazer-41-50-52-83/',
      ],
    ],
  },
  {
    id: 363,
    topic: 'alcohol',
    basis: 'named',
    signal: 'Drinking to cope',
    version: 'X-Force #34 · Blackout',
    note: 'Sage monitors dangerous missions for a mutant team called X-Force. She drinks to cope with what she sees on the job. During one mission she passes out, leaving a teammate who needs her help without support.',
    refs: [['House to Astonish · X-Force #34 annotations', 'https://www.housetoastonish.com/?p=8499']],
  },
  {
    id: 251,
    topic: 'alcohol',
    basis: 'creator',
    signal: 'Recovery',
    version: 'Gotham Central · 52',
    note: 'Detective Renee Montoya loses much of her family’s support when someone exposes her relationship with another woman. Writer Greg Rucka connects that loss to her drinking. Vic Sage, the original Question, helps her start to recover.',
    refs: [
      [
        'ComicsAlliance · Greg Rucka interview',
        'https://comicsalliance.com/greg-rucka-question-renee-montoya-interview-part-two/',
      ],
    ],
  },
  {
    id: 13,
    topic: 'anxiety',
    basis: 'named',
    name: 'Absolute Flash',
    signal: 'Panic attacks',
    version: 'Absolute Flash · Of Two Worlds',
    note: 'In Absolute Flash, fifteen-year-old Wally West experiences panic attacks and racing thoughts before the lab accident that gives him superspeed. DC describes anxiety as part of his life before he becomes a hero.',
    refs: [
      [
        'DC · Absolute Flash reading guide',
        'https://www.dc.com/blog/2026-01-23/absolute-flash-vol-1-of-two-worlds-will-leave-your-heart-racing',
      ],
    ],
  },
  {
    id: 231,
    topic: 'anxiety',
    basis: 'named',
    signal: 'Social anxiety',
    version: 'Justice League of America: The Atom Rebirth #1',
    note: 'Ryan Choi starts college as a gifted physics student who finds social situations overwhelming. DC identifies his social anxiety in the story that introduces him as the next Atom.',
    refs: [
      [
        'DC · The Atom Rebirth #1',
        'https://www.dc.com/comics/dc-universe-rebirth-2016/justice-league-of-america-the-atom-rebirth-1',
      ],
    ],
  },
  {
    id: 32,
    topic: 'anxiety',
    basis: 'creator',
    signal: 'Panic attack',
    version: 'The Life of Captain Marvel (2018) #1',
    note: 'During a fight, Carol Danvers suddenly remembers the violence she witnessed at home as a child. Writer Margaret Stohl identifies Carol’s reaction to those memories as a panic attack.',
    refs: [
      [
        'Marvel interview via Tripwire · Margaret Stohl',
        'https://tripwiremagazine.co.uk/headlines/margaret-stohl-talks-the-life-of-captain-marvel/',
      ],
    ],
  },
  {
    id: 228,
    topic: 'anxiety',
    basis: 'named',
    signal: 'Social anxiety',
    version: 'Green Lanterns #15',
    note: 'Jessica worries that her fellow Green Lantern Simon Baz will think her anxiety is his fault. In the same issue, she finds it easier to catch a submarine falling out of the sky than to tell Simon what she’s going through.',
    refs: [
      [
        'Green Lanterns #15 · A Day in the Life',
        'https://www.blogofoa.com/2017/01/green-lanterns-15-review.html',
      ],
      ['DC · Jessica Cruz', 'https://www.dc.com/blog/2018/05/14/first-look-the-justice-league-become-lunch'],
      ['DC Comics News · Green Lanterns #15', 'https://dccomicsnews.com/2017/01/19/review-green-lanterns-15/'],
    ],
  },
  {
    id: 201,
    topic: 'anxiety',
    basis: 'named',
    signal: 'Anxiety after Carnage Reigns',
    version: 'Miles Morales: Spider-Man #8–12',
    note: 'Miles Morales struggles with anxiety after fighting a serial killer called Carnage. He talks it through with Doc Samson, a therapist who works with superheroes.',
    refs: [
      [
        'Comic Watch · Bad Blood',
        'https://comic-watch.com/comic-book-reviews/miles-morales-spider-man-12-bad-blood',
      ],
    ],
  },
  {
    id: 66,
    topic: 'anxiety',
    basis: 'named',
    aliases: ['Bob Reynolds'],
    signal: 'Generalized anxiety disorder',
    version: 'The Sentry #5 (2006)',
    note: 'Dr. Worth describes two kinds of anxiety in Bob Reynolds. Bob fears leaving home and also worries about many other parts of his life. Dr. Worth identifies the broader pattern as generalized anxiety disorder.',
    refs: [
      [
        'Issue notes · The Sentry #5',
        'https://nickperon.squarespace.com/avengers-limited-series-2000s/sentry-vol-2-5a',
      ],
    ],
  },
  {
    id: 367,
    topic: 'anxiety',
    basis: 'named',
    signal: 'Sensory overload',
    version: 'Silk #4–6 (2015)',
    note: 'Cindy Moon’s danger sense warns her about so many threats that she has trouble being around people. When she tells Reed Richards how overwhelming it feels, he suggests talking to a psychiatrist about anxiety.',
    refs: [
      [
        'Shelfdust · Anxiety in Silk #6',
        'https://shelfdust.com/2021/06/02/exploring-anxiety-and-cindy-moons-rock-bottom-moment-in-silk-6/',
      ],
    ],
  },
  {
    id: 37,
    topic: 'autism',
    basis: 'creator',
    name: 'Absolute Martian Manhunter',
    identity: 'John Jones',
    signal: 'Writer confirmation',
    version: 'Absolute Martian Manhunter',
    note: 'In Absolute Martian Manhunter, John Jones is a human FBI agent. Writer Deniz Camp confirmed that both John and his son Tyler are autistic. His comments apply to this version of the character.',
    refs: [
      [
        'The Beat · Camp at San Diego Comic-Con',
        'https://www.comicsbeat.com/sdcc-26-autism-in-comic-books-panel-highlights-positive-representation-in-absolute-martian-manhunter/',
      ],
    ],
  },
  {
    id: 248,
    topic: 'autism',
    basis: 'named',
    signal: 'Childhood history',
    version: 'Aquaman #8 (2003)',
    note: 'In Aquaman #8, Black Manta’s origin story describes him as an autistic child. DC later criticized the way the story linked autism to his cruelty. Autism doesn’t explain his violence.',
    refs: [
      [
        'DC · Alex Jaffe on autistic characters',
        'https://www.dc.com/blog/2025/01/08/how-long-have-harley-quinn-and-poison-ivy-been-a-couple',
      ],
    ],
  },
  {
    id: 261,
    topic: 'autism',
    basis: 'creator',
    signal: 'Writer interpretation',
    version: 'X-Men: Marvels Snapshots #1 (2020)',
    note: 'Writer Jay Edidin sees a connection between his own experience of autism and Scott Summers’s habit of planning for every possibility. He left the question of whether Scott is autistic open in the comic.',
    refs: [
      [
        'Women Write About Comics · Jay Edidin interview',
        'https://womenwriteaboutcomics.com/2020/09/socks-off-on-krakoa-an-interview-with-jay-edidin-on-marvel-snapshots-cyclops/',
      ],
    ],
  },
  {
    id: 257,
    topic: 'autism',
    basis: 'named',
    signal: 'Self-description',
    version: 'Fantastic Four: Season One (2012)',
    note: 'In Fantastic Four: Season One, Reed Richards describes himself as autistic. This book retells the team’s origin, and other versions of Reed have different histories.',
    refs: [
      ['Ought · Reed Richards in Season One', 'https://scholarworks.gvsu.edu/ought/vol1/iss2/5/'],
      [
        'Review · Fantastic Four: Season One',
        'https://www.mandatory.com/fun/182499-early-review-fantastic-four-season-one',
      ],
    ],
  },
  {
    id: 353,
    topic: 'autism',
    basis: 'creator',
    signal: 'Influence on the writers',
    version: 'Moon Girl and Devil Dinosaur (2015)',
    note: 'Co-creator Brandon Montclare says Amy Reeder drew on autism when writing how Lunella Lafayette relates to other people. The two writers chose to leave the word out of the story.',
    refs: [
      [
        'ComicBook.com · Brandon Montclare interview',
        'https://comicbook.com/marvel/news/moon-girl-devil-dinosaur-autism-theory/',
      ],
    ],
  },
  {
    id: 42,
    topic: 'bipolar',
    basis: 'named',
    signal: 'Bipolar disorder and psychosis',
    version: 'Thunderbolts #113, #128',
    note: 'Moonstone, a psychiatrist who works alongside Norman Osborn on the Thunderbolts, discusses the medication he takes for bipolar disorder. Another psychiatrist, Doc Samson, describes periods when Norman loses touch with reality.',
    refs: [
      ['SpiderFan · Thunderbolts #113', 'https://spiderfan.org/review/comics/thunderbolts/113.html'],
      [
        'Comic Book Revolution · Thunderbolts #128',
        'https://www.comicbookrevolution.com/comic-book-review-thunderbolts-128/',
      ],
      [
        'NIMH · Understanding psychosis',
        'https://www.nimh.nih.gov/health/publications/understanding-psychosis',
      ],
    ],
  },
  {
    id: 357,
    topic: 'bipolar',
    basis: 'named',
    signal: 'Family history',
    version: 'The Unstoppable Wasp #4–5 (2019)',
    note: 'When Nadia van Dyne shows signs of mania, Janet van Dyne recognizes changes she has seen before. Janet explains that Nadia’s father, the scientist Hank Pym, has bipolar disorder.',
    refs: [
      [
        'The Beat · Jeremy Whitley on mental health',
        'https://www.comicsbeat.com/nycc-19-comics-and-mental-health-panel/',
      ],
      [
        'Panels · The Unstoppable Wasp #4',
        'https://bleedingcool.com/comics/hank-pym-diagnosed-bipolar-unstoppable-wasp-spoilers/',
      ],
    ],
  },
  {
    id: 387,
    topic: 'bipolar',
    basis: 'named',
    signal: 'Self-description',
    version: '52 #49 (2007)',
    note: 'While a prisoner on Oolong Island, scientist Will Magnus tells the other captives that he has bipolar disorder. Their captor, Chang Tzu, has taken away his medication.',
    refs: [['Comic Book Revolution · 52 #49', 'https://www.comicbookrevolution.com/comic-book-review-52-49/']],
  },
  {
    id: 338,
    topic: 'depression',
    basis: 'named',
    signal: 'Depression and addiction',
    version: 'Roy Harper · Speedy to Arsenal',
    note: 'Roy Harper loses his home and his partnership with Green Arrow when his mentor finds out about his heroin use. In its account of those years, DC describes Roy’s depression alongside his struggle with addiction.',
    refs: [['DC · Arsenal', 'https://www.dc.com/characters/arsenal']],
  },
  {
    id: 11,
    topic: 'depression',
    basis: 'named',
    signal: 'Despair',
    version: 'Batman: Ego',
    note: 'In Batman: Ego, Bruce Wayne spends a night asking himself whether becoming Batman has ever helped the people he wanted to protect. DC describes the depression behind his doubts about continuing.',
    refs: [
      [
        'DC · Stories of Batman’s second year',
        'https://www.dc.com/blog/2022/02/28/the-terrible-twos-stories-of-batmans-second-year',
      ],
    ],
  },
  {
    id: 284,
    topic: 'depression',
    basis: 'named',
    signal: 'Humor as a coping strategy',
    version: 'The New Teen Titans #3, #14',
    note: 'Garfield Logan, the Teen Titan known as Beast Boy, says he uses humor to cope with depression. He tells his teammates how hard he tried to make people laugh after his parents died and how lonely he still felt.',
    refs: [
      [
        'Drew University · J. Roeder, p. 41',
        'https://digitalcollections.drew.edu/UniversityArchives/ThesesAndDissertations/CSGS/PhD/2023/Roeder/openaccess/JRoeder.pdf#page=49',
      ],
    ],
  },
  {
    id: 20,
    topic: 'depression',
    basis: 'named',
    signal: 'Recurring depression',
    version: 'Daredevil #10 (2014 series)',
    note: 'Matt Murdock describes his depression as something that returns even when his life is going well. During an episode he finds it hard to question his harshest judgments about himself.',
    refs: [
      [
        'Psychology Today · Daredevil #10',
        'https://www.psychologytoday.com/us/blog/maybe-its-just-me/201506/marvel-comics-daredevil-shows-the-experience-depression',
      ],
    ],
  },
  {
    id: 254,
    topic: 'depression',
    basis: 'reading',
    signal: 'Loss of pleasure',
    version: 'Deadpool #6 (2018 series)',
    note: 'Wade loses interest in almost everything that usually gives him pleasure, even his own jokes. Deadpool #6 follows him for one day, so the reader sees the change in his mood without knowing how long it lasts.',
    refs: [['Comic Watch · Deadpool #6', 'https://comic-watch.com/comic-book-reviews/deadpool-6-pagliacci']],
  },
  {
    id: 357,
    topic: 'depression',
    basis: 'reading',
    signal: 'Withdrawal and despair',
    version: 'West Coast Avengers #17 (1987)',
    note: 'Hank Pym withdraws from his teammates and finds little comfort in the laboratory work he used to love. A later comic confirms that Hank has bipolar disorder. We think the earlier story may show a period of depression.',
    refs: [
      [
        'Issue notes · West Coast Avengers #17',
        'https://nickperon.squarespace.com/avengers-west-coast-1980s/west-coast-avengers-vol-2-17',
      ],
      [
        'The Unstoppable Wasp #4',
        'https://bleedingcool.com/comics/hank-pym-diagnosed-bipolar-unstoppable-wasp-spoilers/',
      ],
    ],
  },
  {
    id: 318,
    topic: 'depression',
    basis: 'reading',
    signal: 'Hopelessness',
    version: 'Kraven’s Last Hunt',
    note: 'Kraven has spent years trying to prove he’s a better hunter than Spider-Man. Even after defeating him, he sees no future for himself. His thoughts keep returning to his parents’ deaths and his own sense of failure.',
    refs: [
      [
        'Hypercritic · Kraven’s Last Hunt',
        'https://hypercritic.org/collection/mark-zeck-john-marc-dematteis-kravens-last-hunt-comics-1987-review',
      ],
    ],
  },
  {
    id: 191,
    topic: 'depression',
    basis: 'reading',
    signal: 'Pervasive doubt',
    version: 'Mister Miracle #4 (2017)',
    note: 'Scott Free begins to doubt the parts of his life he values most, including his marriage to Big Barda. As he loses confidence in his own judgment, he feels increasingly cut off from the people who care about him.',
    refs: [
      [
        'Bleeding Cool · Mister Miracle #4',
        'https://bleedingcool.com/comics/mister-miracle-4-review-portrayal-depression/',
      ],
    ],
  },
  {
    id: 28,
    topic: 'depression',
    basis: 'reading',
    signal: 'Treatment and recovery',
    version: 'Scarlet Witch · James Robinson’s run',
    note: 'Wanda Maximoff talks openly about going to therapy and taking medication for depression. Returning to work as the Scarlet Witch also gives her a daily reason to get out and see other people.',
    refs: [
      [
        'The Comic Vault · Wanda’s recovery',
        'https://alteregoethos.wordpress.com/2019/01/26/scarlet-witch-depression/',
      ],
    ],
  },
  {
    id: 40,
    topic: 'dissociation',
    basis: 'creator',
    signal: 'Childhood onset',
    version: 'The Immortal Hulk',
    note: 'Writer Al Ewing says Bruce Banner developed dissociative identity disorder as a child, years before the gamma explosion that gave him his powers. In The Immortal Hulk, Bruce and his other identities start making decisions together.',
    refs: [
      [
        'Comicon · Al Ewing interview',
        'https://comicon.com/2020/04/06/families-monsters-on-the-couch-with-al-ewing/',
      ],
    ],
  },
  {
    id: 158,
    topic: 'dissociation',
    basis: 'reading',
    signal: 'Changing identities',
    version: 'The New Mutants #25–28',
    note: 'David Haller has several identities that can take control of his body. He can also absorb other people’s minds through his mutant powers. Writer Si Spurrier has questioned whether a single diagnosis can explain everything David experiences.',
    refs: [
      ['Wired · Legion’s comic-book history', 'https://www.wired.com/2017/02/legion-comic-book-history/'],
      [
        'Los Angeles Times · Si Spurrier interview',
        'https://www.latimes.com/la-et-hc-xmen-legacy-simon-spurrier-legion-20121222-story.html',
      ],
    ],
  },
  {
    id: 279,
    topic: 'dissociation',
    basis: 'named',
    aliases: ['Steven Grant', 'Jake Lockley'],
    signal: 'Marc Spector, Steven Grant and Jake Lockley share one body',
    version: 'Moon Knight #14 (2022)',
    note: 'Marc Spector has dissociative identity disorder. His other identities include Steven Grant, a wealthy businessman, and Jake Lockley, a cab driver. They share one body, so every time Marc risks his life as Moon Knight, he risks theirs too. Steven and Jake want a say in those decisions.',
    refs: [
      ['RazorFine · Moon Knight #14 (2022)', 'https://www.razorfine.com/comics/moon-knight-2021-14/'],
      [
        'Popverse · Moon Knight’s history with DID',
        'https://www.thepopverse.com/a-history-of-moon-knights-dissociative-identity-disorder-in-marvel-comics',
      ],
    ],
  },
  {
    id: 294,
    topic: 'dissociation',
    basis: 'reading',
    signal: 'Second identity',
    version: 'All-Star Batman · Two-Face (2024)',
    note: 'In several versions of his origin, Harvey Dent is aware of a second identity as a child. He keeps it hidden until an acid attack scars his face. DC says the comics have never confirmed DID for Harvey.',
    refs: [
      [
        'DC · Alex Jaffe on Harvey Dent',
        'https://www.dc.com/blog/2026-02-06/can-you-explain-the-poll-that-decided-jason-todd-s-fate',
      ],
    ],
  },
  {
    id: 338,
    topic: 'addiction',
    basis: 'named',
    signal: 'Heroin',
    version: 'Green Lantern #85–86 · Speedy',
    note: 'Roy Harper starts using heroin while he’s Green Arrow’s teenage partner, Speedy. Black Canary helps him through withdrawal. Readers can follow his recovery into adulthood, when he takes the name Arsenal.',
    refs: [
      [
        'DC · Green Lantern #85',
        'https://www.dc.com/comics/green-lantern-facsimile-edition-2019/green-lantern-85-facsimile-edition-1',
      ],
      ['DC · Arsenal', 'https://www.dc.com/characters/arsenal'],
    ],
  },
  {
    id: 285,
    topic: 'addiction',
    basis: 'reading',
    signal: 'Venom',
    version: 'Secret Six #2, #7',
    note: 'Bane is trying to stay off Venom, the drug that gives him superhuman strength. When he uses it to save a teammate named Scandal Savage, he considers that a setback in his recovery.',
    refs: [
      [
        'P. C. Bryan · Panic at the Discourse, p. 64',
        'https://panicdiscourse.com/wp-content/uploads/2019/04/58-66-The-Redemption-of-Catman-and-Bane.pdf#page=7',
      ],
    ],
  },
  {
    id: 11,
    topic: 'addiction',
    basis: 'named',
    signal: 'Venom',
    version: 'Legends of the Dark Knight #16–20 · Venom',
    note: 'After failing to lift a weight in time to save a child, Batman starts taking pills that make him stronger. He becomes dependent on the drug, Venom, and asks his butler Alfred to keep him in the Batcave while he goes through withdrawal.',
    refs: [
      [
        'DC · Batman anthology stories',
        'https://www.dc.com/blog/2024/09/12/bite-sized-bats-five-of-the-best-batman-anthology-stories',
      ],
      [
        'DC · Batman: Venom',
        'https://www.dc.com/graphic-novels/batman-legends-of-the-dark-knight-1989/batman-venom-new-edition',
      ],
    ],
  },
  {
    id: 26,
    topic: 'addiction',
    basis: 'named',
    signal: 'Morphine',
    version: 'Iron Man #20 (2020 series)',
    note: 'In Iron Man #20, Tony Stark comes home from treatment for dependence on morphine, a painkiller. This story takes place years after he first sought help for his drinking.',
    refs: [
      [
        'Marvel preview via Comicon · Iron Man #20',
        'https://comicon.com/2022/06/12/is-tony-proposing-to-patsy-previewing-iron-man-20/',
      ],
    ],
  },
  {
    id: 167,
    topic: 'addiction',
    basis: 'reading',
    signal: 'Nicotine',
    version: 'Hellblazer #41–46 · Dangerous Habits',
    note: 'John Constantine keeps smoking even after he learns he has terminal lung cancer. In Dangerous Habits, he tries to find a way to survive the cancer while struggling to give up cigarettes.',
    refs: [
      [
        'Comics Bookcase · Dangerous Habits',
        'https://www.comicsbookcase.com/updates/2019/5/9/hellblazer-dangerous-habits-what-rock-bottom-feels-like',
      ],
    ],
  },
  {
    id: 344,
    topic: 'addiction',
    basis: 'creator',
    signal: 'Man-Bat serum',
    version: 'Man-Bat #1–5 (2021)',
    note: 'Scientist Kirk Langstrom keeps taking a serum that turns him into a giant bat, even as it threatens his marriage. Writer Dave Wielgosz describes Kirk’s dependence on the serum as a way of exploring addiction.',
    refs: [['Dave Wielgosz · Creator notes on Man-Bat #5', 'https://weeklyupdave.beehiiv.com/p/manbat-5/']],
  },
  {
    id: 19,
    topic: 'addiction',
    basis: 'named',
    signal: 'Brane',
    version: 'Future State: Gotham #16',
    note: 'In the possible future shown in Future State: Gotham, Dick Grayson becomes dependent on a drug called Brane that gives him psychic abilities. His family intervenes when they see how much the drug has changed his behavior.',
    refs: [
      [
        'DC · Future State: Gotham #16',
        'https://www.dc.com/comics/future-state-gotham-2021/future-state-gotham-16',
      ],
    ],
  },
  {
    id: 286,
    topic: 'addiction',
    basis: 'named',
    signal: 'Venom',
    version: 'Red Hood and the Outlaws #36 · The New 52',
    note: 'Jason Todd goes back to using the strength drug Venom while searching for his missing teammate Starfire. DC describes this as a relapse in the New 52 version of his story.',
    refs: [
      [
        'DC · Red Hood and the Outlaws #36',
        'https://www.dc.com/comics/red-hood-and-the-outlaws-2011/red-hood-and-the-outlaws-36',
      ],
    ],
  },
  {
    id: 66,
    topic: 'addiction',
    basis: 'named',
    aliases: ['Bob Reynolds'],
    signal: 'Sentry serum',
    version: 'Dark Avengers #13–14',
    note: 'In this version of his origin, Bob Reynolds already struggles with drug addiction when he first takes the serum that turns him into the Sentry. He later becomes dependent on the serum itself.',
    refs: [
      ['SpiderFan · Dark Avengers #14', 'https://spiderfan.org/review/comics/dark_avengers/014.html'],
      ['Psychiatric News · Paul Jenkins', 'https://psychiatryonline.org/doi/full/10.1176/appi.pn.2025.06.6.28'],
    ],
  },
  {
    id: 11,
    topic: 'ocd',
    basis: 'named',
    signal: 'Childhood signs',
    version: 'Batman: The Imposter #1 · Black Label',
    note: 'In Batman: The Imposter, Dr. Leslie Thompkins recalls signs of obsessive-compulsive disorder when she treated Bruce Wayne as a child. She’s describing the Bruce in this particular retelling of his early years.',
    refs: [
      [
        'DC · Batman: The Imposter',
        'https://www.dc.com/blog/2022/03/21/how-batman-the-imposter-is-the-perfect-movie-follow-up',
      ],
    ],
  },
  {
    id: 292,
    topic: 'ocd',
    basis: 'reading',
    signal: 'Compulsion to leave riddles',
    version: 'Batman #179 (1966)',
    note: 'The Riddler knows his clues help Batman catch him. In Batman #179 he tries to commit a robbery without leaving a riddle and finds he can’t resist the urge. That loss of control is why we included him here.',
    refs: [
      [
        'Attack of the 50 Year Old Comic Books · Batman #179',
        'https://50yearoldcomics.com/2016/01/20/batman-179-march-1966/',
      ],
      [
        'The Escapist · Reading the Riddler through OCD',
        'https://www.escapistmagazine.com/the-riddler-reflects-the-real-experience-of-ocd/',
      ],
    ],
  },
  {
    id: 11,
    topic: 'odd',
    basis: 'named',
    signal: 'Childhood signs',
    version: 'Batman: The Imposter #1 · Black Label',
    note: 'Dr. Leslie Thompkins remembers being concerned about young Bruce Wayne’s defiance while she was treating him. In Batman: The Imposter, she names oppositional defiant disorder as one possibility.',
    refs: [
      [
        'DC · Batman: The Imposter',
        'https://www.dc.com/blog/2022/03/21/how-batman-the-imposter-is-the-perfect-movie-follow-up',
      ],
    ],
  },
  {
    id: 21,
    topic: 'ptsd',
    basis: 'creator',
    signal: 'Recovery after trauma',
    version: 'Batgirl #35 onward · Burnside',
    note: 'Barbara Gordon moves to a new neighborhood in Gotham and tries to start over as Batgirl. Co-writer Brenden Fletcher says her struggle with PTSD was one reason she wanted a fresh start in Burnside.',
    refs: [
      [
        'The Beat · Brenden Fletcher interview',
        'https://www.comicsbeat.com/sdcc-15-we-talk-cape-snaps-controversy-and-cons-with-the-batgirl-of-burnside-team/',
      ],
    ],
  },
  {
    id: 11,
    topic: 'ptsd',
    basis: 'named',
    signal: 'PTSD suggested by Dr. Thompkins',
    version: 'Batman: The Imposter #1 · Black Label',
    note: 'Dr. Leslie Thompkins treated Bruce Wayne after his parents were murdered. In Batman: The Imposter, she raises PTSD as one possible explanation for the problems she saw in him as a child.',
    refs: [
      [
        'DC · Batman: The Imposter',
        'https://www.dc.com/blog/2022/03/21/how-batman-the-imposter-is-the-perfect-movie-follow-up',
      ],
    ],
  },
  {
    id: 284,
    topic: 'ptsd',
    basis: 'reading',
    signal: 'Distress after a shooting',
    version: 'Titans #1 (2023)',
    note: 'Deathstroke shoots Garfield Logan in the head and nearly kills him. By Titans #1, Garfield’s injured eye has healed. He still struggles with the fear that another attack could come at any moment.',
    refs: [['GeekDad · Titans #1', 'https://geekdad.com/2023/05/review-titans-1-a-death-in-the-family/']],
  },
  {
    id: 215,
    topic: 'ptsd',
    basis: 'creator',
    signal: 'Hypervigilance',
    version: 'Bishop: War College (2023)',
    note: 'Bishop grew up in a future where mutants were hunted and imprisoned. Writer J. Holtham describes how Bishop stays alert for danger even among friends because he fears what might happen if he lets his guard down.',
    refs: [
      [
        'Popverse · J. Holtham interview',
        'https://www.thepopverse.com/j-holtham-bishop-marvel-new-mutants-x-men',
      ],
    ],
  },
  {
    id: 22,
    topic: 'ptsd',
    basis: 'reading',
    signal: 'Fragmented memories',
    version: 'Black Widow: Deadly Origin #2 (2009)',
    note: 'As Natasha Romanoff remembers her training, the drawings show her at several ages at once. The reader sees how the past intrudes on her present and how hard it is for Natasha to tell which memories she can trust.',
    refs: [
      [
        'Katharina Wiedlack · Ballerina with PTSD',
        'https://www.researchgate.net/publication/344166756_Ballerina_with_PTSD_imagining_Russia_in_contemporary_Black_Widow_comics',
      ],
    ],
  },
  {
    id: 45,
    topic: 'ptsd',
    basis: 'named',
    signal: 'Abuse by the Joker',
    version: 'Injustice: Ground Zero',
    note: 'In the Injustice comics, Harley Quinn still lives with the effects of the Joker’s abuse after he dies. DC describes her struggle to move on and rebuild her life as part of living with PTSD.',
    refs: [
      [
        'DC · Twelve moments that defined Harley Quinn',
        'https://www.dc.com/blog/2022/09/29/lady-of-lunacy-twelve-moments-that-defined-harley-quinn',
      ],
    ],
  },
  {
    id: 210,
    topic: 'ptsd',
    basis: 'reading',
    signal: 'Freezing under threat',
    version: 'Ironheart #2 (2018 series)',
    note: 'A shooting killed Riri Williams’s stepfather and her friend Natalie. During a later fight, Riri relives the shooting so vividly that she freezes and an attacker damages her armor before she can respond.',
    refs: [
      [
        'The Geek Twins · Ironheart #2',
        'https://thegeektwins.com/2019/01/review-marvels-ironheart-2-proves-its.html',
      ],
    ],
  },
  {
    id: 228,
    topic: 'ptsd',
    basis: 'named',
    signal: 'Witnessing a murder',
    version: 'Green Lanterns · Jessica Cruz',
    note: 'Jessica Cruz witnessed the murder of her friends during a hunting trip. DC connects her PTSD to that experience. Even after becoming a Green Lantern, she sometimes has panic attacks while fighting alongside her teammates.',
    refs: [
      [
        'DC · Green Lantern history',
        'https://www.dc.com/blog/2020/05/22/in-brightest-day-twelve-iconic-moments-in-the-green-lantern-saga',
      ],
    ],
  },
  {
    id: 315,
    topic: 'ptsd',
    basis: 'reading',
    signal: 'Fear of losing control',
    version: 'Jessica Jones #14 (2016 series)',
    note: 'Kilgrave once used his power to control Jessica Jones’s mind. When he escapes, she fears he may be controlling the people around her, including her family. She turns to her friend Carol Danvers for a safe place to stay.',
    refs: [
      [
        'Comic Watch · The Return of the Purple Man',
        'https://comic-watch.com/comic-book-reviews/jessicajones14',
      ],
    ],
  },
  {
    id: 191,
    topic: 'ptsd',
    basis: 'named',
    signal: 'Wartime trauma',
    version: 'Mister Miracle (2017–18)',
    note: 'Scott Free and his wife Big Barda try to build a life together on Earth while they’re still being called away to fight a war. DC describes Tom King’s series as a story about a superhero living with PTSD.',
    refs: [['DC · Battle & Trauma in Comics', 'https://www.dc.com/blog/2017/12/14/dc-in-d-c-on-mlk-weekend']],
  },
  {
    id: 76,
    topic: 'ptsd',
    basis: 'reading',
    signal: 'Survivor guilt',
    version: 'Guardians of the Galaxy #6 (2020 series)',
    note: 'Richard Rider talks to a therapist about the years he spent fighting wars in space. He blames himself for the apparent death of his friend Peter Quill, the hero known as Star-Lord.',
    refs: [
      ['Capes on the Couch · Nova, episode 178', 'https://capesonthecouch.com/issue-178-richard-rider-nova/'],
    ],
  },
  {
    id: 5,
    topic: 'ptsd',
    basis: 'named',
    signal: 'PTSD suggested in inner dialogue',
    version: 'The Eat. Bang! Kill. Tour #5',
    note: 'Poison Ivy imagines what her partner Harley Quinn, a former psychiatrist, might say if she were treating her. PTSD is one explanation Ivy considers during that imaginary conversation.',
    refs: [
      [
        'My Comic Relief · The Eat. Bang! Kill. Tour',
        'https://mycomicrelief.wordpress.com/2022/07/26/harley-ivys-lessons-in-life-love-and-unburdening-c-o-the-eat-bang-kill-tour/',
      ],
    ],
  },
  {
    id: 286,
    topic: 'ptsd',
    basis: 'reading',
    signal: 'Reliving the attack',
    version: 'Red Hood and the Outlaws #10 (2017)',
    note: 'The Joker killed Jason Todd when he was Robin. Years after coming back to life, Jason is held near the place where he died. Being there brings back memories so vivid that he feels he’s facing the Joker again.',
    refs: [
      [
        'Dark Knight News · Red Hood and the Outlaws #10',
        'https://darkknightnews.com/2017/05/13/review-red-hood-outlaws-10/',
      ],
    ],
  },
  {
    id: 269,
    topic: 'ptsd',
    basis: 'creator',
    signal: 'Withdrawal',
    version: 'Exceptional X-Men (2024)',
    note: 'Kitty Pryde leaves the X-Men and tries to live an ordinary life after a war against an organization that hunts mutants. Editor Tom Brevoort links her decision to step away from the team to PTSD.',
    refs: [
      [
        'Bleeding Cool · Editor Tom Brevoort on Kitty',
        'https://bleedingcool.com/comics/age-of-krakoa-gave-kitty-pryde-ptsd-before-exceptional-x-men/',
      ],
    ],
  },
  {
    id: 34,
    topic: 'ptsd',
    basis: 'reading',
    signal: 'Panic attacks',
    version: 'Hulk #1–6 (2016 series)',
    note: 'After Thanos nearly kills her, Jennifer Walters starts having panic attacks at her law office. She uses breathing exercises and watches cooking videos to help herself calm down.',
    refs: [
      [
        'Gizmodo · Trauma in Hulk',
        'https://gizmodo.com/marvels-hulk-is-telling-a-painful-story-about-the-psych-1795895314',
      ],
    ],
  },
  {
    id: 1,
    topic: 'ptsd',
    basis: 'named',
    signal: 'Intrusive memories · PTSD suggested',
    version: 'Superman: Lost #6 (2023)',
    note: 'In Superman: Lost, Clark lives on another planet while stranded far from Earth. Back with the Justice League, he keeps reliving the race to save that world before its sun exploded. DC describes his symptoms as possible PTSD.',
    refs: [['DC · Superman: Lost #6', 'https://www.dc.com/comics/superman-lost/superman-lost-6']],
  },
  {
    id: 8,
    topic: 'ptsd',
    basis: 'named',
    signal: 'Rogue’s suggestion, disputed by Logan',
    version: 'Uncanny X-Men #6 (2024 series)',
    note: 'Rogue suggests that Wolverine has PTSD after years of violence and loss. Logan questions whether that explains what he’s going through.',
    refs: [
      [
        'SuperHeroHype · Uncanny X-Men #6',
        'https://www.superherohype.com/comics/588056-uncanny-x-men-6-confirms-one-thing-wolverines-healing-factor-cannot-fix',
      ],
      ['ComicsXF · Uncanny X-Men #6', 'https://comicsxf.com/2024/12/08/uncanny-xmen-6/'],
    ],
  },
  {
    id: 'gabrielle-haller',
    topic: 'schizophrenia',
    basis: 'named',
    signal: 'An older diagnosis of catatonic schizophrenia',
    version: 'Uncanny X-Men #161 (1982)',
    note: 'Gabrielle Haller survived the Holocaust. When Charles Xavier meets her in a hospital in Israel, her doctors describe her withdrawal as catatonic schizophrenia. The DSM once used that term. Today, clinicians recognize that catatonia can occur with several different conditions.',
    refs: [
      ['Uncanny X-Men · Issue #161', 'https://uncannyxmen.net/comics/issue/uncanny-x-men-1st-series-161'],
      ['Uncanny X-Men · New Mutants #27', 'https://uncannyxmen.net/node/12508'],
    ],
  },
  {
    id: 'hugo-strange',
    topic: 'schizophrenia',
    basis: 'named',
    aliases: ['Professor Hugo Strange', 'Doctor Hugo Strange'],
    signal: 'DC uses the term in a character introduction',
    version: 'DC’s guide to Gotham · Mr. Freeze (2016)',
    note: 'DC mentions schizophrenia in an article introducing viewers of the TV series Gotham to Hugo Strange’s history in the comics. The article uses the term briefly and gives few details about his symptoms.',
    refs: [
      [
        'DC · The comic book history of Hugo Strange',
        'https://www.dc.com/blog/2016/02/29/the-dctv-secrets-of-gotham-ep-2-12-mr-freeze',
      ],
    ],
  },
  {
    id: 'madame-rouge',
    topic: 'schizophrenia',
    basis: 'named',
    signal: 'An outdated use of the term in her origin story',
    version: 'Doom Patrol #112 · DC’s account of Laura De Mille’s origin',
    note: 'DC says doctors diagnosed Laura De Mille with schizophrenia after a car crash. The story gives her two opposing personalities. That portrayal reflects an old misconception about schizophrenia. Distinct identities are a feature of dissociative identity disorder.',
    refs: [
      ['DC · Who is Madame Rouge?', 'https://www.dc.com/blog/2021/09/23/doom-patrol-who-is-madame-rouge'],
      [
        'NIMH · Schizophrenia and dissociative identity disorder',
        'https://www.nimh.nih.gov/health/publications/schizophrenia',
      ],
    ],
  },
  {
    id: 'murmur',
    topic: 'schizophrenia',
    basis: 'named',
    signal: 'DC identifies schizophrenia in Michael Amar’s backstory',
    version: 'The Flash · DC’s 2020 profile of Murmur',
    note: 'Michael Amar is a surgeon who hears voices. DC explicitly identifies schizophrenia in its account of how he became the Flash villain Murmur. His violent behavior is a poor guide to what the condition is like for most people.',
    refs: [
      [
        'DC · Michael Amar’s backstory',
        'https://www.dc.com/blog/2020/10/30/counting-kills-the-five-deadliest-serial-killers-in-the-dc-universe',
      ],
      ['NIMH · Schizophrenia and violence', 'https://www.nimh.nih.gov/health/publications/schizophrenia'],
    ],
  },
  {
    id: 'starman',
    topic: 'schizophrenia',
    basis: 'named',
    aliases: ['Star Boy', 'Starboy', 'Thomas Kallor'],
    signal: 'Thom talks about his schizophrenia',
    version: 'Justice Society of America #19 (2008)',
    note: 'Thom Kallor, also known as Star Boy, travels back from the 31st century to join the Justice Society. The treatment he takes for schizophrenia hasn’t been invented yet. In issue #19, he tells his teammate Mister Terrific that his symptoms have eased since an encounter with a being named Gog.',
    refs: [
      [
        'DC · Justice Society of America #19',
        'https://www.dc.com/comics/justice-society-of-america-2007/justice-society-of-america-19',
      ],
      [
        'Comic Book Revolution · Thom’s conversation with Mister Terrific',
        'https://www.comicbookrevolution.com/comic-book-review-justice-society-of-7/',
      ],
      [
        'Pacific Standard · Starman and treatment in the 31st century',
        'https://psmag.com/news/suicide-squad-would-have-been-much-better-with-a-more-accurate-depiction-of-mental-illness/',
      ],
    ],
  },
  {
    id: 66,
    topic: 'schizophrenia',
    basis: 'named',
    aliases: ['Bob Reynolds'],
    signal: 'Dr. Worth’s assessment',
    version: 'The Sentry #5 (2006)',
    note: 'Dr. Cornelius Worth, who treats Bob Reynolds in The Sentry #5, says Bob has schizophrenia. Paul Jenkins, who co-created the Sentry, has discussed how he wrote Bob’s experience of the condition.',
    refs: [
      [
        'Issue notes · The Sentry #5',
        'https://nickperon.squarespace.com/avengers-limited-series-2000s/sentry-vol-2-5a',
      ],
      ['Psychiatric News · Paul Jenkins', 'https://psychiatryonline.org/doi/full/10.1176/appi.pn.2025.06.6.28'],
      [
        'Psychiatry Unboxed · Paul Jenkins interview',
        'https://podcasts.apple.com/us/podcast/interview-34-thunderbolts-super-hero-with/id1627910252?i=1000708861905',
      ],
    ],
  },
  {
    id: 271,
    topic: 'phobias',
    basis: 'named',
    signal: 'Arachnophobia',
    version: 'Amazing Spider-Man #296–297',
    note: 'After Spider-Man badly beats him in a fight, Otto Octavius develops a fear of spiders. Even an ordinary spider can frighten him long after the fight is over.',
    refs: [
      [
        'AIPT · Doctor Octopus and arachnophobia',
        'https://aiptcomics.com/2019/07/30/reality-check-could-getting-beaten-by-spider-man-cause-arachnophobia-in-dr-octopus/',
      ],
    ],
  },
  {
    id: 4,
    topic: 'phobias',
    basis: 'named',
    signal: 'Claustrophobia',
    version: 'X-Men #101–102',
    note: 'As a child, Ororo Munroe was trapped under the rubble of her home. Years later, while fighting at an Irish castle called Cassidy Keep, the thought of being buried again leaves her struggling to breathe.',
    refs: [
      [
        'Looper · Storm’s claustrophobia',
        'https://www.looper.com/1607643/x-men-storm-biggest-weakness-marvel-history-claustrophobia/',
      ],
      ['UncannyXMen.net · X-Men #102', 'https://uncannyxmen.net/comics/issue/x-men-1st-series-102'],
    ],
  },
  {
    id: 310,
    topic: 'phobias',
    basis: 'reading',
    signal: 'Claustrophobia',
    version: 'Tony Stark: Iron Man (2018) #2',
    note: 'After James Rhodes comes back to life, he feels trapped inside his close-fitting War Machine suit. He switches to a larger armored vehicle called the Manticore so he has more room to move.',
    refs: [['Movie Rewind · War Machine’s comic history', 'https://www.movierewind.com/2020/war-machine']],
  },
]
