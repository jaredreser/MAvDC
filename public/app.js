import { teams, findSlug, findContender, teamLookup, isTeam } from './teams.js'
import { metricFrom, metricSlug, canPair, chartLabel } from './charts.js'
import { pairList, pairFilter, pairKinds, fillPairs } from './counterparts.js'
import { teamPage, teamFile, fillTeams, teamPicker, teamFilters } from './team-library.js'
import { lookup, roster } from './characters.js'
import { arenas, prepTimes, hasOption } from './scenes.js'
import { battleURL, matchURL, modalTop } from './ui.js'
import { mindURL } from './mind-links.js'
import { cycleAppearance, restoreAppearance } from './appearance.js'
import { openingMatch, drawPair, matchup, featured, morePicks, teamBattles, result, settings } from './arena.js'
import { guide, originStory } from './guide.js'
import { library, editions, filters, fillBrowser, picker, profile, bothFiles, rankings } from './library.js'
import { rankCSV } from './ability-views.js'
import {
  advance,
  faceURL,
  followingRound,
  freshRound,
  guess,
  quizGuide,
  quizMarkup,
  quizURL,
  readRound,
  rememberRound,
} from './quiz.js'
import { parseDeal } from './quiz-deck.js'

const main = document.querySelector('main')
const dialog = document.querySelector('dialog')
const status = document.querySelector('#status')
let match,
  round,
  page,
  currentResult,
  requestId = 0,
  pending,
  controller,
  picking,
  messageTimeout
// The first-party cookie normally identifies an anonymous ballot. Some in-app
// readers block cookies, so keep a random browser key as a fallback. It never
// travels in a shared URL and contains no vote or profile information.
const browserKey = (() => {
  const storageKey = 'versus-lab/ballot-id'
  const fresh = globalThis.crypto?.randomUUID?.()
  if (!fresh) return undefined
  try {
    const saved = localStorage.getItem(storageKey)
    if (/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(saved)) return saved
    localStorage.setItem(storageKey, fresh)
  } catch {
    /* This tab can still take part with storage turned off. */
  }
  return fresh
})()
const queries = {
  characters: filters(),
  rankings: filters('Marvel'),
  teams: teamFilters(),
  counterparts: pairFilter(),
}
let pageTitle = document.title
let battleHistory
let psychology,
  mindState,
  mindSearch = ''
let lastTeams = teams.slice(0, 2)
function fromLocation() {
  const params = new URLSearchParams(location.search)
  const left = findSlug(params.get('a')),
    right = findSlug(params.get('b'))
  const defaults = isTeam(left || right) ? teams : openingMatch
  const a = left || defaults.find((c) => c !== right)
  const b = right && right !== a && isTeam(right) === isTeam(a) ? right : defaults.find((c) => c !== a)
  const arena = params.get('arena'),
    prep = params.get('prep')
  return {
    a,
    b,
    scene: {
      arena: hasOption(arenas, arena) ? arena : 'neutral',
      prep: hasOption(prepTimes, prep) ? prep : 'none',
    },
  }
}

function announce(message) {
  clearTimeout(messageTimeout)
  status.textContent = message
  messageTimeout = setTimeout(() => {
    status.textContent = ''
  }, 3400)
}
function openDialog(kind, content, title) {
  document.title = title ? title + ' · Versus Lab' : pageTitle
  dialog.className = kind
  dialog.innerHTML = content
  if (!dialog.open) dialog.showModal()
  dialog.scrollTop = 0
  dialog.querySelector('.close')?.focus({ preventScroll: true })
}
function closeDialog() {
  if (dialog.open) dialog.close()
  picking = null
}
dialog.addEventListener('close', () => {
  if (!dialog.open) {
    document.title = pageTitle
    const url = new URL(location.href)
    if (url.searchParams.get('view') === 'story') history.replaceState(history.state, '', '/')
    else if (page === 'teams' && url.searchParams.has('team')) {
      url.searchParams.delete('team')
      history.replaceState(history.state, '', url.pathname + url.search)
    }
    dialog.replaceChildren()
    picking = null
  }
})
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return
  const { clientX: x, clientY: y } = event
  const rect = dialog.getBoundingClientRect()
  if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) closeDialog()
})

function moveTop() {
  main.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}
const isChart = () => page === 'rankings' || page === 'teams'
function rankingParams(url, publisher, order) {
  url.searchParams.set('publisher', publisher.toLowerCase())
  if (order && order !== 'wins') url.searchParams.set('by', metricSlug(order))
  const { plus } = queries.rankings
  if (canPair(order, plus)) url.searchParams.set('plus', metricSlug(plus))
  if (order?.startsWith('stat-') && queries.rankings.table) url.searchParams.set('layout', 'table')
}
function viewURL(target, publisher, order) {
  if (target === 'matchups') return '/'
  if (target === 'quiz') return quizURL(round?.code)
  if (target === 'history') return battleURL(match.scene)
  if (target === 'psychology') return mindURL(match.scene, { section: 'dsm' })
  const { a, b, scene } = match
  const url = new URL(matchURL(a, b, scene), location.href)
  url.searchParams.set('view', target)
  if (target === 'characters' && queries.characters.edition !== 'all')
    url.searchParams.set('edition', queries.characters.edition)
  if (target === 'counterparts' && queries.counterparts.kind !== 'all')
    url.searchParams.set('kind', queries.counterparts.kind)
  if (target === 'teams' && order === 'wins') url.searchParams.set('by', 'wins')
  if (target === 'rankings') rankingParams(url, publisher, order)
  return url.pathname + url.search
}
function navLinks() {
  const active = page === 'matchups' && isTeam(match.a) ? 'teams' : page
  for (const link of document.querySelectorAll('[data-page]')) {
    const p = link.dataset.page,
      imprint = link.dataset.publisher
    const metric = p === 'teams' ? queries.teams.order : page === 'rankings' ? queries.rankings.order : 'wins'
    link.href = viewURL(p, imprint, metric)
    if (p === active && (!imprint || imprint === queries.rankings.publisher))
      link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
}
function fillMain() {
  const query = queries[page]
  if (page === 'counterparts') fillPairs(main, query, match.scene)
  else if (page === 'teams') {
    fillTeams(main, query, match.scene, { featured: lastTeams })
    main.querySelector('.team-examples').innerHTML = teamBattles(match.scene, { onRanking: true })
  } else fillBrowser(main, query, { ranking: page === 'rankings', scene: match.scene })
}
function refreshViewURL() {
  const { publisher, order } = queries[page]
  const target = viewURL(page, publisher, order)
  history.replaceState(history.state, '', target)
  navLinks()
}
function showPage(scroll = true) {
  closeDialog()
  controller?.abort()
  requestId++
  pending = null
  currentResult = null
  const params = new URLSearchParams(location.search)
  const view = params.get('view')
  page = ['quiz', 'psychology', 'history'].includes(view) || Object.hasOwn(queries, view) ? view : 'matchups'
  if (page !== 'quiz' || !match) {
    match = fromLocation()
    if (isTeam(match.a)) lastTeams = [match.a, match.b]
  }
  if (page === 'characters') {
    const edition = params.get('edition')
    const selection = Object.hasOwn(editions, edition) ? edition : 'all'
    if (selection !== queries.characters.edition) queries.characters = { ...filters(), edition: selection }
  }
  if (page === 'counterparts') {
    const kind = params.get('kind')
    const selection = Object.hasOwn(pairKinds, kind) ? kind : 'all'
    if (selection !== queries.counterparts.kind) queries.counterparts = { ...pairFilter(), kind: selection }
  }
  if (page === 'teams') queries.teams.order = params.get('by') === 'wins' ? 'wins' : 'power'
  const publisher = params.get('publisher')?.toLowerCase() === 'dc' ? 'DC' : 'Marvel'
  if (page === 'rankings') {
    if (publisher !== queries.rankings.publisher) queries.rankings = filters(publisher)
    queries.rankings.order = metricFrom(params.get('by'))
    const plus = metricFrom(params.get('plus'))
    queries.rankings.plus = canPair(queries.rankings.order, plus) ? plus : ''
    queries.rankings.table = queries.rankings.order.startsWith('stat-') && params.get('layout') === 'table'
  }
  navLinks()
  const labels = {
    matchups: match.a.name + ' vs ' + match.b.name,
    rankings: publisher + ' rankings',
    characters: 'Characters',
    teams: 'Team rankings',
    counterparts: 'Comic counterparts',
    quiz: 'Name That Face!',
    psychology: 'Minds of the Multiverse',
    history: 'Battle History',
  }
  pageTitle = labels[page] + ' · Versus Lab'
  document.title = pageTitle
  // Keep both reference libraries off the initial matchup request. A slow
  // import must never replace a different page the reader has opened since.
  if ((page === 'psychology' && !psychology) || (page === 'history' && !battleHistory)) {
    const id = requestId
    const minds = page === 'psychology'
    const name = labels[page]
    main.innerHTML = `<section class="boot" role="status"><h1>Opening ${name}…</h1></section>`
    if (scroll) moveTop()
    const loading = minds ? import('./psychology.js') : import('./history.js')
    loading.then((module) => {
      if (minds) psychology = module
      else battleHistory = module
      if (id === requestId) {
        showPage(scroll)
        if (!scroll && Number.isFinite(history.state?.y)) window.scrollTo(0, history.state.y)
      }
    }).catch(() => {
      if (id === requestId)
        main.innerHTML =
          `<p class="notice" role="alert">${name} couldn’t load. <a class="text-tool" href="">Reload the page</a></p>`
    })
    return
  }
  if (page === 'history') {
    const label = battleHistory.openHistory(main, params, match.scene, shareLink)
    if (label) document.title = pageTitle = label + ' · Versus Lab'
  } else if (page === 'psychology') {
    if (location.hash === '#mind-directory' && !params.has('section')) params.set('section', 'profiles')
    mindState = psychology.readMinds(params)
    pageTitle = mindState.title + ' · Versus Lab'
    document.title = pageTitle
    main.innerHTML = psychology.psychologyPage(mindState, match.scene)
    const finder = main.querySelector('.condition-tools input')
    if (finder && history.state?.conditionSearch) {
      finder.value = history.state.conditionSearch
      psychology.searchConditions(main, finder.value)
    }
    const field = main.querySelector('.mind-find input')
    if (field) {
      field.value = mindSearch
      psychology.searchMinds(main, mindSearch)
    }
  } else if (page === 'quiz') {
    const requested = params.get('round')
    if (!round || (parseDeal(requested) && round.code !== requested)) round = readRound(requested)
    drawQuiz()
  } else if (page === 'matchups') {
    main.innerHTML = matchup(match) + featured(match.scene, isTeam(match.a), match)
    readPoll()
  } else {
    const q = queries[page]
    main.innerHTML =
      page === 'counterparts'
        ? pairList(q, match.scene)
        : page === 'teams'
          ? teamPage(q, match.scene) + '<div class="team-examples"></div>'
          : library(page === 'rankings', q, match.scene)
    main.querySelector('input[name="search"]').value = q.search
    fillMain()
  }
  if (scroll) moveTop()
  if (
    page === 'psychology' &&
    /^#(mind-directory|intel-title|place-\d+|condition-lists|condition-results)$/.test(location.hash)
  ) {
    const target = document.getElementById(location.hash.slice(1))
    target?.scrollIntoView?.({ block: target.id.startsWith('place-') ? 'center' : 'start' })
    if (target?.matches('li')) target.querySelector('button')?.focus({ preventScroll: true })
    else target?.focus({ preventScroll: true })
  }
  if (page === 'rankings' && /^#rank-\d+$/.test(location.hash)) {
    const row = document.getElementById(location.hash.slice(1))
    row?.scrollIntoView?.({ block: 'center' })
    row?.querySelector('button')?.focus({ preventScroll: true })
  }
  if (view === 'story') {
    openDialog('guide', originStory(), 'The Blackman-Reser Bridge')
  } else if (page === 'teams') {
    const team = findSlug(params.get('team'))
    if (isTeam(team)) openDialog('file', teamFile(team, match.scene), team.name + ' · Team profile')
  }
}
function navigate(url, keepFocus) {
  const next = new URL(url, location.href)
  if (next.origin !== location.origin) return
  const filterChange =
    keepFocus && document.getElementById(keepFocus)?.closest('.condition-controls, .condition-switch')
  if (filterChange && next.href === location.href) {
    document.getElementById(keepFocus).focus({ preventScroll: true })
    return
  }
  if (next.href !== location.href) {
    // A name typed in the index stays in this tab, never in a shared URL.
    const conditionSearch = page === 'psychology' ? main.querySelector('.condition-tools input')?.value : ''
    const battleSearch = page === 'history' ? history.state?.battleSearch : undefined
    history.replaceState({ y: window.scrollY, conditionSearch, battleSearch }, '', location.href)
    history.pushState(filterChange && conditionSearch ? { conditionSearch } : null, '', next)
  } else if (history.state?.conditionSearch || history.state?.battleSearch) {
    // Selecting the current tab again opens the full index.
    history.replaceState(null, '', next)
  }
  showPage(!keepFocus)
  if (keepFocus) {
    const control = document.getElementById(keepFocus)
    if (control?.closest('.condition-controls'))
      main.querySelector('.condition-toggle')?.setAttribute('aria-expanded', 'true')
    control?.focus({ preventScroll: true })
    control?.scrollIntoView?.({ block: 'nearest' })
    if (control?.closest('.mind-disciplines'))
      main.querySelector('.mind-lead')?.scrollIntoView?.({ block: 'nearest' })
  }
}
function setMatch(a, b, scene = match.scene) {
  if (!a || !b || a.id === b.id || isTeam(a) !== isTeam(b)) return
  navigate(matchURL(a, b, scene))
}
function randomPair(pool = roster) {
  const [a, b] = drawPair(pool, match)
  setMatch(a, b)
}

function setPending(kind) {
  pending = kind
  for (const b of main.querySelectorAll('[data-action="vote"],[data-action="refresh"]')) b.disabled = !!kind
  main.querySelector('.arena')?.setAttribute('aria-busy', String(!!kind))
}
async function readPoll(choice) {
  const id = ++requestId
  controller?.abort()
  controller = new AbortController()
  const { a, b, scene } = match
  const refreshing = !!currentResult
  const info = main.querySelector('.api-state')
  const kind = choice ? 'vote' : refreshing ? 'refresh' : 'load'
  setPending(kind)
  info.replaceChildren()
  if (choice)
    main.querySelector('[data-action="vote"][data-id="' + choice + '"] span').textContent = 'Voting…'
  const progress = setTimeout(() => {
    info.textContent = choice
      ? 'Recording your vote…'
      : refreshing
        ? 'Checking the latest count…'
        : 'Opening the ballot…'
  }, 600)
  const timeout = setTimeout(() => {
    if (id === requestId) controller.abort()
  }, 15000)
  try {
    const r = await fetch(choice ? '/api/vote' : '/api/match', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      cache: 'no-store',
      body: JSON.stringify({ a: a.id, b: b.id, ...scene, choice, guest: browserKey }),
      signal: controller.signal,
    })
    if (id !== requestId) return
    if (!r.ok) throw Error(String(r.status))
    const data = await r.json()
    if (id !== requestId) return
    if (typeof data.voted !== 'boolean' || (choice && !data.voted)) throw Error('Invalid ballot')
    if (data.voted) {
      const markup = result(match, data)
      currentResult = data
      main.querySelector('.arena').outerHTML = markup
      if (refreshing) {
        main.querySelector('[data-action="refresh"]')?.focus({ preventScroll: true })
        announce('Fan results updated.')
      } else if (choice) {
        moveTop()
        announce(data.choice === choice ? 'Vote recorded.' : 'Your first vote already counted.')
      }
    } else {
      if (refreshing) {
        currentResult = null
        main.querySelector('.arena').outerHTML = matchup(match)
      }
      info.replaceChildren()
    }
    setPending(null)
  } catch (err) {
    if (id !== requestId) return
    const msg =
      err.message === '403'
        ? 'Open the original matchup link in your browser and try again.'
        : choice
          ? 'We couldn’t confirm your vote. Check the ballot before voting again.'
          : 'Couldn’t reach the ballot box. Check your connection and try again.'
    if (choice)
      main.querySelector('[data-action="vote"][data-id="' + choice + '"] span').textContent =
        'Vote ' + findContender(choice).name
    info.innerHTML = `<span role="alert">${msg}</span> <button class="text-tool" data-action="retry">Try again</button>`
    setPending(refreshing ? null : 'blocked')
  } finally {
    clearTimeout(progress)
    clearTimeout(timeout)
  }
}

function renderChoices() {
  const { group, query, skip } = picking
  const options = { choosing: true, skip }
  if (group) fillTeams(dialog, query, match.scene, options)
  else fillBrowser(dialog, query, options)
}
function openPicker(side, first = null, teamMode = false) {
  const against = first || (side === 'a' ? match.b : side === 'b' ? match.a : null)
  const group = teamMode || isTeam(against)
  const heading =
    side === 'first'
      ? group
        ? 'Pick a team'
        : 'Pick a character'
      : side === 'second'
        ? 'Choose opponent'
        : group
          ? 'Change team'
          : 'Change character'
  const skip = side === 'first' ? [] : side === 'second' ? [first.id] : [match.a.id, match.b.id]
  picking = { side, first, group, query: group ? teamFilters() : filters(), skip }
  openDialog(
    group ? 'chooser team-chooser' : 'chooser',
    (group ? teamPicker : picker)(heading, picking.query, against)
  )
  renderChoices()
  if (matchMedia('(min-width: 720px) and (pointer: fine)').matches)
    dialog.querySelector('input[name=search]').focus({ preventScroll: true })
}
function choose(c) {
  if (!picking || picking.skip.includes(c.id)) return
  const { side, first } = picking
  if (side === 'first') openPicker('second', c)
  else if (side === 'second') setMatch(first, c)
  else if (side === 'a') setMatch(c, match.b)
  else setMatch(match.a, c)
}
function updateFilters(target, reset = false) {
  const inDialog = dialog.contains(target)
  const root = inDialog ? dialog : main
  const query = inDialog ? picking.query : queries[page]
  if (reset) {
    const fresh = inDialog
      ? picking.group
        ? teamFilters()
        : filters()
      : page === 'teams'
        ? teamFilters()
        : page === 'counterparts'
          ? pairFilter()
          : filters(page === 'rankings' ? query.publisher : 'all')
    if (isChart() && !inDialog) fresh.order = query.order
    if (page === 'rankings' && !inDialog) {
      fresh.table = query.table
      fresh.plus = query.plus
    }
    Object.assign(query, fresh)
    for (const input of root.querySelectorAll('.filters input,.filters select'))
      input.value = query[input.name]
    root.querySelector('input[name=search]').focus({ preventScroll: true })
  } else query[target.name] = target.value
  if (inDialog) renderChoices()
  else {
    fillMain()
    if (
      target.name === 'order' ||
      (page === 'characters' && (target.name === 'edition' || reset)) ||
      (page === 'counterparts' && (target.name === 'kind' || reset))
    )
      refreshViewURL()
  }
}
function updateConditions(scene) {
  if (page === 'matchups') setMatch(match.a, match.b, scene)
  else {
    closeDialog()
    match.scene = scene
    refreshViewURL()
    fillMain()
  }
}
function readAt(id) {
  const section = document.getElementById(id)
  if (!section || !dialog.contains(section)) return
  if (id === 'transcript') section.open = true
  const heading = id === 'transcript' ? section.querySelector('summary') : section
  heading.focus({ preventScroll: true })
  const offset = section.getBoundingClientRect().top - dialog.getBoundingClientRect().top
  const header = dialog.querySelector('.modal-top').getBoundingClientRect().height
  dialog.scrollTop = id === 'cover' ? 0 : dialog.scrollTop + offset - header - dialog.clientTop
}
dialog.addEventListener('change', ({ target }) => {
  if (target.name !== 'comic-page' || !target.value) return
  readAt(target.value)
  target.value = ''
})
document.addEventListener('input', (event) => {
  const target = event.target
  if (target.closest('.mind-find')) {
    mindSearch = target.value
    psychology.searchMinds(main, mindSearch)
  }
  if (target.closest('.condition-tools .search')) psychology.searchConditions(main, target.value)
  if (target.closest('.filters')) updateFilters(target)
  if (target.closest('.chart-rules') && target.name === 'arena' && hasOption(arenas, target.value)) {
    updateConditions({ ...match.scene, arena: target.value })
  }
})
main.addEventListener('change', ({ target }) => {
  if (target.name === 'mind-compare') navigate(target.value, target.id)
})
dialog.addEventListener('submit', (event) => {
  if (event.target.id !== 'settings') return
  event.preventDefault()
  const { arena, prep } = Object.fromEntries(new FormData(event.target))
  if (arena === match.scene.arena && prep === match.scene.prep) closeDialog()
  else updateConditions({ arena, prep })
})
// Keep the current deal in the address bar. A shared link contains only
// the challenge code. Progress and scoring are local to the player’s tab.
function drawQuiz() {
  const previous = main.querySelector('.quiz-face')
  const url = quizURL(round.code)
  if (location.pathname + location.search !== url) {
    history.replaceState(history.state, '', url)
    navLinks()
  }
  rememberRound(round)
  main.innerHTML = quizMarkup(round)
  const img = main.querySelector('.quiz-face')
  if (img && img.src === previous?.src) img.replaceWith(previous)
  if (round.picks.length > round.at) {
    const next = round.cards[round.at + 1]
    if (next) new window.Image().src = faceURL(next.c)
    const button = main.querySelector('[data-action="quiz-next"]')
    button.focus({ preventScroll: true })
    main.querySelector('.quiz-note').scrollIntoView?.({ block: 'nearest' })
  }
}
// Letter shortcuts only apply when focus is in the game, never in a dialog.
main.addEventListener('keydown', (event) => {
  if (
    page !== 'quiz' ||
    dialog.open ||
    event.repeat ||
    event.defaultPrevented ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey
  )
    return
  if (event.target !== main && !event.target.matches('.quiz-answer')) return
  if (!/^[abcd]$/i.test(event.key)) return
  const choice = main.querySelector(`.quiz-answer[aria-keyshortcuts="${event.key.toUpperCase()}"]:enabled`)
  if (choice) {
    event.preventDefault()
    choice.click()
  }
})
main.addEventListener(
  'error',
  (event) => {
    if (!event.target.matches?.('.quiz-face')) return
    const retry = main.querySelector('.quiz-retry')
    retry.hidden = false
    for (const button of main.querySelectorAll('.quiz-answer')) button.disabled = true
  },
  true
)
function playQuiz(action, target) {
  if (page !== 'quiz') return
  switch (action) {
    case 'quiz-guess':
      if (!target.disabled && guess(round, Number(target.dataset.choice))) drawQuiz()
      return
    case 'quiz-next':
      if (!advance(round)) return
      break
    case 'quiz-new':
      round = followingRound(round)
      break
    case 'quiz-replay':
      round = freshRound(round.code)
      break
    case 'quiz-retry':
      main.querySelector('.quiz-face')?.remove()
      drawQuiz()
      return
    default:
      return
  }
  drawQuiz()
  moveTop()
}
async function share() {
  if (page === 'psychology' && psychology && mindState) {
    return shareLink({
      url: new URL(psychology.psychologyURL(mindState, match.scene), location.href).href,
      title: pageTitle,
      text: mindState.title,
      copied: 'Psychology link copied.',
      heading: 'Share this page',
      detail: 'this page in Minds of the Multiverse.',
    })
  }
  if (page === 'quiz') {
    return shareLink({
      url: new URL(quizURL(round.code), location.href).href,
      title: 'Name That Face! · Versus Lab',
      text: 'Can you name all ten faces?',
      copied: 'Round link copied.',
      heading: 'Share round',
      detail: 'these ten faces and the same four choices for each. Your answers stay private.',
    })
  }
  const { a, b, scene } = match
  const chart = isChart()
  const q = queries[page]
  const path = new URL(matchURL(a, b, scene), location.href)
  const subject = page === 'teams' ? 'Team' : queries.rankings.publisher
  if (chart) {
    path.searchParams.delete('a')
    path.searchParams.delete('b')
    path.searchParams.set('view', page)
    if (page === 'teams' && q.order === 'wins') path.searchParams.set('by', 'wins')
    if (page === 'rankings') rankingParams(path, q.publisher, q.order)
  }
  const url = path.href
  const chartName = page === 'rankings' ? subject + ' · ' + chartLabel(q.order, q.plus) : 'Team rankings'
  const title = (chart ? chartName : a.name + ' vs ' + b.name) + ' · Versus Lab'
  const text = chart
    ? 'Explore the ' + (page === 'teams' ? 'team' : subject) + ' rankings in Versus Lab.'
    : 'Who would win? ' + a.name + ' or ' + b.name + '?'
  return shareLink({
    url,
    title,
    text,
    copied: chart ? subject + ' rankings link copied.' : 'Matchup link copied.',
    heading: chart ? 'Share rankings' : 'Share matchup',
    detail: chart ? 'the full rankings under these rules.' : 'this matchup and its rules.',
  })
}
async function shareLink({ url, title, text, copied, heading, detail }) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url })
      return
    } catch (err) {
      if (err.name === 'AbortError') return
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    announce(copied)
  } catch {
    openDialog(
      'share-dialog',
      modalTop(heading) +
        '<div><p>Copy the link to ' +
        detail +
        '</p><input aria-label="Share link" readonly></div>'
    )
    const input = dialog.querySelector('input')
    input.value = url
    input.focus()
    input.select()
  }
}

function downloadCSV(csv, name) {
  const file = new Blob(['\ufeff', csv], { type: 'text/csv;charset=utf-8' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = name
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('a[data-page],a[data-duel],[data-action]')
  if (!target) return
  if (target.tagName === 'A') {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    if (pending !== 'vote') {
      if (target.dataset.page === 'matchups') {
        if (target.matches('.home, .seal')) cycleAppearance()
        randomPair()
        return
      }
      if (target.dataset.page === 'rankings' || target.closest('.chart-jump, .rank-promo') ||
          target.matches('.ability-rank, .popularity-rank'))
        queries.rankings = filters(target.dataset.publisher || 'Marvel')
      if (target.classList.contains('new-link') && page === 'characters') queries.characters = filters()
      if (target.dataset.page === 'psychology' || target.hash === '#mind-directory' || target.closest('.mind-nav'))
        mindSearch = ''
      // Jump within the open index without rebuilding it and losing the current search.
      if (target.matches('a[href^="#condition-"]')) {
        const section = document.getElementById(target.hash.slice(1))
        section?.focus({ preventScroll: true })
        section?.scrollIntoView?.({ block: 'start' })
        return
      }
      navigate(target.href, target.hasAttribute('data-stay') && target.id)
    }
    return
  }
  if (pending === 'vote') return
  const action = target.dataset.action
  if (action.startsWith('quiz-')) return playQuiz(action, target)
  const c = findContender(Number(target.dataset.id))
  switch (action) {
    case 'condition-csv':
      downloadCSV(psychology.conditionsCSV(), 'Versus-Lab-Conditions-and-Traits.csv')
      break
    case 'condition-filters':
      target.setAttribute('aria-expanded', String(target.getAttribute('aria-expanded') !== 'true'))
      break
    case 'condition-clear': {
      const input = main.querySelector('.condition-tools input')
      input.value = ''
      psychology.searchConditions(main, '')
      input.focus()
      break
    }
    case 'mind-csv':
      downloadCSV(psychology.intelligenceCSV(), 'Versus-Lab-Intelligence-Top-25.csv')
      break
    case 'mind-clear': {
      const input = main.querySelector('.mind-find input')
      mindSearch = input.value = ''
      psychology.searchMinds(main, '')
      input.focus()
      break
    }
    case 'close':
      closeDialog()
      break
    case 'guide':
      openDialog('guide', page === 'quiz' ? quizGuide() : guide())
      break
    case 'instructions':
      openDialog('guide', guide())
      break
    case 'origin':
      openDialog('guide', originStory(), 'The Blackman-Reser Bridge')
      break
    case 'read-comic':
      readAt('page-1')
      break
    case 'read-script':
      readAt('transcript')
      break
    case 'share-story':
      shareLink({
        url: new URL('/?view=story', location.href).href,
        title: 'The Blackman-Reser Bridge · Versus Lab',
        text: 'See how Jared and Andrew collected the data for Versus Lab.',
        copied: 'Story link copied.',
        heading: 'Share the comic',
        detail: 'the Versus Lab origin comic.',
      })
      break
    case 'share-team': {
      const url = new URL('/?view=teams', location.href)
      url.searchParams.set('team', c.slug)
      if (match.scene.arena !== 'neutral') url.searchParams.set('arena', match.scene.arena)
      if (match.scene.prep !== 'none') url.searchParams.set('prep', match.scene.prep)
      shareLink({
        url: url.href,
        title: c.name + ' · Versus Lab',
        text: 'See how ' + c.name + ' ranks among ' + teams.length + ' teams.',
        copied: 'Team link copied.',
        heading: 'Share team',
        detail: 'this team’s roster, record and sources.',
      })
      break
    }
    case 'pick-teams':
      openPicker('first', null, true)
      break
    case 'start':
      openPicker('first', null, page === 'teams' || (page === 'matchups' && isTeam(match.a)))
      break
    case 'profile':
      openDialog(
        'file',
        isTeam(c)
          ? teamFile(c, match.scene)
          : profile(
              c,
              match.scene,
              teamLookup.get(Number(target.dataset.team)),
              page === 'psychology' ? psychology.intelligencePlaces(c.id, match.scene) : ''
            ),
        isTeam(c) ? c.name + ' · Team profile' : c.name
      )
      break
    case 'pair-info':
      openDialog('file', bothFiles(c, lookup.get(Number(target.dataset.vs)), match.scene))
      break
    case 'rank-layout':
    case 'rank-by':
    case 'rank-plus':
    case 'rank-combine':
    case 'rank-axis': {
      const q = queries.rankings
      if (action === 'rank-layout') {
        q.table = !q.table
        if (!q.order.startsWith('stat-')) q.order = 'stat-0'
      } else if (action === 'rank-combine') {
        if (!q.order.startsWith('stat-')) q.order = 'stat-5'
        q.plus = q.plus ? '' : q.order === 'stat-6' ? 'stat-5' : 'stat-6'
      } else if (action === 'rank-plus') {
        if (canPair(q.order, target.value)) q.plus = target.value
      } else {
        q.order = target.value
        if (action === 'rank-axis' || !canPair(q.order, q.plus)) q.plus = ''
        if (!q.order.startsWith('stat-')) q.table = false
      }
      fillMain()
      refreshViewURL()
      if (action === 'rank-axis') {
        const current = main.querySelector('th[aria-sort] button')
        current.focus({ preventScroll: true })
        const notes = main.querySelector('.rank-context')
        if (notes.getBoundingClientRect().top < 0) notes.scrollIntoView?.({ block: 'start' })
      }
      break
    }
    case 'rank-csv': {
      const { publisher, order, plus } = queries.rankings
      const rows = rankings(publisher, order, match.scene, plus)
      const suffix = canPair(order, plus) ? metricSlug(order) + '-and-' + metricSlug(plus)
        : order.startsWith('stat-') ? 'ranks' : metricSlug(order)
      downloadCSV(rankCSV(rows, order, plus), 'Versus-Lab-' + publisher + '-' + suffix + '.csv')
      break
    }
    case 'prep':
      if (isChart() && hasOption(prepTimes, target.dataset.prep))
        updateConditions({ ...match.scene, prep: target.dataset.prep })
      break
    case 'change':
      openPicker(target.dataset.side)
      break
    case 'choose':
      choose(c)
      break
    case 'opponent':
      openPicker('second', c)
      break
    case 'shuffle':
      randomPair(page === 'teams' || (page === 'matchups' && isTeam(match.a)) ? teams : roster)
      break
    case 'more-picks': {
      const trio = target.closest('.more-duels').querySelector('.trio')
      const next = Number(target.dataset.set) + 1
      target.dataset.set = next
      trio.innerHTML = morePicks(match.scene, match, next)
      if (trio.getBoundingClientRect().top < 0) {
        trio.querySelector('a').focus({ preventScroll: true })
        trio.closest('.more-duels').scrollIntoView({ block: 'start' })
      }
      break
    }
    case 'scene':
      openDialog('scene', settings(match.scene, isTeam(match.a) && page === 'matchups' ? 'teams' : 'solo'))
      break
    case 'reset-rules':
      event.preventDefault()
      dialog.querySelector('[value="none"]').checked = true
      dialog.querySelector('[value="neutral"]').checked = true
      break
    case 'reset-search':
      updateFilters(target, true)
      break
    case 'shelf': {
      const inPicker = dialog.contains(target)
      const q = inPicker ? picking.query : queries.characters
      const charts = target.value === 'ratings'
      if (charts === (q.charts ?? !inPicker)) break
      q.charts = charts
      if (inPicker) renderChoices()
      else fillMain()
      ;(inPicker ? dialog : main)
        .querySelector('.shelf-switch [aria-pressed="true"]')
        .focus({ preventScroll: true })
      break
    }
    case 'vote':
      if (!pending && !currentResult) readPoll(c.id)
      break
    case 'retry':
    case 'refresh':
      readPoll()
      break
    case 'share':
      share()
      break
  }
})
window.addEventListener('popstate', (event) => {
  showPage(false)
  if (Number.isFinite(event.state?.y)) window.scrollTo(0, event.state.y)
})
window.addEventListener('pageshow', (event) => {
  if (event.persisted) showPage(false)
})
restoreAppearance()
showPage(false)
