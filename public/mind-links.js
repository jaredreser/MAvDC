// The directory leads with the most familiar faces. This is a reading order,
// separate from both the intelligence lists and the combat charts.
export const mindOrder = [
  11, 26, 1, 257, 351, 228, 279, 282, 44, 43, 16, 353, 8, 13, 230, 20, 311, 380, 166, 66, 193, 280, 37, 291,
  338,
]

// A small lookup for character files, so the full index loads only with Psychology.
export const indexedIds = new Set([
  1, 4, 5, 8, 11, 13, 19, 20, 21, 22, 26, 28, 32, 34, 37, 40, 42, 43, 44, 45, 48, 66, 76, 129, 130, 135, 158,
  160, 167, 176, 191, 201, 210, 215, 228, 231, 248, 251, 254, 257, 261, 269, 271, 272, 273, 279, 282, 284, 285,
  286, 291, 292, 294, 310, 314, 315, 318, 320, 327, 338, 344, 349, 353, 357, 363, 367, 387, 394, 398,
])

export function mindURL(scene, options = {}) {
  const q = new URLSearchParams({ view: 'psychology' })
  for (const [key, value] of Object.entries(options)) if (value) q.set(key, value)
  if (scene?.arena && scene.arena !== 'neutral') q.set('arena', scene.arena)
  if (scene?.prep && scene.prep !== 'none') q.set('prep', scene.prep)
  return '/?' + q
}
