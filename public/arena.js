import { versusMark } from './appearance.js'
import { quizPromo } from './quiz.js'
import { publisherLinks } from './comparison.js'
import { axes, lookup } from './characters.js'
import { findContender, isTeam, teamAxes } from './teams.js'
import { counterparts, pairFor, twinPanel } from './counterparts.js'
import { arenas, prepTimes, rules } from './scenes.js'
import {
  attributeTotal,
  badge,
  battleURL,
  countWord,
  head,
  icon,
  inks,
  matchURL,
  modalTop,
  sizeName,
  sticker,
  title,
  variant,
} from './ui.js'

export const openingMatch = [lookup.get(1), lookup.get(40)] // Superman vs Hulk

// Each row contains one contender against everyone else, skipping itself.
// Draw uniformly, leaving out both orders of the current poll.
export function drawPair(pool, current, random = Math.random) {
  const width = pool.length - 1
  const x = pool.indexOf(current.a)
  const y = pool.indexOf(current.b)
  const lo = Math.min(x, y)
  const hi = Math.max(x, y)
  const exclude = lo >= 0 && lo !== hi
  const count = pool.length * width - (exclude ? 2 : 0)
  if (!count) throw new RangeError('No new matchup available')
  let slot = Math.floor(random() * count)
  if (exclude) {
    if (slot >= lo * width + hi - 1) slot++
    if (slot >= hi * width + lo) slot++
  }
  const row = Math.floor(slot / width)
  const col = slot % width
  return [pool[row], pool[col < row ? col : col + 1]]
}

function fighter(c, side) {
  return `<article class="fighter ${sizeName(c)} ${isTeam(c) ? 'squad-card' : ''}" ${inks(c)} aria-label="${c.name}">
    <div class="print-card">
      <button class="portrait" data-action="profile" data-id="${c.id}" aria-label="View ${c.name}’s profile">
        ${head(c, true)}${badge(c)}<span class="info">i</span>
      </button>
      <div class="caption">
        <button data-action="profile" data-id="${c.id}" class="fighter-name">
          <span>${c.name}</span><small>${variant(c)}</small>
        </button>
        <button type="button" class="change" data-action="change" data-side="${side}" aria-label="Change ${c.name}">${icon('change')}Change</button>
      </div>
    </div>
    <button class="vote big-button" data-action="vote" data-id="${c.id}" disabled aria-label="Vote for ${c.name}">
      ${icon('ballot')}<span>Vote ${c.name}</span>
    </button>
  </article>`
}

function controls(scene, revealed = false) {
  return `<div class="match-controls">
    <button type="button" class="tool-btn" data-action="shuffle">${sticker('die')}<span>Surprise me</span></button>
    <button type="button" data-action="scene" class="tool-btn settings" aria-label="Set the scene. ${arenas[scene.arena].label}. ${prepTimes[scene.prep].label}.">
      ${icon('sliders')}<span>${arenas[scene.arena].label} <b>·</b> ${prepTimes[scene.prep].label}</span>${icon('down')}
    </button>
    ${revealed ? '' : `<button type="button" data-action="share" class="tool-btn share" aria-label="Share matchup" title="Share matchup">${icon('share')}<span>Share</span></button>`}
  </div>`
}

export function matchup({ a, b, scene }) {
  return `<section class="arena">
    ${isTeam(a) ? title('Team', 'battle') : title('Who would', 'win?')}
    <p class="subheading">${isTeam(a) ? 'Vote for the whole team' : 'Pick a winner'} to see who we favor and how other fans voted. No sign-in needed.</p>
    <div class="versus-row">
      ${fighter(a, 'a')}${versusMark()}${fighter(b, 'b')}
    </div>
    <div class="api-state" role="status" aria-live="polite"></div>
    ${controls(scene)}
    <div class="afterword">${statTable(a, b)}</div>
  </section>`
}
const covers = [
  ['showdown', 1, 2],
  ['tempest', 3, 4],
  ['claws', 11, 8],
]
// Each group mixes fighting styles. Skip the current contest in either order.
const duels = [
  [11, 14], [28, 29], [13, 58],
  [53, 40], [30, 85], [35, 32],
  [2, 39], [20, 9], [60, 55],
  [49, 66], [27, 36], [16, 47],
  [12, 227], [50, 167], [15, 156],
  [44, 43], [31, 34], [99, 150],
]
const teamPairs = [
  [2001, 2002], // Justice League vs Avengers
  [2004, 2003], // X-Men vs Titans
  [2021, 2012], // Legion of Super-Heroes vs Annihilators
  [2022, 2031], // Fantastic Four vs Doom Patrol
]
const eligible = (pairs, match) => pairs.filter(
  (ids) => !match || !ids.includes(match.a.id) || !ids.includes(match.b.id)
)
const trio = (pairs, scene) => pairs.map(([x, y]) => twinPanel(findContender(x), findContender(y), scene)).join('')

export function teamBattles(scene, { onRanking = false, match } = {}) {
  const items = trio(eligible(teamPairs, match).slice(0, 3), scene)
  return `<section class="featured new-spread team-battles">
    <h2 class="ruled"><span>Team battles</span></h2>
    <div class="trio">${items}</div>
    ${onRanking
      ? '<button class="text-tool" type="button" data-action="pick-teams">Choose two teams</button>'
      : `<a class="text-tool" data-duel href="/?view=teams&amp;arena=${scene.arena}&amp;prep=${scene.prep}">See team rankings</a>`}
  </section>`
}

function rankingPromo(scene) {
  const links = [12, 11].map((id) => {
    const c = lookup.get(id)
    const publisher = c.publisher.toLowerCase()
    return `<a class="${publisher}-chart" data-duel data-publisher="${c.publisher}"
      href="/?view=rankings&amp;publisher=${publisher}&amp;by=popularity&amp;arena=${scene.arena}&amp;prep=${scene.prep}">
      ${head(c)}<span>${c.publisher} rankings</span>
    </a>`
  })
  return `<section class="rank-promo" aria-labelledby="rank-invite">
    <div>${sticker('trophy')}
      <div><h2 id="rank-invite">Character rankings</h2>
        <p>Who’s fastest? Who wins the most fights? See our top 200 for each publisher.</p>
      </div>
      <div class="rank-links">${links.join('')}</div>
    </div>
  </section>`
}

export function featured(scene, teamMode = false, match) {
  if (teamMode) return teamBattles(scene, { match }) + quizPromo()
  const items = [[23, 250], [56, 55], [254, 47]]
    .map(([x, y]) => pairFor(lookup.get(x), lookup.get(y)))
    .map(({ a, b }) => twinPanel(a, b, scene))
    .join('')
  return `<section class="featured new-spread opener">
    <h2 class="ruled"><span>Comic counterparts</span></h2>
    <div class="trio">${items}</div>
    <a class="text-tool" data-duel href="/?view=counterparts&amp;arena=${scene.arena}&amp;prep=${scene.prep}">See all ${counterparts.length} pairs</a>
  </section>
  ${quizPromo()}
  ${newsstand(scene)}
  <section class="featured new-spread more-duels">
    <h2 class="ruled"><span>More matchups</span></h2>
    <div class="trio" aria-live="polite" aria-atomic="true">${morePicks(scene, match)}</div>
    <button type="button" class="text-tool" data-action="more-picks" data-set="0">${icon('change')} Show three more</button>
  </section>
  ${rankingPromo(scene)}
  ${teamBattles(scene)}`
}

export function morePicks(scene, match, page = 0) {
  const pool = eligible(duels, match)
  const start = (page * 3) % pool.length
  return trio([0, 1, 2].map((i) => pool[(start + i) % pool.length]), scene)
}

function newsstand(scene) {
  return `<section class="featured">
    <h2 class="ruled"><span>Featured matchups</span></h2>
    <div class="covers">${covers
      .map(([image, x, y]) => {
        const a = lookup.get(x),
          b = lookup.get(y)
        const art =
          image === 'claws'
            ? `<span class="cover-art cover-claws">${head(a)}${head(b)}</span>`
            : `<img class="cover-art" src="/art/covers/${image}.avif" loading="lazy" alt="">`
        return `<a class="cover" data-duel="true" href="${matchURL(a, b, scene)}">
        <span>${art}${versusMark()}</span>
        <strong>${a.name} <b>vs</b> ${b.name}</strong>
      </a>`
      })
      .join('')}</div>
  </section>`
}

const profileAction = (c) => `type="button" data-action="profile" data-id="${c.id}" aria-haspopup="dialog"`

function fanStrip(a, b, others) {
  const total = others[a.id] + others[b.id]
  const first = total ? Math.round((100 * others[a.id]) / total) : 0
  const tally = (c, percent) => `<button class="fan-entry" ${profileAction(c)}>
    <span class="fan-count"><strong>${c.name}</strong> <span>${countWord(others[c.id])} · <b>${percent}%</b></span></span>
  </button>`
  return `<aside class="fans" aria-label="Fan vote">
    <p>${sticker('ballot')}${total ? countWord(total, 'other vote') : 'No other votes yet.'}</p>
    ${total ? `<div class="fan-split">${tally(a, first)}${tally(b, 100 - first)}</div>` : ''}
    <div class="fan-tools">
      <button type="button" data-action="refresh" class="text-tool" aria-label="Refresh fan votes">${icon('change')}Refresh</button>
      <button type="button" data-action="share" class="text-tool" aria-label="Share matchup">${icon('share')}Share</button>
    </div>
  </aside>`
}

function teamEdges(edges, a, b) {
  if (!edges) return ''
  return `<details class="team-edges">
    <summary>How the model scored this fight</summary>
    <table class="weight-table">
      <thead><tr><th scope="col">Team</th><th scope="col">Power</th><th scope="col">Bonus</th><th scope="col">Total</th></tr></thead>
      <tbody>${[a, b]
        .map((t) => {
          const { score, bonus, total } = edges[t.id]
          return `<tr><th scope="row">${t.name}</th><td>${score}</td><td>+${bonus}</td><td><b>${total}</b></td></tr>`
        })
        .join('')}</tbody>
    </table>
    ${[a, b].map((t) => (edges[t.id].bonus ? `<p><b>${t.name}</b> +${edges[t.id].bonus} for ${edges[t.id].label}.</p>` : '')).join('')}
    ${edges.tieBreak ? `<p>${edges.tieBreak} breaks the tie.</p>` : ''}
    <p>Power already includes location and prep time. Each team gets at most one bonus for taking advantage of a weakness.</p>
  </details>`
}

function pickPanel(a, b, ai) {
  const [winner, runner] = ai.winner === a.id ? [a, b] : [b, a]
  return `<article class="prediction">
    <h1 class="pick-banner">
      <button class="winner" ${profileAction(winner)} ${inks(winner)}>
        ${head(winner, true)}
        <span>
          <span class="pick-label">${sticker('trophy')}Our pick</span>
          <strong class="nameplate">${winner.name}</strong>
          <span class="pick-margin">${ai.margin}</span>
        </span>
      </button>
    </h1>
    <div class="prediction-body">
      <div class="fight-cases">
        <section><h2>Why we picked ${winner.name}</h2><p>${ai.reason}</p></section>
        <section><h2>How ${runner.name} could win</h2><p>${ai.counter}</p></section>
      </div>
      ${teamEdges(ai.edges, a, b)}
      <button type="button" class="text-tool" data-action="guide">How the model works</button>
    </div>
  </article>`
}

function historyPanel(encounter, scene) {
  if (!encounter) return ''
  const [issue, note, url, fight] = encounter
  return `<aside class="reading">
    ${sticker('book')}
    <div><h3>In the comics</h3><p><strong>${issue}</strong> · ${note}</p>
      ${url ? `<a class="text-tool" target="_blank" rel="noopener noreferrer" href="${url}">Story reference</a>` : ''}
      ${fight ? `<a class="text-tool" data-duel href="${battleURL(scene, { fight })}">Read the fight in Battle History →</a>` : ''}
    </div>
  </aside>`
}
function statTable(a, b) {
  const group = isTeam(a)
  const maximum = a.stats.length * 10
  const grade = (c, i) => group ? `<span>${c.stats[i]}</span>` :
    `<span class="stat-grade">${c.stats[i]}<small class="${c.publisher.toLowerCase()}-chart"><span class="sr-only">${c.publisher} rank </span>#${c.abilityRanks[i]}</small></span>`
  return `<section class="stat-table" aria-labelledby="comparison-title">
    <h2 id="comparison-title">${group ? 'Team ratings' : 'Power comparison'}</h2>
    <div class="stat-names"><button data-action="profile" data-id="${a.id}">${a.name}</button><button data-action="profile" data-id="${b.id}">${b.name}</button></div>
    ${(group ? teamAxes : axes)
      .map(
        (key, i) => `<div class="stat-row" data-axis="${i}">
      ${grade(a, i)}
      <span class="tally left"><span class="fill" style="width:${a.stats[i] * 10}%"></span></span>
      <span>${key}</span>
      <span class="tally"><span class="fill" style="width:${b.stats[i] * 10}%"></span></span>
      ${grade(b, i)}</div>`
      )
      .join('')}
    <div class="comparison-total">
      <b><span class="sr-only">${a.name} </span>${attributeTotal(a)} / ${maximum}</b>
      <span>Attribute total</span>
      <b><span class="sr-only">${b.name} </span>${attributeTotal(b)} / ${maximum}</b>
    </div>
    <p>${group ? 'This total adds up the six grades. Team power also takes location and prep time into account.' : 'The seven grades add up to 70 possible points. The smaller numbers show each character’s rank among Marvel or DC characters.'}</p>
  </section>`
}
export function result({ a, b, scene }, { choice, others, ai }) {
  const pick = findContender(choice)
  const change = (c, side) => `<button type="button" class="text-tool" data-action="change" data-side="${side}"
    aria-label="Change ${c.name}">${icon('change')} Change</button>`
  return `<section class="arena revealed">
    <div class="result-match">
      ${[a, b].map((c) => `<button ${profileAction(c)} aria-label="View ${c.name}’s profile">${head(c, true)}<span class="nameplate" ${inks(c)}>${c.name}</span>${icon('info')}</button>`).join(versusMark())}
    </div>
    <div class="verdict-controls">
      ${change(a, 'a')}
      <p class="my-pick">${icon('tick')} You picked <button ${profileAction(pick)}><strong>${pick.name}</strong></button></p>
      ${change(b, 'b')}
    </div>
    <div class="result-panel">
      ${pickPanel(a, b, ai)}
      ${fanStrip(a, b, others)}
    </div>
    <div class="api-state" role="status" aria-live="polite"></div>
    ${controls(scene, true)}
    <div class="afterword">${statTable(a, b)}${historyPanel(ai.encounter, scene)}${publisherLinks(a, b, scene)}</div>
  </section>`
}

function radioGroup(label, name, options, chosen) {
  return `<fieldset><legend>${label}</legend>${Object.entries(options)
    .map(
      ([key, o]) => `<label class="radio">
    <input type="radio" value="${key}" name="${name}" ${key === chosen ? 'checked' : ''}>
    <span><strong>${o.label}</strong> ${o.detail}</span>
  </label>`
    )
    .join('')}</fieldset>`
}
export function settings({ arena, prep }, group = false) {
  return `${modalTop('Set the scene', 'dial')}<form id="settings">
    <p>${group === 'teams' ? 'Use the full lineup from each team’s era, with their usual gear and no outside help. A team wins if the other side surrenders, can’t keep fighting or gets taken out of the arena.' : rules}</p>
    <div class="radio-pair">${radioGroup('Location', 'arena', arenas, arena)}${radioGroup('Preparation', 'prep', prepTimes, prep)}</div>
    <div class="dialog-actions"><button type="reset" data-action="reset-rules" class="text-tool">Reset to defaults</button>
    <button type="submit" class="big-button">Apply rules</button></div>
  </form>`
}
