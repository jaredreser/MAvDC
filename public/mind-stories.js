// The source for a scene and our interpretation stay separate. Each scene is tied to a version.
export const stories = [
  {
    section: 'profiles',
    slug: 'judgment',
    name: 'Judgment',
    question: 'Which Reed Richards would you trust to save the world?',
    cases: [
      {
        id: 257,
        version: 'Earth-616',
        evidence: 'In the comic',
        scene:
          'The Council of Reeds offers a chance to solve problems across the multiverse. Reed sees what the others gave up and goes home to his family.',
        reference: 'Fantastic Four #570–572',
        href: 'https://earthsmightiestblog.com/fantastic-four-570-572-solve-everything/',
      },
      {
        id: 351,
        version: 'Earth-1610',
        evidence: 'In the comic',
        scene:
          'On Earth-6160, this Reed intercepts the spider before it can bite Peter Parker. Peter never gets a say in the future the Maker designs for him.',
        reference: 'Ultimate Invasion #1',
        href: 'https://www.thepopverse.com/how-ultimate-invasion-1-sets-up-the-return-of-marvels-ultimate-universe',
      },
    ],
    take: 'One decides what he is willing to give up. The other decides what someone else will give up. A test of engineering skill could miss the biggest difference between them.',
  },
  {
    section: 'profiles',
    slug: 'reasoning',
    name: 'Reasoning',
    question: 'What if nobody has seen the puzzle before?',
    cases: [
      {
        id: 353,
        version: 'Earth-616',
        evidence: 'In the comic',
        scene:
          'Lunella solves Bruce Banner’s B.O.X. in seconds. We get to see what she does with an unfamiliar test.',
        reference: 'Moon Girl and Devil Dinosaur #12',
        href: 'https://bleedingcool.com/comics/whos-smarter-moon-girl-or-valeria-richards-fantastic-four-10/',
      },
      {
        id: 193,
        version: 'The Darkseid War',
        evidence: 'In the comic',
        scene:
          'When Batman takes Metron’s seat, he gains access to the Mobius Chair’s immense knowledge. How much of that advantage travels with the chair?',
        reference: 'Justice League #42',
        href: 'https://www.dc.com/blog/2015/07/17/this-just-happened-an-empty-mobius-chair-not-for-long',
      },
    ],
    take: 'For a puzzle with no outside help, we’d pick Lunella. For a lost fact about a distant civilization, we’d ask Metron first. Change the question and the favorite changes.',
  },
  {
    section: 'profiles',
    slug: 'invention',
    name: 'Invention',
    question: 'One hour to build it. One week to break it.',
    cases: [
      {
        id: 26,
        version: 'First armor',
        evidence: 'In the comic',
        scene:
          'In captivity, Tony Stark and Ho Yinsen use their captors’ workshop to make armor that keeps Tony alive and gives him a way out.',
        reference: 'Tales of Suspense #39',
        href: 'https://www.icavalieridellozodiaco.net/marvelguide/TSU39.html',
      },
      {
        id: 11,
        version: 'Tower of Babel',
        evidence: 'In the comic',
        scene:
          'Bruce designs a way to neutralize each teammate. Ra’s al Ghul gets the plans and uses them against the very people Batman meant to protect.',
        reference: 'JLA #43–46 · Tower of Babel',
        href: 'https://www.dc.com/graphic-novels/jla-1997/jla-vol-7-tower-of-babel',
      },
    ],
    take: 'Put Tony and Yinsen in the workshop. Ask Bruce to find the failure points. Then ask someone else to check who can get hold of Bruce’s plans. Good preparation can create a fresh vulnerability.',
  },
  {
    section: 'profiles',
    slug: 'strategy',
    name: 'Strategy',
    question: 'Who pays for a brilliant plan?',
    cases: [
      {
        id: 16,
        version: 'Doomwar',
        evidence: 'In the comic',
        scene:
          'T’Challa renders processed Wakandan vibranium inert to stop Doom from exploiting it. That decision also costs his own country a vital resource.',
        reference: 'Doomwar #6',
        href: 'https://worldofblackheroes.com/2010/10/02/doomwar-6-review/',
      },
      {
        id: 380,
        version: 'Watchmen',
        evidence: 'In the comic',
        scene:
          'Adrian Veidt engineers a catastrophe that kills millions in an attempt to avert nuclear war. He acts before anyone can challenge the plan.',
        reference: 'Watchmen #11–12 · Ending spoilers',
        href: 'https://www.dc.com/blog/2024/12/10/what-everyone-misses-about-the-ending-of-watchmen',
      },
    ],
    take: 'Separate three questions. Did the plan work immediately? Did it hold up over time? Who had the right to accept the cost? A strategist can do well on the first question and face serious doubts on the others.',
  },
  {
    section: 'personality',
    slug: 'empathy',
    name: 'Empathy',
    question: 'Does reading a mind make you a better listener?',
    cases: [
      {
        id: 1,
        version: 'All-Star Superman',
        evidence: 'In the comic',
        scene:
          'Clark notices a young person in crisis. He stops, explains why her doctor is late, and stays with her in the moment.',
        reference: 'All-Star Superman #10',
        href: 'https://www.dc.com/blog/2018/04/19/being-superman',
      },
      {
        id: 166,
        version: 'Deadly Genesis',
        evidence: 'In the comic',
        scene:
          'Charles removes Scott Summers’ memories of a failed rescue and his brother Gabriel. Years later, Scott learns what Charles chose to keep from him.',
        reference: 'X-Men · Deadly Genesis #4–6',
        href: 'https://comicbook.com/comics/list/5-ways-professor-x-is-actually-the-x-mens-greatest-villain/',
      },
    ],
    take: 'Recognizing distress, sharing someone’s feelings and respecting their agency are three different things. These two scenes let us ask when an attempt to protect someone takes away their choices.',
  },
  {
    section: 'personality',
    slug: 'pride',
    name: 'Pride',
    question: 'Can a genius admit a rival was right?',
    cases: [
      {
        id: 44,
        version: 'Battleworld',
        evidence: 'In the comic',
        scene:
          'After shaping a world with near-limitless power, Victor concedes that Reed Richards could have done a better job.',
        reference: 'Secret Wars #9 · 2015 series',
        href: 'https://www.comicbookrevolution.com/secret-wars-9-review/',
      },
      {
        id: 43,
        version: 'All-Star Superman',
        evidence: 'In the comic',
        scene:
          'Lex briefly sees the interconnected world through Superman’s senses. He blames his rival for keeping him from saving it.',
        reference: 'All-Star Superman #12',
        href: 'https://www.supermanhomepage.com/comics/2008-post-crisis-reviews/c-review-2008.php?topic=allstarsup12',
      },
    ],
    take: 'Doom gives a rival credit. Lex gains an extraordinary insight but struggles to take responsibility. Look for a later decision that shows whether either changed his mind for good.',
  },
  {
    section: 'personality',
    slug: 'psychopathy',
    name: 'Psychopathy & traits',
    question: 'What can a cruel experiment actually prove?',
    cases: [
      {
        id: 282,
        version: 'The Killing Joke',
        evidence: 'In the comic',
        scene:
          'The Joker tries to break Jim Gordon to prove a theory about human nature. Gordon insists Batman follow the law when he brings the Joker in.',
        reference: 'Batman · The Killing Joke',
        href: 'https://www.comicbookwire.com/what-happened-in-the-killing-joke/',
      },
      {
        id: 291,
        version: 'Gotham',
        evidence: 'Publisher description',
        scene:
          'Jonathan Crane uses his knowledge of fear and his toxin to make people feel helpless. His experiments put other people at risk to give him control.',
        reference: 'DC · Scarecrow profile',
        href: 'https://www.dc.com/characters/scarecrow',
      },
    ],
    take: 'Both use people as instruments. That tells us about callous behavior in these stories. What happens when either has a chance to make amends? Psychopathy is a research construct with no standalone DSM-5-TR diagnosis. It overlaps with antisocial personality disorder, but the terms mean different things.',
    source: ['Research on the distinction', 'https://pubmed.ncbi.nlm.nih.gov/26594067/'],
  },
  {
    section: 'brain',
    slug: 'movement',
    name: 'Movement',
    question: 'Can you spot a feint if you can copy any punch?',
    cases: [
      {
        id: 230,
        version: 'Batgirl · 2024',
        evidence: 'In the comic',
        scene:
          'Cass reads her mother’s movements for clues to her intentions. Lady Shiva knows this and deliberately changes what her body gives away.',
        reference: 'Batgirl #1 · 2024 series',
        href: 'https://www.dc.com/blog/2024/11/27/batgirl-and-the-trouble-with-mothers',
      },
      {
        id: 311,
        version: 'Unthinkable',
        evidence: 'In the comic',
        scene:
          'Tony Masters can reproduce moves he has seen. In this story, he struggles to remember people and events from his own life.',
        reference: 'Taskmaster · Unthinkable',
        href: 'https://www.publishersweekly.com/9780785152606',
      },
    ],
    take: 'Ask Cass which way an opponent is about to turn. Ask Tony to teach you the turn. His story also raises a real question about memory. Learning a skill and remembering the day you learned it depend on different systems.',
    source: ['How memory systems differ', 'https://pubmed.ncbi.nlm.nih.gov/19276784/'],
  },
  {
    section: 'brain',
    slug: 'memory',
    name: 'Memory',
    question: 'Who owns a memory someone else can change?',
    cases: [
      {
        id: 8,
        version: 'Weapon X',
        evidence: 'In the comic',
        scene:
          'With Xavier’s help, Logan explores memories of Weapon X and Silver Fox. Which details of that past can he trust?',
        reference: 'Wolverine #48–50 · 1988 series',
        href: 'https://wolverinefiles.com/016-memory-implants/',
      },
      {
        id: 280,
        version: 'The Winter Soldier',
        evidence: 'In the comic',
        scene:
          'Steve Rogers uses the Cosmic Cube to restore Bucky’s memories. Remembering his life also means confronting what he did under others’ control.',
        reference: 'Captain America #14 · 2005 series',
        href: 'https://bwspotlight.com/2023/05/02/yesterdays-comic-captain-america-14-2005-series/',
      },
    ],
    take: 'Weapon X and the Cosmic Cube are fictional mechanisms. The personal question survives without either of them. What happens to a friendship when only one person remembers it?',
  },
  {
    section: 'brain',
    slug: 'perception',
    name: 'Perception',
    question: 'What could you notice in a fraction of a second?',
    cases: [
      {
        id: 20,
        version: 'Hell’s Kitchen',
        evidence: 'Commentary',
        scene:
          'Matt Murdock can hear a heartbeat and use changes in sound to follow events he cannot see. The hard part is deciding what a signal means.',
        reference: 'Daredevil · Hearing heartbeats',
        href: 'https://www.theothermurdockpapers.com/2009/01/hearing-heartbeats/',
      },
      {
        id: 13,
        version: 'Wally West',
        evidence: 'In the comic',
        scene:
          'When a nuclear blast hits Chongjin, Wally evacuates the population at incredible speed. The rescue shows how much he can do in a tiny interval.',
        reference: 'JLA #89 · Trial by Fire',
        href: 'https://dcuguide.com/JLA_89',
      },
    ],
    take: 'Matt gets finer detail. Wally can act between moments. A racing heartbeat could mean fear, exercise or excitement. Neither speed nor a sharper signal can resolve that ambiguity on its own.',
  },
  {
    section: 'dsm',
    slug: 'autism',
    name: 'Autism',
    question: 'Who tells us a character is autistic?',
    chapter: 'Neurodevelopmental disorders',
    cases: [
      {
        id: 257,
        version: 'Season One',
        evidence: 'Self-description',
        scene:
          'In this retelling of the team’s origin, Reed tells Alyssa that he has identified himself as autistic. The story’s framing of autism as something to cure has drawn criticism.',
        reference: 'Fantastic Four · Season One (2012)',
        href: 'https://scholarworks.gvsu.edu/ought/vol1/iss2/5/',
      },
      {
        id: 37,
        version: 'Absolute Martian Manhunter',
        evidence: 'Writer confirmed',
        scene:
          'Deniz Camp says he wrote John Jones and his son Tyler as autistic. He left the word itself off the page in Absolute Martian Manhunter.',
        reference: 'Camp at San Diego Comic-Con 2026',
        href: 'https://www.comicsbeat.com/sdcc-26-autism-in-comic-books-panel-highlights-positive-representation-in-absolute-martian-manhunter/',
      },
    ],
    take: 'Reed describes himself in one origin story. John’s writer explains an intention outside the panels. Neither claim carries over to every continuity. Watch how each family communicates and makes room for different needs.',
    source: [
      'APA overview of autism',
      'https://www.psychiatry.org/patients-families/Autism/what-is-Autism-spectrum-disorder',
    ],
  },
  {
    section: 'dsm',
    slug: 'schizophrenia',
    name: 'Schizophrenia',
    question: 'Where does Bob’s story end and the Void begin?',
    chapter: 'Schizophrenia spectrum and other psychotic disorders',
    cases: [
      {
        id: 66,
        version: 'Bob Reynolds',
        evidence: 'Creator interview',
        scene:
          'Co-creator Paul Jenkins discusses schizophrenia in Bob Reynolds’ story. The Void, a supernatural counterpart, belongs to Sentry’s fictional world.',
        reference: 'Psychiatry Unboxed · Paul Jenkins',
        href: 'https://podcasts.apple.com/us/podcast/interview-34-thunderbolts-super-hero-with/id1627910252?i=1000708861905',
      },
    ],
    take: 'The Void is a comic-book invention. Most people with schizophrenia are nonviolent. What does Bob need from a friend who remembers him differently than he remembers himself?',
    source: ['NIMH overview of schizophrenia', 'https://www.nimh.nih.gov/health/publications/schizophrenia'],
  },
  {
    section: 'dsm',
    slug: 'dissociation',
    name: 'Dissociation',
    question: 'What does Marc blame on his diagnosis?',
    chapter: 'Dissociative disorders',
    cases: [
      {
        id: 279,
        version: 'Marc, Steven and Jake',
        evidence: 'On the page',
        scene:
          'Marc Spector, Steven Grant and Jake Lockley discuss dissociative identity disorder. Steven challenges Marc to consider how much trouble came from Marc’s own decisions.',
        reference: 'Moon Knight #14 · 2021 series',
        href: 'https://www.thepopverse.com/a-history-of-moon-knights-dissociative-identity-disorder-in-marvel-comics',
      },
    ],
    take: 'This scene gives Steven and Jake their own perspectives on responsibility. It belongs in a different section from schizophrenia. An ordinary secret identity would tell us very little here.',
    source: [
      'APA overview of dissociative disorders',
      'https://www.psychiatry.org/patients-families/dissociative-disorders/what-are-dissociative-disorders',
    ],
  },
  {
    section: 'dsm',
    slug: 'anxiety',
    name: 'Anxiety',
    question: 'How much courage does it take to go back?',
    chapter: 'Anxiety disorders',
    cases: [
      {
        id: 228,
        version: 'Green Lanterns',
        evidence: 'Publisher description',
        scene:
          'DC describes Jessica’s anxiety after a traumatic loss. In Green Lanterns #15, she and Simon return to the place where her friends were murdered.',
        reference: 'Green Lanterns #15 · Ghosts of the Past',
        href: 'https://www.comicsbeat.com/exclusive-preview-in-green-lanterns-15-jessica-cruz-reveals-her-deepest-fears/',
      },
    ],
    take: 'Jessica has a reason to fear this place and a reason to go back. A single willpower score would hide what she does while afraid, and the difference it makes to have Simon beside her.',
    source: ['DC’s Jessica Cruz profile', 'https://www.dc.com/characters/jessica-cruz'],
  },
  {
    section: 'dsm',
    slug: 'addiction',
    name: 'Addiction',
    question: 'What happens after the famous cover?',
    chapter: 'Substance-related and addictive disorders',
    cases: [
      {
        id: 338,
        version: 'Roy Harper',
        evidence: 'Publisher description',
        scene:
          'Readers learn about Roy Harper’s heroin use in Green Lantern #85–86. DC’s account follows Roy through recovery and back into action as Arsenal.',
        reference: 'DC · Roy Harper’s history',
        href: 'https://www.dc.com/characters/arsenal',
      },
    ],
    take: 'Follow Roy beyond the moment his mentor finds out. The rest of his life gives readers a chance to see support, recovery and a changing sense of purpose.',
  },
]
