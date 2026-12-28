import { matchURL, sticker } from './ui.js'

// Both links lead to publisher-specific charts, even after a crossover vote.
export function publisherLinks(a, b, scene) {
  const series = [...new Set([a.publisher, b.publisher])]
  return `<aside class="chart-jump">
    ${sticker('trophy')}<h3>Power rankings</h3>
    ${series.map((p) => `<a class="text-tool" data-duel href="${matchURL(a, b, scene)}&amp;view=rankings&amp;publisher=${p.toLowerCase()}">${p} Top 100</a>`).join('')}
  </aside>`
}
