import { matchURL, sticker } from './ui.js'
import { isTeam } from './teams.js'
import { pairFor } from './counterparts.js'

export function publisherLinks(a, b, scene) {
  const series = [...new Set([a.publisher, b.publisher])]
  const path = matchURL(a, b, scene)
  const links = isTeam(a)
    ? `<a class="text-tool" data-duel href="${path}&amp;view=teams">All team rankings</a>`
    : series
        .map(
          (p) =>
            `<a class="text-tool" data-duel href="${path}&amp;view=rankings&amp;publisher=${p.toLowerCase()}">${p} rankings</a>`
        )
        .join('')
  return `<aside class="chart-jump">
    ${sticker('trophy')}${links}
    ${pairFor(a, b) ? `<a class="text-tool" data-duel href="${path}&amp;view=counterparts">More counterparts</a>` : ''}
  </aside>`
}
