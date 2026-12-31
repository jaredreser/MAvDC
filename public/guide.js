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
      'Tap either portrait to read about the character. Want someone else? Tap Change.',
    ],
    [
      'scene',
      'Set the scene',
      'Where are they fighting? Tap the location to pick a spot and decide how much warning they get.',
    ],
    [
      'vote',
      'Cast your vote',
      'Vote for whoever you think would win. You can vote again if you change the location or prep time.',
    ],
    [
      'compare',
      'See the verdict',
      'See why we picked one fighter and how the other could win. Tap either portrait to read their profile.',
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
          <h3>What goes into a verdict?</h3>
          <p class="quote">Give Batman a year to plan. Would you still pick Superman?</p>
          <h4>${sticker('trophy')}Our pick</h4>
          <p>Our model starts with the power rankings, then factors in the location, prep time and how the fighters’ powers interact. Wolverine’s metal skeleton protects him in most fights, but it gives Magneto a way to control him. Votes never affect our pick.</p>
          <h4>${sticker('ballot')}Other fans</h4>
          <p>The percentages show how everyone else voted under the same rules. We leave your vote out so you can see how many other people agree with you. Each account or guest browser gets one vote per matchup and set of rules.</p>
          <h4>${sticker('book')}In the comics</h4>
          <p>When two characters have met in print, we’ll often point you to the issue. Check who’s wearing the mask. The Green Lantern who fought Silver Surfer was Kyle Rayner.</p>
        </div>
      </div>
      <button type="button" class="story-teaser" data-action="origin">
        <img src="/art/guide/bridge.avif" alt="" loading="lazy">
        <span><b>Meanwhile, in Andrew’s backyard…</b>Jared Reser and Andrew Blackman build a time machine. <strong>Read the comic · Issue #1</strong></span>
      </button>
      <div class="guide-notes">
        <details><summary>Battle History</summary>
          <p><a class="text-tool" data-duel href="/?view=history">Battle History</a> shows who won in the comics. Type two names together to find their fights. Try “Superman Hulk” and see how the endings changed over the years.</p>
          <p>Open <b>Sources</b> for the references. <b>Rematch</b> lets you vote on the versions in our roster. Some comics use a different costume, power set or person behind the mask.</p></details>
        <details><summary>Minds of the Multiverse</summary>
          <p><b>Psychology</b> opens on <b>DSM &amp; traits</b>. Look up a trait to see who shares it, or search for a name to see every list that character appears on. <b>Why &amp; sources</b> takes you to the comics and interviews behind each choice.</p>
          <p>In <b>Intelligence ranks</b>, pick one of twelve skills to see the top 25. The rankings include both publishers. Filtering for Marvel or DC keeps each character’s original place.</p>
          <p>In <b>Profiles</b>, try comparing Reed Richards with the Maker. They’re versions of the same person who made very different choices. Open one profile and select the other under <b>Compare with</b>.</p></details>
        <details><summary>Random fights and themes</summary>
          <p>Tap the red die for two new opponents. If you’re watching a team battle, you’ll get two new teams. <b>Matchups</b> takes you home to a random fight. The Versus Lab logo does the same thing and changes the artwork each time.</p></details>
        <details><summary>Power rankings</summary>
          <p>Choose Marvel or DC. Tap <b>All 7 ranks</b> to see how the 200 characters stack up in each ability. Pick a column to sort by it. If you’re already reading a profile, tap a rank to jump straight to that spot.</p>
          <p>For inventors and strategists, go to <b>Characters</b> and choose <b>Great minds</b> from the edition menu.</p>
          <p>Want somebody who’s both smart and agile? Choose <b>Combine two</b>, then Intelligence and Agility. We add the two ranks and put the lowest total first.</p>
          <p>The seven grades are out of 10, for a total of 70. <b>Match wins</b> counts how many fights we think each character would win. Try changing the prep time to see who moves up.</p></details>
        <details><summary>After you vote</summary>
          <p>Tap a portrait to read about a character’s powers. When you close the profile, your verdict will still be there. Tap <b>Change</b> to replace just one fighter.</p></details>
        <details><summary>Team battles</summary>
          <p>The portraits show a few familiar faces. We count everyone the team could send on a mission in that run of the comic. Open a team to see who’s on it and which issues we used.</p></details>
        <details><summary>Name that face</summary>
          <p>You get ten faces and four names for each. We made up one name in every set. Send a friend the same round and see who gets more right.</p></details>
        <details><summary>Guest voting</summary>
          <p>Your browser keeps a random ID so we can recognize your vote next time. We save a one-way code with your pick. If you clear your site data or switch browsers, we might not recognize you.</p></details>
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
          <p>We’re Jared Reser and Andrew Blackman. Back in 2015 we built a time machine in Andrew’s backyard and collected all the data for Versus Lab by watching real fights across the multiverse. This is how we did it.</p>
          <div class="cover-tools">
            <button type="button" data-action="read-comic" class="small-button">Read the comic</button>
            <button type="button" data-action="read-script" class="text-tool">Read as text</button>
            <a class="text-tool" href="https://raw.githubusercontent.com/jaredreser/MAvDC/main/editions/Versus-Lab-Issue-1.pdf" target="_blank" rel="noopener noreferrer">Print edition (PDF)</a>
          </div>
          <p>We were going to call it <i>Multiversus</i>. Warner Bros. <a href="https://www.ipo.gov.uk/t-challenge-decision-results/o027125.pdf#page=2" target="_blank" rel="noopener noreferrer">registered the name in the UK</a> in 2022, so we went with <b>Versus Lab</b>.</p>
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
