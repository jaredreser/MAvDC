import { bySlug, lookup, roster } from './characters.js'
import { arenas, prepTimes, hasOption } from './scenes.js'
import { matchURL, modalTop } from './ui.js'
import { matchup, featured, result, settings, guide } from './arena.js'
import { library, filters, fillBrowser, picker, profile } from './library.js'

const main = document.querySelector('main')
const dialog = document.querySelector('dialog')
const status = document.querySelector('#status')
let match,
  page,
  currentResult,
  requestId = 0,
  pending,
  controller,
  picking,
  messageTimeout
const queries = { characters: filters(), rankings: filters() }

function fromLocation() {
  const params = new URLSearchParams(location.search)
  const a = bySlug.get(params.get('a')) || lookup.get(1)
  const other = bySlug.get(params.get('b'))
  const b = other && other !== a ? other : lookup.get(a.id === 2 ? 1 : 2)
  const arena = params.get('arena'),
    prep = params.get('prep')
  const scene = {
    arena: hasOption(arenas, arena) ? arena : 'neutral',
    prep: hasOption(prepTimes, prep) ? prep : 'none',
  }
  return { a, b, scene }
}
function announce(message) {
  clearTimeout(messageTimeout)
  status.textContent = message
  messageTimeout = setTimeout(() => {
    status.textContent = ''
  }, 3400)
}
function openDialog(kind, content) {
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
function showPage(scroll = true) {
  closeDialog()
  controller?.abort()
  requestId++
  pending = null
  currentResult = null
  match = fromLocation()
  const view = new URLSearchParams(location.search).get('view')
  page = ['characters', 'rankings'].includes(view) ? view : 'matchups'
  const activeURL = matchURL(match.a, match.b, match.scene)
  for (const link of document.querySelectorAll('[data-page]')) {
    const p = link.dataset.page
    link.href = activeURL + (p === 'matchups' ? '' : '&view=' + p)
    if (p === page) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  }
  document.title =
    (page === 'matchups'
      ? match.a.name + ' vs ' + match.b.name
      : page === 'rankings'
        ? 'Power rankings'
        : 'Characters') + ' · Versus Lab'
  if (page === 'matchups') {
    main.innerHTML = matchup(match) + featured(match.scene)
    readPoll()
  } else {
    const query = queries[page]
    main.innerHTML = library(page === 'rankings', query)
    main.querySelector('input[name="search"]').value = query.search
    fillBrowser(main, query, { ranking: page === 'rankings' })
  }
  if (scroll) moveTop()
}
function navigate(url) {
  const next = new URL(url, location.href)
  if (next.href !== location.href) history.pushState(null, '', next)
  showPage()
}
function setMatch(a, b, scene = match.scene) {
  if (!a || !b || a.id === b.id) return
  navigate(matchURL(a, b, scene))
}
function randomPair() {
  const draw = () => roster[Math.floor(Math.random() * roster.length)]
  let a, b
  do {
    a = draw()
    b = draw()
  } while (a === b || ([match.a, match.b].includes(a) && [match.a, match.b].includes(b)))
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
      body: JSON.stringify({ a: a.id, b: b.id, ...scene, choice }),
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
        ? 'Reopen the matchup with cookies enabled.'
        : choice
          ? 'We couldn’t confirm your vote. Check the ballot before voting again.'
          : 'Couldn’t reach the ballot box. Check your connection and try again.'
    if (choice)
      main.querySelector('[data-action="vote"][data-id="' + choice + '"] span').textContent =
        'Vote ' + lookup.get(choice).name
    info.innerHTML = `<span role="alert">${msg}</span> <button class="text-tool" data-action="retry">Try again</button>`
    setPending(refreshing ? null : 'blocked')
  } finally {
    clearTimeout(progress)
    clearTimeout(timeout)
  }
}

function openPicker(side, first = null) {
  const against = first || (side === 'a' ? match.b : side === 'b' ? match.a : null)
  const heading =
    side === 'first' ? 'Pick a character' : side === 'second' ? 'Choose opponent' : 'Change character'
  const skip = side === 'first' ? [] : side === 'second' ? [first.id] : [match.a.id, match.b.id]
  picking = { side, first, query: filters(), skip }
  openDialog('chooser', picker(heading, picking.query, against))
  fillBrowser(dialog, picking.query, { choosing: true, skip })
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
  const root = dialog.contains(target) ? dialog : main
  const query = root === dialog ? picking.query : queries[page]
  if (reset) {
    Object.assign(query, filters())
    for (const input of root.querySelectorAll('.filters input,.filters select')) {
      if (input.type === 'checkbox') input.checked = false
      else input.value = query[input.name]
    }
    root.querySelector('input[name=search]').focus({ preventScroll: true })
  } else {
    query[target.name] = target.type === 'checkbox' ? target.checked : target.value
  }
  fillBrowser(
    root,
    query,
    root === dialog ? { choosing: true, skip: picking.skip } : { ranking: page === 'rankings' }
  )
}
document.addEventListener('input', (event) => {
  if (event.target.closest('.filters')) updateFilters(event.target)
})
dialog.addEventListener('submit', (event) => {
  if (event.target.id !== 'settings') return
  event.preventDefault()
  const { arena, prep } = Object.fromEntries(new FormData(event.target))
  if (arena === match.scene.arena && prep === match.scene.prep) closeDialog()
  else setMatch(match.a, match.b, { arena, prep })
})

async function share() {
  const { a, b, scene } = match
  const url = new URL(matchURL(a, b, scene), location.href).href
  const title = a.name + ' vs ' + b.name + ' · Versus Lab'
  if (navigator.share) {
    try {
      await navigator.share({ title, text: 'Who would win? ' + a.name + ' or ' + b.name + '?', url })
      return
    } catch (err) {
      if (err.name === 'AbortError') return
    }
  }
  try {
    await navigator.clipboard.writeText(url)
    announce('Matchup link copied.')
  } catch {
    openDialog(
      'share-dialog',
      modalTop('Share matchup') +
        '<div><p>Copy the link to this matchup and its rules.</p><input aria-label="Matchup link" readonly></div>'
    )
    const input = dialog.querySelector('input')
    input.value = url
    input.focus()
    input.select()
  }
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('a[data-page],a[data-duel],[data-action]')
  if (!target) return
  if (target.tagName === 'A') {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    event.preventDefault()
    if (pending !== 'vote') navigate(target.href)
    return
  }
  if (pending === 'vote') return
  const action = target.dataset.action
  const c = lookup.get(Number(target.dataset.id))
  switch (action) {
    case 'close':
      closeDialog()
      break
    case 'guide':
      openDialog('guide', guide())
      break
    case 'start':
      openPicker('first')
      break
    case 'profile':
      openDialog('file', profile(c))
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
      randomPair()
      break
    case 'scene':
      openDialog('scene', settings(match.scene))
      break
    case 'reset-rules':
      event.preventDefault()
      dialog.querySelector('[value="none"]').checked = true
      dialog.querySelector('[value="neutral"]').checked = true
      break
    case 'reset-search':
      updateFilters(target, true)
      break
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
window.addEventListener('popstate', () => showPage())
window.addEventListener('pageshow', (event) => {
  if (event.persisted) showPage(false)
})
showPage(false)
