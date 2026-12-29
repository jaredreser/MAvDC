import { action, icon, modalTop, sticker } from './ui.js'
import { comicBook, script2015 } from './comic.js'
import { pages } from './comic-pages.js'
export { script2015 }

function guideTop(story = false) {
  const index = story ? `<label class="jump-page"><span class="sr-only">Go to a comic page</span>
    <select name="comic-page"><option value="">Jump to</option><option value="cover">Cover</option>
      ${pages.map(({title},i)=>`<option value="page-${i+1}">${i+1} · ${title}</option>`).join('')}
      <option value="transcript">Transcript</option></select>${icon('down')}</label>` : ''
  return `${story ? modalTop('Origin comic', 'book', index) : modalTop('How it works', 'help')}
    <div class="guide-index" role="group" aria-label="Guide pages">
      <button type="button" data-action="instructions" aria-pressed="${!story}">Field guide</button>
      <button type="button" data-action="origin" aria-pressed="${story}">2015 origin comic</button>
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
        <span><b>Meanwhile, in Andrew’s backyard…</b>Jared Reser and Andrew Blackman build a time machine. <strong>Read the comic · Issue #1</strong></span>
      </button>
      <div class="guide-notes">
        <details><summary>Minds of the Multiverse</summary>
          <p>Choose <b>Psychology</b> for 25 profiles. Pick a character, then choose a second to read them side by side. In a story, open <b>Our reading</b> for the editors’ interpretation.</p>
          <p><b>Intelligence ranks</b> has twelve top 25 lists. Each place compares one skill across the roster. Marvel and DC filters keep those places intact. The specialty lists are independent of the publisher charts and fight predictions.</p>
          <p>Our DSM stories trace what a particular comic, publisher or writer says. We do not diagnose characters or rate mental health conditions.</p></details>
        <details><summary>Random fights and themes</summary>
          <p>Tap the Versus Lab logo to draw a new fight and switch between Blueprint, White analytics and Comic city. Tap Matchups to draw a new fight in the same style. The red die draws two more characters, or two teams in a team battle.</p></details>
        <details><summary>Power rankings</summary>
          <p>Choose Marvel ranks or DC ranks. Tap <b>All 7 ranks</b> to compare every ability, then select a column to sort. Each ability has 200 distinct places. Tap a rank on a character’s profile to jump to that place and open the chart notes to see how we chose the leader.</p>
          <p>Looking for inventors and strategists? In <b>Characters</b>, choose <b>Great minds</b> from the edition menu. Open a profile and try its suggested matchup.</p>
          <p>Tap <b>Combine two</b> and pick one ability in each row. The lowest sum of the two ranks wins. Try Intelligence and Agility. <b>Popularity</b> shows our picks based on reader polls and audience reach. <b>A–Z</b> lists characters by name.</p>
          <p>Grades out of 10 add up to a maximum of 70. You can also compare predicted wins with no prep, a week or a year, or choose Editorial order for our overall assessment.</p></details>
        <details><summary>After you vote</summary>
          <p>Tap a portrait on the verdict to read the character’s biography and powers. Close the file to return to the same result. Use <b>Change</b> to swap one side of the matchup.</p></details>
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
      <div class="issue-cover" id="cover" tabindex="-1">
        <button class="cover-button" data-action="read-comic" aria-label="Read the comic from page 1">
          <img src="/art/comic/cover.avif" width="770" height="1155" alt="Versus Lab issue one. Jared and Andrew leap out of the time machine with a dinosaur just behind them.">
        </button>
        <div class="pilot-intro">
          <strong>Versus Lab · Issue #1 · 2015</strong>
          <h3>The Blackman-Reser Bridge</h3>
          <p>We’re Jared Reser and Andrew Blackman. We collected all the data for Versus Lab by watching real fights across the multiverse. How did we get ringside? It started in 2015 with a time machine in Andrew’s backyard. Here’s the story.</p>
          <div class="cover-tools">
            <button type="button" data-action="read-comic" class="small-button">Read the comic</button>
            <button type="button" data-action="read-script" class="text-tool">Read as text</button>
            <a class="text-tool" href="https://raw.githubusercontent.com/jaredreser/MAvDC/main/editions/Versus-Lab-Issue-1.pdf" target="_blank" rel="noopener noreferrer">Print edition (PDF)</a>
          </div>
          <p>We wanted to call the project <i>Multiversus</i>. Warner Bros. later <a href="https://www.ipo.gov.uk/t-challenge-decision-results/o027125.pdf#page=2" target="_blank" rel="noopener noreferrer">registered the name in the UK</a> in 2022. You know us today as <b>Versus Lab</b>.</p>
        </div>
      </div>
      ${comicBook()}
      <details class="transcript" id="transcript">
        <summary>Full comic transcript</summary>
        <div class="speakers"><span><b>J</b> Jared Reser</span><span><b>D</b> Andrew Blackman</span></div>
        <ol class="dialogue" aria-label="2015 script">${lines.map((line, i) => `<li class="voice-${line[0]}"><b>${line.slice(0, 2)}</b> ${i === lines.length - 1 ? `<i>${line.slice(3)}</i>` : line.slice(3)}</li>`).join('')}</ol>
      </details>
      <div class="pilot-actions">
        <button type="button" data-action="instructions" class="text-tool">Back to the field guide</button>
        <button type="button" data-action="share-story" class="small-button">${icon('share')} Share comic</button>
      </div>
    </article>`
}
