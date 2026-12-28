import { publisherLinks } from './comparison.js'
import { axes, lookup } from './characters.js'
import { findContender, isTeam, teamAxes } from './teams.js'
import { counterparts, pairFor, twinPanel } from './counterparts.js'
import { arenas, prepTimes, rules } from './scenes.js'
import {
  badge,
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
const versus = `<img class="versus" width="370" height="370" alt="versus" src="/art/vs.webp?v=6">`

function controls(scene, revealed = false) {
  return `<div class="match-controls">
    <button type="button" class="tool-btn" data-action="shuffle">${icon('shuffle')}<span>Surprise me</span></button>
    <button type="button" data-action="scene" class="tool-btn settings" aria-label="Set the scene. ${arenas[scene.arena].label}. ${prepTimes[scene.prep].label}.">
      ${icon('sliders')}<span>${arenas[scene.arena].label} <b>·</b> ${prepTimes[scene.prep].label}</span>${icon('down')}
    </button>
    ${revealed ? '' : `<button type="button" data-action="share" class="tool-btn share" aria-label="Share matchup" title="Share matchup">${icon('share')}<span>Share</span></button>`}
  </div>`
}

export function matchup({ a, b, scene }) {
  return `<section class="arena">
    ${isTeam(a) ? title('Team', 'battle') : title('Who would', 'win?')}
    <p class="subheading">${isTeam(a) ? 'Full teams. ' : ''}Vote to reveal the fan results and the AI pick. No sign-in needed.</p>
    <div class="versus-row">
      ${fighter(a, 'a')}${versus}${fighter(b, 'b')}
    </div>
    <div class="api-state" role="status" aria-live="polite"></div>
    ${controls(scene)}
  </section>`
}
const covers = [
  ['showdown', 1, 2],
  ['tempest', 3, 4],
  ['claws', 11, 8],
]
export function featured(scene, teamMode = false) {
  const sample = teamMode
    ? [
        [2001, 2002],
        [2004, 2003],
        [2021, 2012],
      ].map(([x, y]) => ({ a: findContender(x), b: findContender(y) }))
    : [
        [23, 250],
        [56, 55],
        [254, 47],
      ].map(([x, y]) => pairFor(lookup.get(x), lookup.get(y)))
  const group = teamMode ? 'teams' : 'counterparts'
  const items = sample.map(({ a, b }) => twinPanel(a, b, scene)).join('')
  return (
    `<section class="featured new-spread opener">
     <h2 class="ruled"><span>${teamMode ? 'Team battles' : 'Comic counterparts'}</span></h2>
     <div class="trio">${items}</div>
     <a class="text-tool" data-duel href="/?view=${group}&amp;arena=${scene.arena}&amp;prep=${scene.prep}">${teamMode ? 'Explore team rankings' : 'Explore all ' + counterparts.length + ' pairs'}</a>
    </section>` + (teamMode ? '' : newsstand(scene) + moreDuels(scene))
  )
}

function moreDuels(scene) {
  const picks = [
    [19, 12],
    [26, 7],
    [225, 201],
  ]
  return `<section class="featured new-spread more-duels">
    <h2 class="ruled"><span>More matchups</span></h2>
    <div class="trio">${picks.map(([a, b]) => twinPanel(lookup.get(a), lookup.get(b), scene)).join('')}</div>
  </section>`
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
        <span>${art}${versus}</span>
        <strong>${a.name} <b>vs</b> ${b.name}</strong>
      </a>`
      })
      .join('')}</div>
  </section>`
}

function fanPanel(a, b, others) {
  const total = others[a.id] + others[b.id]
  const first = total ? Math.round((100 * others[a.id]) / total) : 0
  function line(c, n) {
    return `<div class="fan-entry" ${inks(c)}>
      ${head(c, true)}
      <div><div class="fan-count"><strong>${c.name}</strong><span>${countWord(others[c.id])} <b>${n}%</b></span></div>
      <div class="tally"><div class="fill ${c.publisher.toLowerCase()}" style="width:${n}%"></div></div></div>
    </div>`
  }
  return `<article class="result-panel fans">
    <h2>${sticker('ballot')}Fan vote</h2>
    <div class="poll-body">
      ${
        total
          ? `<p class="other-count">${countWord(total, 'other vote')} under these conditions</p>${line(a, first)}${line(b, 100 - first)}`
          : `<div class="empty-poll"><strong>You’re first!</strong><p>No other fans have voted on this matchup under these conditions yet.</p></div>`
      }
      <div class="fan-tools">
        <button data-action="refresh" class="text-tool">${icon('change')}Refresh</button>
        <button data-action="share" class="text-tool">${icon('share')}Share matchup</button>
      </div>
    </div>
  </article>`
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
    ${[a, b].map((t) => (edges[t.id].bonus ? `<p><b>${t.name}</b> earns +${edges[t.id].bonus} for ${edges[t.id].label}.</p>` : '')).join('')}
    ${edges.tieBreak ? `<p>${edges.tieBreak} breaks the tie.</p>` : ''}
    <p>Power includes the selected terrain and prep. Each side can earn one bonus for exploiting a weakness.</p>
  </details>`
}
function aiPanel(a, b, ai) {
  const winner = findContender(ai.winner),
    runner = a.id === ai.winner ? b : a
  return `<article class="result-panel prediction">
    <h2>${sticker('dial')}AI pick</h2>
    <div class="prediction-body">
      <div class="winner" ${inks(winner)}>${head(winner, true)}<div><strong>${winner.name}</strong><span>${ai.margin}</span></div></div>
      <p>${ai.reason}</p>
      ${teamEdges(ai.edges, a, b)}
      <details><summary>How ${runner.name} could win</summary><p>${ai.counter}</p></details>
      <button class="text-tool" data-action="guide">How the model works</button>
    </div>
  </article>`
}
function historyPanel(encounter) {
  if (!encounter) return ''
  const [issue, note, url] = encounter
  return `<aside class="reading">
    ${sticker('book')}
    <div><h3>In the comics</h3><p><strong>${issue}</strong> · ${note}</p>
      ${url ? `<a class="text-tool" target="_blank" rel="noopener noreferrer" href="${url}">Story reference</a>` : ''}
    </div>
  </aside>`
}
function statTable(a, b) {
  return `<details class="stat-table">
    <summary>${isTeam(a) ? 'Team ratings' : 'Power comparison'}</summary>
    <div class="stat-names"><button data-action="profile" data-id="${a.id}">${a.name}</button><button data-action="profile" data-id="${b.id}">${b.name}</button></div>
    ${(isTeam(a) ? teamAxes : axes)
      .map(
        (key, i) => `<div class="stat-row" data-axis="${i}">
      <span>${a.stats[i]}</span>
      <span class="tally left"><span class="fill" style="width:${a.stats[i] * 10}%"></span></span>
      <span>${key}</span>
      <span class="tally"><span class="fill" style="width:${b.stats[i] * 10}%"></span></span>
      <span>${b.stats[i]}</span></div>`
      )
      .join('')}
    <p>${isTeam(a) ? 'Each rating covers the whole team in the era shown. Tap either name for its roster, scoring breakdown and sources.' : 'Each rating is an editorial estimate out of ten. The matchup also considers how the two sets of abilities interact.'}</p>
  </details>`
}
export function result({ a, b, scene }, { choice, others, ai }) {
  return `<section class="arena revealed">
    ${title('The', 'verdict')}
    <div class="result-match">
      ${[a, b].map((c, i) => `<button data-action="change" data-side="${i ? 'b' : 'a'}" aria-label="Change ${c.name}">${head(c, true)}<span class="nameplate" ${inks(c)}>${c.name}</span>${icon('change')}</button>`).join(versus)}
    </div>
    <p class="my-pick">${icon('tick')} You picked <strong>${findContender(choice).name}</strong></p>
    <div class="panels">
      ${fanPanel(a, b, others)}${aiPanel(a, b, ai)}
    </div>
    <div class="api-state" role="status" aria-live="polite"></div>
    ${controls(scene, true)}
    <div class="afterword">${historyPanel(ai.encounter)}${statTable(a, b)}${publisherLinks(a, b, scene)}</div>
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
    <p>${group === 'teams' ? 'Each team fights as a unit in its featured era. Standard gear, no outside help. Win by incapacitation, surrender or removal from the fight.' : rules}</p>
    <div class="radio-pair">${radioGroup('Location', 'arena', arenas, arena)}${radioGroup('Preparation', 'prep', prepTimes, prep)}</div>
    <div class="dialog-actions"><button type="reset" data-action="reset-rules" class="text-tool">Reset to defaults</button>
    <button type="submit" class="big-button">Apply rules</button></div>
  </form>`
}
