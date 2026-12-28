// The modulepreload URL and all its relative imports share the build ID.
// A stale edge can fail to supply a new release. Retry only a failed initial
// import and only once, before the app renders or accepts user input.
const retryKey = 'versus-lab-load-retry'
const marker = document.getElementById('boot')
try {
  await import(document.getElementById('entry').href)
  try {
    sessionStorage.removeItem(retryKey)
  } catch {
    /* session storage is optional */
  }
} catch (error) {
  console.error('Versus Lab could not start.', error)
  if (marker?.isConnected) {
    const heading = marker.querySelector('h1')
    heading.textContent = 'Versus Lab couldn’t load'
    marker.querySelector('p').firstChild.textContent = 'Check your connection and '
    try {
      if (navigator.onLine && !sessionStorage.getItem(retryKey)) {
        sessionStorage.setItem(retryKey, '1')
        heading.textContent = 'Refreshing Versus Lab…'
        setTimeout(() => {
          if (marker.isConnected) location.reload()
        }, 2000)
      }
    } catch {
      /* The reload link works without storage. */
    }
  }
}
