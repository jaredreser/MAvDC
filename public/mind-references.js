import { icon } from './ui.js'

export const esc = (s) =>
  s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
export const ref = ([label, href]) =>
  `<a class="mind-source" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icon('link')}${esc(label)}</a>`
// Reading links for the 25 profiles. Preserve the source's particular continuity.
export const readings = {
  1: [
    {
      topic: 'Empathy',
      version: 'All-Star Superman',
      evidence: 'In the comic',
      label: 'All-Star Superman #10',
      href: 'https://www.dc.com/blog/2018/04/19/being-superman',
    },
  ],
  8: [
    {
      topic: 'Memory',
      version: 'Weapon X',
      evidence: 'In the comic',
      label: 'Wolverine #48–50 · 1988 series',
      href: 'https://wolverinefiles.com/016-memory-implants/',
    },
  ],
  11: [
    {
      topic: 'Invention',
      version: 'Tower of Babel',
      evidence: 'In the comic',
      label: 'JLA #43–46 · Tower of Babel',
      href: 'https://www.dc.com/graphic-novels/jla-1997/jla-vol-7-tower-of-babel',
    },
  ],
  13: [
    {
      topic: 'Perception',
      version: 'Wally West',
      evidence: 'In the comic',
      label: 'JLA #89 · Trial by Fire',
      href: 'https://dcuguide.com/JLA_89',
    },
  ],
  16: [
    {
      topic: 'Strategy',
      version: 'Doomwar',
      evidence: 'In the comic',
      label: 'Doomwar #6',
      href: 'https://worldofblackheroes.com/2010/10/02/doomwar-6-review/',
    },
  ],
  20: [
    {
      topic: 'Perception',
      version: 'Hell’s Kitchen',
      evidence: 'Commentary',
      label: 'Daredevil · Hearing heartbeats',
      href: 'https://www.theothermurdockpapers.com/2009/01/hearing-heartbeats/',
    },
  ],
  26: [
    {
      topic: 'Invention',
      version: 'First armor',
      evidence: 'In the comic',
      label: 'Tales of Suspense #39',
      href: 'https://www.icavalieridellozodiaco.net/marvelguide/TSU39.html',
    },
  ],
  37: [
    {
      topic: 'Autism',
      version: 'Absolute Martian Manhunter',
      evidence: 'Writer confirmed',
      label: 'Camp at San Diego Comic-Con 2026',
      href: 'https://www.comicsbeat.com/sdcc-26-autism-in-comic-books-panel-highlights-positive-representation-in-absolute-martian-manhunter/',
    },
  ],
  43: [
    {
      topic: 'Pride',
      version: 'All-Star Superman',
      evidence: 'In the comic',
      label: 'All-Star Superman #12',
      href: 'https://www.supermanhomepage.com/comics/2008-post-crisis-reviews/c-review-2008.php?topic=allstarsup12',
    },
  ],
  44: [
    {
      topic: 'Pride',
      version: 'Battleworld',
      evidence: 'In the comic',
      label: 'Secret Wars #9 · 2015 series',
      href: 'https://www.comicbookrevolution.com/secret-wars-9-review/',
    },
  ],
  66: [
    {
      topic: 'Schizophrenia',
      version: 'Bob Reynolds',
      evidence: 'Creator interview',
      label: 'Psychiatry Unboxed · Paul Jenkins',
      href: 'https://podcasts.apple.com/us/podcast/interview-34-thunderbolts-super-hero-with/id1627910252?i=1000708861905',
    },
  ],
  166: [
    {
      topic: 'Empathy',
      version: 'Deadly Genesis',
      evidence: 'In the comic',
      label: 'X-Men · Deadly Genesis #4–6',
      href: 'https://comicbook.com/comics/list/5-ways-professor-x-is-actually-the-x-mens-greatest-villain/',
    },
  ],
  193: [
    {
      topic: 'Reasoning',
      version: 'The Darkseid War',
      evidence: 'In the comic',
      label: 'Justice League #42',
      href: 'https://www.dc.com/blog/2015/07/17/this-just-happened-an-empty-mobius-chair-not-for-long',
    },
  ],
  228: [
    {
      topic: 'Anxiety',
      version: 'Green Lanterns',
      evidence: 'In the comic',
      label: 'Green Lanterns #15 · A Day in the Life',
      href: 'https://www.blogofoa.com/2017/01/green-lanterns-15-review.html',
    },
  ],
  230: [
    {
      topic: 'Movement',
      version: 'Batgirl · 2024',
      evidence: 'In the comic',
      label: 'Batgirl #1 · 2024 series',
      href: 'https://www.dc.com/blog/2024/11/27/batgirl-and-the-trouble-with-mothers',
    },
  ],
  257: [
    {
      topic: 'Judgment',
      version: 'Earth-616',
      evidence: 'In the comic',
      label: 'Fantastic Four #570–572',
      href: 'https://earthsmightiestblog.com/fantastic-four-570-572-solve-everything/',
    },
    {
      topic: 'Autism',
      version: 'Season One',
      evidence: 'Self-description',
      label: 'Fantastic Four · Season One (2012)',
      href: 'https://scholarworks.gvsu.edu/ought/vol1/iss2/5/',
    },
  ],
  279: [
    {
      topic: 'Dissociation',
      version: 'Marc, Steven and Jake',
      evidence: 'On the page',
      label: 'Moon Knight #14 · 2021 series',
      href: 'https://www.thepopverse.com/a-history-of-moon-knights-dissociative-identity-disorder-in-marvel-comics',
    },
  ],
  280: [
    {
      topic: 'Memory',
      version: 'The Winter Soldier',
      evidence: 'In the comic',
      label: 'Captain America #14 · 2005 series',
      href: 'https://bwspotlight.com/2023/05/02/yesterdays-comic-captain-america-14-2005-series/',
    },
  ],
  282: [
    {
      topic: 'Psychopathy',
      version: 'The Killing Joke',
      evidence: 'In the comic',
      label: 'Batman · The Killing Joke',
      href: 'https://www.comicbookwire.com/what-happened-in-the-killing-joke/',
    },
  ],
  291: [
    {
      topic: 'Psychopathy',
      version: 'Gotham',
      evidence: 'Publisher description',
      label: 'DC · Scarecrow profile',
      href: 'https://www.dc.com/characters/scarecrow',
    },
  ],
  311: [
    {
      topic: 'Movement',
      version: 'Unthinkable',
      evidence: 'In the comic',
      label: 'Taskmaster · Unthinkable',
      href: 'https://www.publishersweekly.com/9780785152606',
    },
  ],
  338: [
    {
      topic: 'Addiction',
      version: 'Speedy',
      evidence: 'In the comic',
      label: 'Green Lantern #85–86 · Roy’s story',
      href: 'https://www.comics.org/issue/24544/',
    },
  ],
  351: [
    {
      topic: 'Judgment',
      version: 'Earth-1610',
      evidence: 'In the comic',
      label: 'Ultimate Invasion #1',
      href: 'https://www.thepopverse.com/how-ultimate-invasion-1-sets-up-the-return-of-marvels-ultimate-universe',
    },
  ],
  353: [
    {
      topic: 'Reasoning',
      version: 'Earth-616',
      evidence: 'In the comic',
      label: 'Moon Girl and Devil Dinosaur #12',
      href: 'https://bleedingcool.com/comics/whos-smarter-moon-girl-or-valeria-richards-fantastic-four-10/',
    },
  ],
  380: [
    {
      topic: 'Strategy',
      version: 'Watchmen',
      evidence: 'In the comic',
      label: 'Watchmen #11–12 · Ending spoilers',
      href: 'https://www.dc.com/blog/2024/12/10/what-everyone-misses-about-the-ending-of-watchmen',
    },
  ],
}
