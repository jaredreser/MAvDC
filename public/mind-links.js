// The directory leads with the most familiar faces. This is a reading order,
// separate from both the intelligence lists and the combat charts.
export const mindOrder = [
  11, 26, 1, 257, 351, 228, 279, 282, 44, 43, 16, 353, 8, 13, 230, 20, 311, 380, 166, 66, 193, 280, 37, 291,
  338,
]

export function mindURL(scene, options = {}) {
  const q = new URLSearchParams({ view: 'psychology' })
  for (const [key, value] of Object.entries(options)) if (value) q.set(key, value)
  if (scene?.arena && scene.arena !== 'neutral') q.set('arena', scene.arena)
  if (scene?.prep && scene.prep !== 'none') q.set('prep', scene.prep)
  return '/?' + q
}
