// The display choice belongs to the reader. It never enters a poll or a shared URL.
const storageKey = 'versus-lab/appearance'
const editions = [
  { id: 'blueprint', name: 'Blueprint', logo: '/art/scoreboard.webp', width: 750, height: 174 },
  { id: 'analytics', name: 'White analytics', logo: '/art/themes/analytics-logo.avif', width: 960, height: 108 },
  { id: 'city', name: 'Comic city', logo: '/art/themes/city-logo.avif', width: 600, height: 200 },
]
let selected = 0
const following = () => (selected + 1) % editions.length

function renderAppearance() {
  const { id, logo, width, height } = editions[selected]
  document.documentElement.dataset.theme = id
  const hint = 'Switch to ' + editions[following()].name + ' and show a random matchup'
  for (const link of document.querySelectorAll('.home, .seal')) {
    const image = link.querySelector('img')
    image.width = width
    image.height = height
    if (image.getAttribute('src') !== logo) image.src = logo
    link.title = hint
    link.setAttribute('aria-label', 'Versus Lab home. ' + hint)
  }
}

export function restoreAppearance() {
  let saved
  try {
    saved = localStorage.getItem(storageKey)
  } catch {
    // The logo still works when storage is disabled.
  }
  selected = Math.max(0, editions.findIndex((theme) => theme.id === saved))
  renderAppearance()
}

export function cycleAppearance() {
  selected = following()
  renderAppearance()
  try {
    localStorage.setItem(storageKey, editions[selected].id)
  } catch {
    // Keep this choice until the page is reloaded.
  }
}

export function versusMark() {
  const src = editions[selected].id === 'city' ? '/art/themes/burst.avif' : '/art/vs.webp?v=6'
  return '<img class="versus" width="370" height="370" alt="versus" src="' + src + '">'
}
