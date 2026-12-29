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
    terms: 'ADHD, Attention-deficit/hyperactivity disorder, impulsivity, inattention',
    chapter: 'Neurodevelopmental disorders',
    definition:
      'ADHD affects attention, impulse control or activity level over time and in more than one setting. Symptoms begin in childhood.',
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
    terms: 'Schizophrenia spectrum',
    chapter: 'Schizophrenia spectrum and other psychotic disorders',
    definition:
      'Schizophrenia can affect perception, motivation and thinking. We only included portrayals that name the condition, since voices in a comic can come from a telepath. Most people with schizophrenia are never violent.',
    refs: [['NIMH · schizophrenia', 'https://www.nimh.nih.gov/health/publications/schizophrenia']],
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

// One row per character and list. The version and the basis apply to that row alone.
export const entries = [
  {
    id: 349,
    topic: 'psychopathy',
    basis: 'reading',
    signal: 'Enjoyment of suffering',
    version: 'Catwoman #15 · War Games',
    note: 'Roman enjoys tormenting Selina’s family. He knows which people she feels responsible for and goes after them repeatedly.',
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
    note: 'Bullseye kills Elektra to get his old job back. He’s just as willing to kill for the fun of it when nobody’s paying.',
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
    note: 'Cletus was a serial killer before he met the symbiote. He picks a victim from the phone book because he dislikes the man’s name.',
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
    note: 'Norman trains Peter with electric shocks and calls the result a free choice. His remorse over Gwen Stacy in Gold Goblin comes after the Sin-Eater has changed him.',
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
    note: 'Elliot uses his surgical training to remove Selina’s heart just to hurt Bruce. His willingness to hurt people close to him goes back to his own family.',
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
    note: 'DC calls the Joker a psychopath. He deliberately uses Barbara’s suffering to see if he can break her father, Jim Gordon.',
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
    note: 'Sinister arranges Madelyne Pryor’s life around his breeding plans. The moment Jean returns, he orders Madelyne killed.',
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
    note: 'Schmidt manipulates John Walker into fighting Steve Rogers. When Magneto confronts him about his Nazi crimes, Schmidt tries to put Magneto on trial instead.',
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
    note: 'Thawne rewrites Barry’s childhood to make him lonely. He even erases a friend from history, leaving Barry no way to know what he lost.',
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
    note: 'Creed saves some of his worst attacks for Logan’s birthday. He chooses victims, including Logan’s son, for the pain their deaths will cause Logan.',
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
    note: 'Crane deliberately brings out a person’s worst fears to study the result. Even in Arkham he finds people who can’t get away from his experiments.',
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
    note: 'Victor meets a version of himself who built a better world by forgiving Reed Richards. He’d sooner erase that world than admit the other Doom had a point.',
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
    note: 'Otto wants the survivors of a catastrophe to remember his genius. Peter can stall him just by questioning whether anyone will remember him.',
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
    note: 'Norman takes Harry’s setbacks as a personal insult. Doc Samson mentions Norman’s narcissism when the president asks if he’s fit to lead a security agency.',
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
    note: 'Lex resents the admiration Superman gets. He’d give up the chance to make everyone happy just to beat him.',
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
    note: 'Beck holds a child hostage while demanding that Matt hear him out about the credit Hollywood owes him.',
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
    note: 'Edward wants Batman to know who outsmarted him. The chance to take credit is worth the risk of handing Batman a clue.',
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
    note: 'Bullseye uses murder to extort money and public fights to drum up business as a hired killer.',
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
    note: 'Kasady risks a baby’s life to slow down his pursuers. His record of killing strangers goes back years before he became Carnage.',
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
    note: 'Norman takes advantage of his partner’s arrest to seize the company. He later has his men force alcohol on a sober Flash Thompson and puts him behind the wheel.',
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
    note: 'Elliot sabotages his parents’ car as a child. As an adult he murders his mother when she threatens his inheritance.',
    refs: [['DC · Hush character profile', 'https://www.dc.com/characters/hush']],
  },
  {
    id: 282,
    topic: 'antisocial',
    basis: 'reading',
    signal: 'Hostages',
    version: 'A Death in the Family · No Man’s Land',
    note: 'The Joker repeatedly forces people into danger to punish someone else, from leaving Jason Todd with a bomb to using infants as hostages.',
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
    note: 'Fisk exploits a father’s need to pay his son’s medical bills to get false testimony. He also kidnaps a candidate’s son to fix an election.',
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
    note: 'Lex gives people the power of flight and cuts it off in midair. He’s willing to let strangers die to protect his own team’s publicity.',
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
    note: 'Essex manipulates whom Scott Summers meets, marries and has a child with. People in his experiments rarely get a choice.',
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
    note: 'Beck frames Spider-Man for robberies and later poses as a psychiatrist to trick him into revealing his identity.',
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
    note: 'Thawne repeatedly puts strangers in real danger so he can play the hero who rescues them.',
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
    note: 'Crane tests fear toxin on fellow inmates without their consent and then exposes people across Gotham.',
    refs: [
      ['DC · Detective Comics #835', 'https://www.dc.com/comics/detective-comics-1937/detective-comics-835'],
      ['DC · Scarecrow character profile', 'https://www.dc.com/characters/scarecrow'],
    ],
  },
  {
    id: 45,
    topic: 'adhd',
    basis: 'creator',
    signal: 'ADHD in the novels',
    version: 'DC Icons · Harley Quinn novels',
    note: 'Rachael Allen describes the teenage Harleen in her DC Icons novels as a scientist with ADHD.',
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
    note: 'Bart has trouble staying with a lesson and often acts before he’s thought it through. The comic leaves open how much of that comes from experiencing time differently.',
    refs: [
      [
        'Michał Siromski · Supertherapy, p. 93',
        'https://kulturoznawstwo.amu.edu.pl/wp-content/uploads/2021/10/SK_nr_3.pdf#page=93',
      ],
    ],
  },
  {
    id: 228,
    topic: 'agoraphobia',
    basis: 'named',
    signal: 'Avoiding public places',
    version: 'Green Lanterns · Jessica Cruz',
    note: 'After witnessing the murder of her friends, Jessica spends years afraid to leave her apartment. DC calls this agoraphobia.',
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
    note: 'Bob is afraid to leave home. His psychologist, Dr. Cornelius Worth, calls it agoraphobia.',
    refs: [
      [
        'Issue notes · The Sentry #5',
        'https://nickperon.squarespace.com/avengers-limited-series-2000s/sentry-vol-2-5a',
      ],
      ['Psychiatric News · Paul Jenkins', 'https://psychiatryonline.org/doi/10.1176/appi.pn.2025.06.6.28'],
    ],
  },
  {
    id: 32,
    topic: 'alcohol',
    basis: 'named',
    signal: 'Alcoholics Anonymous',
    version: 'Iron Man #24–25 (1998 series) · Warbird',
    note: 'Carol’s drinking puts an airliner at risk. The next issue shows her first Alcoholics Anonymous meeting.',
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
    note: 'Ronnie Raymond, one half of the original Firestorm, seeks treatment after his drinking interferes with rescues.',
    refs: [['DCU Guide · Showcase ’96 #6', 'https://www.dcuguide.com/Showcase_%2796_6']],
  },
  {
    id: 130,
    topic: 'alcohol',
    basis: 'reading',
    signal: 'Avoiding a relapse',
    version: 'Hercules #6 (2015 series)',
    note: 'Hercules keeps stepping away from the drinking at a victory party and asks Tony Stark for help staying sober.',
    refs: [['Kabooooom! · Hercules #6', 'https://kabooooom.com/2016/04/15/hercules-6-review/']],
  },
  {
    id: 26,
    topic: 'alcohol',
    basis: 'named',
    signal: 'Recovery',
    version: 'Iron Man #128 · Demon in a Bottle',
    note: 'Tony acknowledges he can’t control his drinking and accepts Bethany Cabe’s help. Later runs follow him through relapse and recovery.',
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
    note: 'After Kit leaves, John spends weeks drinking heavily and pushing away the people who try to help him.',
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
    note: 'Sage links her escalating drinking to the horrors she sees at work. Omega Red finds her unconscious.',
    refs: [['House to Astonish · X-Force #34 annotations', 'https://www.housetoastonish.com/?p=8499']],
  },
  {
    id: 251,
    topic: 'alcohol',
    basis: 'creator',
    signal: 'Recovery',
    version: 'Gotham Central · 52',
    note: 'Greg Rucka describes how rejection by her family affects Renee’s drinking and how Charlie helps her start to recover.',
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
    note: 'DC describes panic attacks and racing thoughts in fifteen-year-old Wally, even before the accident in Barry’s lab.',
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
    note: 'DC singles out Ryan’s social anxiety as a problem when he starts university.',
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
    note: 'Writer Margaret Stohl identifies Carol’s reaction to memories of her father during a fight as a panic attack.',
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
    note: 'Jessica knows Simon well and still worries that telling him about her anxiety will offend him. DC specifically mentions social anxiety.',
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
    note: 'Miles sees Doc Samson about the anxiety he’s been experiencing since Carnage Reigns.',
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
    note: 'Dr. Worth identifies generalized anxiety disorder in Bob, in addition to agoraphobia.',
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
    note: 'Reed Richards brings up anxiety when Cindy describes how overwhelming her Silk Sense has become. He recommends a psychiatrist.',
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
    note: 'Deniz Camp confirmed that he wrote FBI agent John Jones as autistic. This is the human John of the Absolute universe.',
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
    note: 'This origin identifies Manta as autistic in childhood. DC has since criticized that portrayal. Autism doesn’t explain his violence.',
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
    note: 'Jay Edidin discusses an autistic reading of Scott and his need to plan for every contingency. The issue leaves it open.',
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
    note: 'Reed describes himself as autistic. Other Fantastic Four writers have taken different approaches to Reed, so this entry covers Season One.',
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
    note: 'Brandon Montclare says autism informed how Amy Reeder wrote Lunella’s relationships. They chose to leave that unstated in the comic.',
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
    note: 'Moonstone names Norman’s bipolar disorder when she discusses his medication. Doc Samson also describes psychosis, which means losing touch with reality.',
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
    note: 'Janet brings up Hank’s bipolar diagnosis when she recognizes signs of mania in his daughter Nadia.',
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
    note: 'Will tells the other scientists on Oolong Island that he has bipolar disorder and that Chang Tzu took his medication.',
    refs: [['Comic Book Revolution · 52 #49', 'https://www.comicbookrevolution.com/comic-book-review-52-49/']],
  },
  {
    id: 338,
    topic: 'depression',
    basis: 'named',
    signal: 'Depression and addiction',
    version: 'Roy Harper · Speedy to Arsenal',
    note: 'DC names depression alongside Roy’s addiction after his break with Green Arrow.',
    refs: [['DC · Arsenal', 'https://www.dc.com/characters/arsenal']],
  },
  {
    id: 11,
    topic: 'depression',
    basis: 'named',
    signal: 'Despair',
    version: 'Batman: Ego',
    note: 'DC describes Bruce’s state as depression. The book focuses on a single night when he doubts whether his work has helped anyone.',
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
    note: 'Gar calls his constant joking a way of coping with depression and admits how little it helped after losing his parents.',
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
    note: 'Matt describes how his depression keeps coming back and how it feeds on the worst things he thinks about himself.',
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
    note: 'Wade can’t find any pleasure in things he normally loves, including his own jokes. The issue only shows us one day.',
    refs: [['Comic Watch · Deadpool #6', 'https://comic-watch.com/comic-book-reviews/deadpool-6-pagliacci']],
  },
  {
    id: 357,
    topic: 'depression',
    basis: 'reading',
    signal: 'Withdrawal and despair',
    version: 'West Coast Avengers #17 (1987)',
    note: 'Hank withdraws from his teammates and can’t get past his losses, even in the lab. We read this as a depressive episode in light of the later bipolar diagnosis.',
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
    note: 'Even after beating Spider-Man, Sergei sees little to live for. Grief over his parents and a sense of failure run through his thoughts.',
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
    note: 'Scott starts doubting even the parts of his life he’s happiest with. The series leaves room for another explanation of his despair.',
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
    note: 'Wanda talks about her depression, goes to therapy and takes medication. Helping other people gives her a routine she can stick to.',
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
    note: 'Al Ewing says Bruce developed DID long before the gamma bomb. In The Immortal Hulk, Bruce starts working with his other identities.',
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
    note: 'David’s identities take turns in control, but his powers also let him absorb other minds. Writer Si Spurrier questions how well DID fits.',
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
    signal: 'Shared control',
    version: 'Moon Knight #14 (2022)',
    note: 'Marc, Steven and Jake discuss who takes control and why Marc has tried to keep the others out of sight. The series explicitly addresses DID.',
    refs: [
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
    note: 'Harvey knows about the other identity years before the courtroom attack. DC says the comics have never confirmed DID for Harvey.',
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
    note: 'Roy’s heroin use comes to light during his years as Speedy. DC later follows his recovery as Arsenal.',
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
    note: 'Bane talks about using Venom to save Scandal as a lapse in his recovery. Earlier he’d refused it even when the team was losing.',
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
    note: 'Bruce becomes dependent on the strength pills he starts taking after a failed rescue.',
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
    note: 'Tony returns from treatment for morphine addiction. His recovery from alcohol addiction has a separate history.',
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
    note: 'John keeps smoking after learning he has terminal lung cancer. The series repeatedly shows how difficult it is for him to stop.',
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
    note: 'Dave Wielgosz uses Kirk’s repeated transformations as an analogy for addiction and the strain it puts on his marriage.',
    refs: [['Dave Wielgosz · Creator notes on Man-Bat #5', 'https://weeklyupdave.beehiiv.com/p/manbat-5/']],
  },
  {
    id: 19,
    topic: 'addiction',
    basis: 'named',
    signal: 'Brane',
    version: 'Future State: Gotham #16',
    note: 'In this possible future, Dick’s addiction to Brane prompts his family to intervene.',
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
    note: 'DC describes Jason’s return to Venom while looking for Starfire as a relapse.',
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
    version: 'Dark Avengers #14',
    note: 'This account of Bob’s origin describes an existing drug addiction and his later dependence on the serum.',
    refs: [
      ['SpiderFan · Dark Avengers #14', 'https://spiderfan.org/review/comics/dark_avengers/014.html'],
      ['Psychiatric News · Paul Jenkins', 'https://psychiatryonline.org/doi/10.1176/appi.pn.2025.06.6.28'],
    ],
  },
  {
    id: 11,
    topic: 'ocd',
    basis: 'named',
    signal: 'Childhood signs',
    version: 'Batman: The Imposter #1 · Black Label',
    note: 'Dr. Thompkins remembers signs of OCD in Bruce as a child. This is her observation in an alternate continuity.',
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
    note: 'Edward has good reasons to stop leaving riddles. In this issue he tries to pull off a theft without one and can’t resist the urge.',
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
    note: 'Dr. Leslie Thompkins recalls signs of oppositional defiant disorder in young Bruce. She’s describing an early concern in this version of Batman.',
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
    note: 'Brenden Fletcher says Barbara’s efforts to build a new life in Burnside grew out of her struggle with PTSD.',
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
    note: 'PTSD is one of the possibilities Dr. Thompkins raises with Bruce in this version of Batman.',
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
    note: 'After the shooting, Gar’s eye heals. The fear and distress last much longer.',
    refs: [['GeekDad · Titans #1', 'https://geekdad.com/2023/05/review-titans-1-a-death-in-the-family/']],
  },
  {
    id: 215,
    topic: 'ptsd',
    basis: 'creator',
    signal: 'Hypervigilance',
    version: 'Bishop: War College (2023)',
    note: 'J. Holtham describes Bishop’s constant vigilance and his fear that he’ll fall apart if he ever lets his guard down.',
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
    note: 'Images of Natasha at different ages overlap as she recalls her past. Even Natasha can’t always tell which memories are her own.',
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
    note: 'DC describes the lasting effects of the Joker’s abuse on Harley as PTSD in the Injustice comics.',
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
    note: 'Riri freezes when danger reminds her of losing family members to gun violence.',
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
    note: 'DC explicitly connects Jessica’s PTSD to witnessing the murder of her friends on a hunting trip.',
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
    note: 'After Kilgrave escapes, Jessica can’t trust anyone around her to be free of his control. She asks Carol for a safe place to stay.',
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
    note: 'DC identifies PTSD as a subject of Tom King’s series about the effects of war on Scott’s life with Barda.',
    refs: [['DC · Battle & Trauma in Comics', 'https://www.dc.com/blog/2017/12/14/dc-in-d-c-on-mlk-weekend']],
  },
  {
    id: 76,
    topic: 'ptsd',
    basis: 'reading',
    signal: 'Survivor guilt',
    version: 'Guardians of the Galaxy #6 (2020 series)',
    note: 'Richard brings years of war and his guilt about leaving Star-Lord behind into therapy.',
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
    note: 'Ivy imagines Dr. Quinzel trying to explain what she’s been experiencing. PTSD is one possibility Ivy considers.',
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
    note: 'Being held near the place where he died brings Jason back to the Joker’s attack in vivid detail.',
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
    note: 'Editor Tom Brevoort attributes Kitty’s withdrawal from the X-Men to PTSD after the war with Orchis.',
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
    note: 'After the fight with Thanos, Jen has panic attacks even at work. Breathing exercises and cooking videos help her settle down.',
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
    note: 'Clark keeps reliving the moment he ran out of time to save a world. DC describes his symptoms as apparent PTSD.',
    refs: [['DC · Superman: Lost #6', 'https://www.dc.com/comics/superman-lost/superman-lost-6']],
  },
  {
    id: 8,
    topic: 'ptsd',
    basis: 'named',
    signal: 'Rogue’s suggestion, disputed by Logan',
    version: 'Uncanny X-Men #6 (2024 series)',
    note: 'Rogue suggests that Logan has PTSD after everything he’s survived. Logan questions her assessment.',
    refs: [
      [
        'SuperHeroHype · Uncanny X-Men #6',
        'https://www.superherohype.com/comics/588056-uncanny-x-men-6-confirms-one-thing-wolverines-healing-factor-cannot-fix',
      ],
      ['ComicsXF · Uncanny X-Men #6', 'https://comicsxf.com/2024/12/08/uncanny-xmen-6/'],
    ],
  },
  {
    id: 66,
    topic: 'schizophrenia',
    basis: 'named',
    aliases: ['Bob Reynolds'],
    signal: 'Dr. Worth’s assessment',
    version: 'The Sentry #5 (2006)',
    note: 'Dr. Worth identifies schizophrenia in Bob. Paul Jenkins, who co-created the Sentry, has also talked about writing Bob with the condition.',
    refs: [
      [
        'Issue notes · The Sentry #5',
        'https://nickperon.squarespace.com/avengers-limited-series-2000s/sentry-vol-2-5a',
      ],
      ['Psychiatric News · Paul Jenkins', 'https://psychiatryonline.org/doi/10.1176/appi.pn.2025.06.6.28'],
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
    note: 'After a fight with Spider-Man, Otto develops a lasting fear of spiders, even ordinary ones.',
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
    note: 'Ororo’s claustrophobia dates back to being trapped in the rubble of her childhood home. It resurfaces at Cassidy Keep.',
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
    note: 'After his resurrection, Rhodey feels trapped inside the armor. He switches to piloting a larger vehicle, the Manticore.',
    refs: [['Movie Rewind · War Machine’s comic history', 'https://www.movierewind.com/2020/war-machine']],
  },
]
