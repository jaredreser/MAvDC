import { findContender, isTeam } from '../public/teams.js'
import { teamForecast } from './team-predict.js'
import { arenas, prepTimes, hasOption } from '../public/scenes.js'
import { forecast } from './predict.js'

const json = (body, status = 200, headers = {}) =>
  Response.json(body, {
    status,
    headers: { 'cache-control': 'private, no-store', 'x-content-type-options': 'nosniff', ...headers },
  })
const bad = (error, status = 400) => json({ error }, status)
const match = 'first_id = ? AND second_id = ? AND arena = ? AND prep = ?'

function normalize(input, voting) {
  if (!input || typeof input !== 'object') return null
  const { a, b, arena, prep, choice } = input
  const first = findContender(a),
    second = findContender(b)
  if (!first || !second || a === b || isTeam(first) !== isTeam(second)) return null
  if (!hasOption(arenas, arena) || !hasOption(prepTimes, prep)) return null
  if (voting && choice !== a && choice !== b) return null
  return [Math.min(a, b), Math.max(a, b), arena, prep]
}

// Sites supplies the account ID, never a value submitted in the request body.
// A signed-in account takes priority, then a first-party cookie, then a
// random browser key for readers whose browser blocks cookies. Only the
// site-specific digest is written to D1, never the original identifier.
const validGuest = (value) =>
  typeof value === 'string' && /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(value)
async function reader(request, voting, guest) {
  const account = request.headers.get('oai-authenticated-user-id')
  let key,
    headers = {}
  if (account) {
    key = 'account/' + account
  } else {
    const secure = new URL(request.url).protocol === 'https:'
    const name = secure ? '__Host-vlab' : 'vlab-local'
    let id = (request.headers.get('cookie') || '')
      .split(';')
      .map((v) => v.trim())
      .find((x) => x.startsWith(name + '='))
      ?.slice(name.length + 1)
    if (!validGuest(id)) {
      if (voting && !validGuest(guest)) return null
      id = validGuest(guest) ? guest.toLowerCase() : crypto.randomUUID()
      headers['Set-Cookie'] =
        name + '=' + id + '; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax' + (secure ? '; Secure' : '')
    }
    key = 'device/' + id
  }
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('versus-lab/v1/' + key))
  const token = Array.from(new Uint8Array(digest), (n) => n.toString(16).padStart(2, '0')).join('')
  return { token, headers }
}

export async function handlePoll(request, db) {
  const url = new URL(request.url)
  if (request.method !== 'POST') return bad('Use POST for matchup requests.', 405)
  const voting = url.pathname === '/api/vote'
  if (!voting && url.pathname !== '/api/match') return bad('Unknown route.', 404)
  const origin = request.headers.get('Origin')
  if ((origin && origin !== url.origin) || request.headers.get('Sec-Fetch-Site') === 'cross-site') {
    return bad('Open this matchup in Versus Lab first.', 403)
  }
  if (request.headers.get('Content-Type')?.split(';')[0].trim() !== 'application/json')
    return bad('JSON required.', 415)
  if (Number(request.headers.get('Content-Length')) > 1024) return bad('Request too large.', 413)
  let data
  try {
    const raw = await request.text()
    if (raw.length > 1024) return bad('Request too large.', 413)
    data = JSON.parse(raw)
  } catch {
    return bad('Invalid ballot.')
  }
  const params = normalize(data, voting)
  if (!params) return bad('Choose two different characters and valid conditions.')
  const visitor = await reader(request, voting, data.guest)
  if (!visitor) return bad('Open the matchup before casting a vote.', 403)
  const { token, headers } = visitor
  if (!db) return bad('The ballot box is offline. Try again shortly.', 503)
  try {
    const own = db
      .prepare('SELECT choice FROM ballots WHERE ' + match + ' AND voter = ?')
      .bind(...params, token)
    let mine
    if (voting) {
      // Unique key and INSERT DO NOTHING give duplicate submissions and races
      // first-write-wins semantics. Batch the read with the insert for consistency.
      const add = db
        .prepare(
          'INSERT INTO ballots(first_id, second_id, arena, prep, voter, choice) VALUES(?,?,?,?,?,?) ON CONFLICT DO NOTHING'
        )
        .bind(...params, token, data.choice)
      const [, read] = await db.batch([add, own])
      mine = read.results[0]
    } else {
      mine = await own.first()
    }
    // This gate precedes BOTH the totals query and inference. Pre-vote requests
    // have exactly the same body whether there are zero or thousands of ballots.
    if (!mine) {
      if (voting) return bad('Vote not recorded. Please try again.', 503)
      return json({ voted: false }, 200, headers)
    }
    const [left, right, arena, prep] = params
    const totals = await db
      .prepare('SELECT choice, COUNT(*) AS votes FROM ballots WHERE ' + match + ' GROUP BY choice')
      .bind(...params)
      .all()
    const counts = { [left]: 0, [right]: 0 }
    for (const row of totals.results) counts[row.choice] = row.votes
    // Readers see everyone else's opinion separately from their own vote.
    counts[mine.choice] = Math.max(0, counts[mine.choice] - 1)
    const predict = isTeam(findContender(left)) ? teamForecast : forecast
    const ai = predict(findContender(left), findContender(right), { arena, prep })
    return json({ voted: true, choice: mine.choice, others: counts, ai }, 200, headers)
  } catch {
    return bad('The ballot box could not be reached. Please try again.', 503)
  }
}
