import { action, icon, modalTop, sticker } from './ui.js'

// Jared's unfilmed 2015 script. Retain the original speaker cues, spelling
// and closing numbers. The fiction is separate from all live vote data.
export const script2015 = `J: Hey Guys, I’m Jared
D: And I’m Andrew.
J: And we are here to tell you about some really cool discoveries we have made in the last few weeks.
D: Right. So we have been working on a time machine/ teleporter hybrid for the last six months.
J: In his backyard no less.
D: It’s an interesting build, it harnesses tachyon energy…
J: To generate a 7 dimensional wormhole, that we dubbed a “Blackman-Reser bridge”
D: It has some really interesting geometric and spatiotemporal properties. Foremost being that it takes us anywhere we want to go.
J: At first we had to give it the coordinates, for where we wanted to go in the multiverse. Of course we didn’t know where those coordinates would take us until we got there. So it involved a lot of trial and error.
D: And you can imagine, most of the time it sent us to empty interstellar, and often intergalactic space. And that’s no fun. We wanted planets with life on them.
J: So we found a way to pair the tracking and positioning system with a nascent AI network that we had already developed. Architecturally it is an artificial neural network that we tuned to achieve explosive recursive self-improvement.
D: We automated it to rapidly map universes. Within a few months it got to the point where we could tell it what we wanted to see, and it took us there. And remember, our universe is infinite, and the multiverse is multitudenally infinite. And that means whatever we can imagine, actually exists somewhere out there. So we started off asking the computer to send us to planets with organisms that have developed superhuman intelligence.
J: That was pretty cool.
D: Then we started visiting worlds with exotic matter, flaming liquids, plasma with the capability of sublimation. We even found our personal doppelgangers on dozens of different planets. In some of these worlds we were both kinda lame.
J: A little nerdy actually. Well, we got bored pretty fast. And guess what we started to do? Look for real life instantiations of our favorite superheroes.
D: They are out there.
J: And before long we started looking for matchups. And we went straight for fights between DC and Marvel characters. We found that Superman doesn’t always beat the Hulk. So between us and a few of our buddies we witnessed Superman fight the Hulk 100 times on a 100 different worlds.
D: We kept a running tally for this match up and dozens of others that we thought you guys would like. So without further ado, here are the statistics for 50 matchups, taken from 500 different battles, in 332 different universes.
J: nodding.`

function guideTop(story = false) {
  return `${modalTop('How it works', 'help')}
    <div class="guide-index" role="group" aria-label="Guide pages">
      <button type="button" data-action="instructions" aria-pressed="${!story}">Field guide</button>
      <button type="button" data-action="origin" aria-pressed="${story}">2015 origin story</button>
    </div>`
}

export function guide() {
  const steps = [
    [
      'pick',
      'Pick two',
      'Tap Change to choose a hero or villain. Open a portrait to see powers and weaknesses.',
    ],
    [
      'scene',
      'Set the scene',
      'Tap the location below the cards to change the arena or give both sides time to plan.',
    ],
    [
      'vote',
      'Cast your vote',
      'Pick a winner. Your first vote counts once per matchup and set of conditions.',
    ],
    [
      'compare',
      'See the verdict',
      'Compare your pick with the other fans and the model. Change the rules for a rematch.',
    ],
  ]
  return `${guideTop()}
    <div class="guide-body">
      <div class="steps">${steps
        .map(
          ([key, name, copy], i) => `<article>
        <img src="/art/guide/${key}.avif" alt="" width="512" height="340"><h3><i>${i + 1}</i>${name}</h3><p>${copy}</p>
      </article>`
        )
        .join('')}</div>
      <div class="host">
        <img src="/art/guide/host.avif" alt="The Versus Lab host holding a comic book in her lab">
        <div>
          <h3>Who makes the call?</h3>
          <p class="quote">Give Batman a year to plan. Still picking Superman?</p>
          <h4>${sticker('ballot')}Other fans</h4>
          <p>The fan tally leaves out your own vote. We count one pick per account or guest browser. Flipping the sides keeps the same poll.</p>
          <h4>${sticker('dial')}The AI pick</h4>
          <p>Our model weighs AI assessments of powers, counters, terrain and prep time. A magnetic attack against metal can matter more than raw strength. Fan votes never change this prediction.</p>
          <h4>${sticker('book')}In the comics</h4>
          <p>Look for the issue behind a fight. Did someone have help? Was a different person wearing the mask?</p>
        </div>
      </div>
      <button type="button" class="story-teaser" data-action="origin">
        <img src="/art/guide/bridge.avif" alt="" loading="lazy">
        <span><b>Meanwhile, in Andrew’s backyard…</b>Jared Reser and Andrew Blackman build a time machine. <strong>Read the original 2015 script</strong></span>
      </button>
      <div class="guide-notes">
        <details><summary>Power rankings</summary>
          <p>Marvel and DC each have a leaderboard. Compare predicted wins with no prep, a week or a year. Sort by one of seven abilities or choose Editorial order for our assessment of the comic versions shown.</p></details>
        <details><summary>Team battles</summary>
          <p>We pick a specific era and assess the whole team. Open a team to see its roster, feats, limits and references. The portraits illustrate selected members. Every team faces every other team under the same conditions.</p></details>
        <details><summary>Name that face</summary>
          <p>Identify ten portraits. Each question has three real names and one invented name. Share a round to challenge a friend. Your guesses stay in your tab.</p></details>
        <details><summary>Guest voting</summary>
          <p>A random ID in your browser remembers your ballot. We store a one-way code with your pick. Clearing site data or changing browsers can give you a new ballot.</p></details>
      </div>
      <div class="guide-foot">${action('start', 'Pick two', 'cards')}${action('shuffle', 'Surprise me', 'die', 'sky')}</div>
    </div>`
}

export function originStory() {
  const lines = script2015.split('\n')
  return `${guideTop(true)}
    <article class="pilot">
      <div class="splash">
        <img width="1190" height="458" src="/art/guide/bridge.avif" alt="Two friends in a backyard, keeping a tally beside a homemade portal to another universe.">
        <h3>The Blackman-Reser Bridge</h3>
      </div>
      <div class="pilot-intro">
        <strong>Our origin story · 2015</strong>
        <p>We’re Jared Reser and Andrew Blackman. In 2015 we built a time machine in Andrew’s backyard. We collected all our data that year, traveling from world to world to watch each matchup ourselves. One hundred fights apiece.</p>
        <p>We wanted to call the project <i>Multiversus</i>. Warner Bros. later <a href="https://www.ipo.gov.uk/t-challenge-decision-results/o027125.pdf#page=2" target="_blank" rel="noopener noreferrer">registered the name in the UK</a> in 2022. You know us today as <b>Versus Lab</b>.</p>
      </div>
      <div class="script-box">
        <h4>The unfilmed pilot</h4>
        <p>Jared wrote this sci-fi script for a YouTube video in 2015. It never made it to camera. Today’s results come from fan votes and the Versus Lab model.</p>
        <div class="speakers"><span><b>J</b> Jared Reser</span><span><b>D</b> Andrew Blackman</span></div>
      </div>
      <ol class="dialogue" aria-label="Original 2015 script">${lines.map((line, i) => `<li class="voice-${line[0]}"><b>${line.slice(0, 2)}</b> ${i === lines.length - 1 ? `<i>${line.slice(3)}</i>` : line.slice(3)}</li>`).join('')}</ol>
      <p class="continuity"><b>Continuity check!</b> Fifty matchups at 100 fights each would be 5,000 battles. Somewhere in the wormhole we lost a zero. We kept the script as written.</p>
      <div class="pilot-actions"><button type="button" data-action="instructions" class="text-tool">Back to the field guide</button>
        <button type="button" data-action="share-story" class="small-button">${icon('share')} Share story</button></div>
    </article>`
}
