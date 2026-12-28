import { lookup } from './characters.js'
import { head, icon, modalTop, sticker, title } from './ui.js'
import { deal, nextDeal, parseDeal, roundSize } from './quiz-deck.js'
import { faceDescriptions } from './quiz-descriptions.js'

const storageKey = 'versus-lab/face-quiz/v1'
const letters = 'ABCD'

export function freshRound(code = nextDeal()) {
  return { code, cards: deal(code), at: 0, picks: [] }
}

// Only the current question and the chosen indices come from this tab. Always
// reconstruct names, pictures, answers and scores from the published catalog.
export function restoreRound(requested, stored) {
  const code = parseDeal(requested) ? requested : null
  if (parseDeal(stored?.code) && (!code || code === stored.code)) {
    const { at, picks } = stored
    if (
      Number.isInteger(at) &&
      at >= 0 &&
      at <= roundSize &&
      Array.isArray(picks) &&
      picks.length <= roundSize &&
      (picks.length === at || picks.length === at + 1) &&
      picks.every((i) => Number.isInteger(i) && i >= 0 && i < letters.length)
    ) {
      return { code: stored.code, cards: deal(stored.code), at, picks: [...picks] }
    }
  }
  return freshRound(code || nextDeal())
}

export function readRound(requested) {
  let saved
  try {
    saved = JSON.parse(window.sessionStorage.getItem(storageKey))
  } catch {
    /* Storage is optional for visitors. */
  }
  return restoreRound(requested, saved)
}
export function rememberRound({ code, at, picks }) {
  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify({ code, at, picks }))
  } catch {
    /* Play can still continue in memory. */
  }
}
export const score = ({ cards, picks }) => picks.reduce((n, pick, i) => n + Number(pick === cards[i].key), 0)

export function guess(round, index) {
  if (round.at >= round.cards.length || round.picks.length !== round.at) return false
  if (!Number.isInteger(index) || index < 0 || index >= letters.length) return false
  round.picks.push(index)
  return true
}
export function advance(round) {
  if (round.at >= round.cards.length || round.picks.length !== round.at + 1) return false
  round.at++
  return true
}
export const followingRound = (round) => freshRound(nextDeal(round.code))
export const quizURL = (code) => '/?view=quiz' + (parseDeal(code) ? '&round=' + code : '')
export const faceURL = (c) => '/faces/' + c.id + '.avif?v=6'

const shareRound = `<button type="button" data-action="share" class="quiz-share">${icon('share')}Share round</button>`
export function quizPromo() {
  return `<aside class="quiz-promo">
    <a href="${quizURL()}" data-page="quiz">
      <span class="quiz-fan" aria-hidden="true">${[8, 28, 4].map((id) => head(lookup.get(id))).join('')}</span>
      <span class="quiz-invite"><strong>Name that face</strong><span>Ten portraits. Four names each. Can you get all ten?</span></span>
      <span class="big-button">Play face quiz</span>
    </a>
  </aside>`
}

function counter(round) {
  const { at, picks, cards } = round
  const trail = cards
    .map(({ key }, i) => {
      if (i >= picks.length) return `<i class="${i === at ? 'up' : ''}"></i>`
      const right = picks[i] === key
      return `<i class="${right ? 'hit' : 'miss'}">${icon(right ? 'tick' : 'close')}</i>`
    })
    .join('')
  return `<div class="quiz-counter">
    <span>Face ${at + 1} of ${cards.length}</span>
    <div class="quiz-track" aria-hidden="true">${trail}</div>
    <span>${sticker('trophy')}Score ${score(round)}/${cards.length}</span>
  </div>`
}

function option(card, index, pick) {
  const done = pick !== undefined
  const correct = done && card.key === index
  const wrong = done && pick === index && !correct
  const mark = correct ? 'hit' : wrong ? 'miss' : ''
  const state = correct ? 'Correct name' : wrong ? 'Incorrect' : ''
  return `<button class="quiz-answer ${mark}" data-action="quiz-guess" data-choice="${index}" aria-keyshortcuts="${letters[index]}" ${done ? 'disabled' : ''}>
      <span class="quiz-letter">${letters[index]}</span>
      <span>${card.choices[index]}</span>
      ${mark ? `<span class="quiz-mark">${icon(correct ? 'tick' : 'close')}<span class="sr-only">${pick === index ? 'Your pick. ' : ''}${state}</span></span>` : ''}
    </button>`
}

function answerStrip({ at, cards, picks }) {
  const { c, choices, key, invented } = cards[at]
  const picked = picks[at]
  if (picked === undefined)
    return `<div class="quiz-note">
    <p>Pick the name that matches the portrait. One name is made up.</p>${shareRound}
  </div>`
  const correct = picked === key
  return `<div class="quiz-note answered">
    <div id="quiz-feedback">
      <p>${correct ? 'Correct!' : 'Missed! It’s'} <button type="button" data-action="profile" data-id="${c.id}" class="quiz-name" aria-label="Open profile for ${choices[key]}">${choices[key]} ${icon('info')}</button></p>
      <span>We made up <strong>${invented}</strong>.</span>
    </div>
    <button class="big-button" data-action="quiz-next" aria-describedby="quiz-feedback">${at + 1 === cards.length ? 'See score' : 'Next face'}</button>
  </div>`
}

function scoreCard(round) {
  const { cards, picks } = round
  const points = score(round)
  const verdict =
    points === cards.length
      ? 'Perfect round!'
      : points >= 8
        ? 'Sharp eye!'
        : points >= 5
          ? 'Good eye!'
          : 'Round complete!'
  return `<section class="quiz-stage quiz-finish">
    ${title(verdict, points + '/' + cards.length)}
    <div class="quiz-actions"><button class="big-button" data-action="quiz-new">Play again ${sticker('die')}</button>${shareRound}</div>
    <p class="quiz-prompt">Share the same ten faces with a friend. Your answers stay private.</p>
    <div class="quiz-review">
      <h2>Round recap</h2><p>Tap a portrait to open the character’s file.</p>
      <ol>${cards
        .map(({ c, choices, key }, i) => {
          const right = picks[i] === key
          return `<li><button data-action="profile" data-id="${c.id}" class="${right ? 'hit' : 'miss'}">
          <img class="head" width="416" height="416" src="${faceURL(c)}" alt="">
          <span><strong>${choices[key]}</strong><small>${right ? 'You got it!' : 'You picked ' + choices[picks[i]]}</small></span>
          <span class="quiz-mark">${icon(right ? 'tick' : 'close')}<span class="sr-only">${right ? 'Correct' : 'Missed'}</span></span>
        </button></li>`
        })
        .join('')}</ol>
      <button data-action="quiz-replay" class="quiz-share">${icon('change')}Replay these faces</button>
    </div>
  </section>`
}

export function quizMarkup(round) {
  const { at, cards, picks } = round
  if (at === cards.length) return scoreCard(round)
  const card = cards[at]
  const { c } = card
  return `<section class="quiz-stage">
    ${title('Name that', 'face!')}
    <div class="quiz-board">
      ${counter(round)}
      <figure class="quiz-print">
        <img class="quiz-face" width="416" height="416" src="${faceURL(c)}" alt="${faceDescriptions[c.id]}" fetchpriority="high">
        <button class="quiz-retry" data-action="quiz-retry" hidden>Portrait didn’t load. Tap to retry.</button>
      </figure>
      <div class="quiz-choices" role="group" aria-label="Choose the name for face ${at + 1}">
        ${card.choices.map((_, i) => option(card, i, picks[at])).join('')}
      </div>
      ${answerStrip(round)}
    </div>
  </section>`
}

export function quizGuide() {
  return `${modalTop('Name that face!', 'help')}
    <div class="quiz-help">
      <h3>Pick one of four names</h3>
      <p>Each round has five Marvel faces and five DC faces. Pick the name that goes with the portrait. We slipped one invented name into every question.</p>
      <h3>One guess per face</h3>
      <p>A correct pick earns one point. The check shows the answer. Tap the revealed name to read the character’s file, then choose Next face.</p>
      <p>Using a keyboard? Tab to any choice and press A, B, C or D. Press Enter to continue.</p>
      <h3>Challenge a friend</h3>
      <p>Share round sends the same ten faces and choices in the same order. Your picks and score stay in this tab. The quiz has no effect on matchup votes.</p><button type="button" class="text-tool" data-action="instructions">Versus Lab field guide and origin story</button>
    </div>`
}
