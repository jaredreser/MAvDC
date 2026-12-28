import { test } from 'node:test'
import assert from 'node:assert/strict'
import { lookup } from '../public/characters.js'
import { roster, cast, deal, lineup, nextDeal, parseDeal, quizName, roundSize } from '../public/quiz-deck.js'
import { faceDescriptions } from '../public/quiz-descriptions.js'
import {
  advance,
  followingRound,
  freshRound,
  guess,
  quizMarkup,
  quizURL,
  restoreRound,
  score,
} from '../public/quiz.js'
import { head } from '../public/ui.js'
import { profile } from '../public/library.js'

const sample = 'jjebsm-1'
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const decoys = cast.flatMap(([, invented]) => invented)
const names = new Set(roster.map(quizName))
const allNames = new Set([...lookup.values()].flatMap((c) => [c.name, c.identity, ...(c.aliases || [])]).map(normalize))
const aliases = (c) => new Set([c.name, c.identity, ...(c.aliases || [])].map(normalize))

test('every portrait has decoys, descriptive alt text and a safe, distinct answer', () => {
  assert.equal(roster.length, 256)
  assert.equal(Object.keys(faceDescriptions).length, roster.length)
  assert.equal(new Set(Object.values(faceDescriptions)).size, roster.length)
  assert.ok(decoys.length >= roster.length)
  assert.equal(new Set(decoys.map(normalize)).size, decoys.length)
  for (const madeUp of decoys) {
    assert.ok(!allNames.has(normalize(madeUp)), madeUp)
    assert.doesNotMatch(madeUp, /[<>"&]/)
  }
  const ids = new Set(cast.flatMap(([group]) => group))
  assert.deepEqual(ids, new Set(roster.map((c) => c.id)))
  for (const c of roster) {
    const description = faceDescriptions[c.id]
    assert.ok(description.length >= 32, c.name)
    assert.doesNotMatch(description, /[<>"&]/)
    assert.ok(!description.toLowerCase().includes(quizName(c).toLowerCase()), c.name)
  }
})

test('share codes reproduce both questions and choices, a full series covers the roster', () => {
  for (const series of ['aaaaaa', 'zzzzzz', '000000', 'jjebsm', 'bravo1', 'q9z20g']) {
    let code = series + '-1'
    const seen = new Set()
    for (let number = 1; number <= 26; number++) {
      assert.equal(code, series + '-' + number)
      const cards = deal(code)
      assert.deepEqual([0, 1, 2, 3].map((n) => cards.filter((q) => q.key === n).length).sort(), [2, 2, 3, 3])
      assert.deepEqual(deal(code), cards)
      assert.equal(cards.length, 10)
      assert.equal(cards.filter((q) => q.c.publisher === 'Marvel').length, 5)
      assert.equal(cards.filter((q) => q.c.publisher === 'DC').length, 5)
      assert.equal(new Set(cards.map(({ c }) => c.id)).size, 10)
      assert.equal(new Set(cards.flatMap((q) => q.choices)).size, 40)
      for (const { c, choices, key, invented } of cards) {
        if (number <= 25) assert.ok(!seen.has(c.id))
        seen.add(c.id)
        assert.equal(choices.length, 4)
        assert.equal(choices[key], quizName(c))
        assert.ok(decoys.includes(invented))
        assert.deepEqual(
          choices.filter((s) => !names.has(s)),
          [invented]
        )
        for (const choice of choices) {
          if (choice === invented || choice === quizName(c)) continue
          const peer = roster.find((other) => quizName(other) === choice)
          assert.equal(peer.publisher, c.publisher)
          assert.ok(aliases(c).isDisjointFrom(aliases(peer)), c.name + ' and ' + peer.name)
        }
      }
      code = nextDeal(code)
    }
    assert.deepEqual(seen, new Set(roster.map((c) => c.id)))
    assert.equal(parseDeal(code).hand, 0)
  }
})

test('a face stays anonymous until the first guess, then locks and identifies the invented name', () => {
  const round = freshRound(sample)
  assert.equal(advance(round), false)
  for (const choice of [-2, 4, 2.5, null, undefined, '1', NaN]) assert.equal(guess(round, choice), false)
  assert.equal(score(round), 0)
  for (let i = 0; i < roundSize; i++) {
    const { c, choices, key, invented } = round.cards[i]
    const before = quizMarkup(round)
    assert.ok(before.includes('src="/faces/' + c.id + '.avif?v=6"'))
    assert.doesNotMatch(
      before,
      /\/portraits\/|data-id=|quiz-feedback|quiz-next|Correct name|disabled|undefined/
    )
    assert.equal((before.match(/data-choice=/g) || []).length, 4)
    assert.ok(choices.every((choice) => before.includes(choice)))
    const pick = i % 2 ? choices.indexOf(invented) : key
    assert.equal(guess(round, pick), true)
    assert.equal(guess(round, key), false)
    const after = quizMarkup(round)
    assert.equal((after.match(/\bdisabled\b/g) || []).length, 4)
    assert.ok(after.includes('data-id="' + c.id + '"'))
    assert.ok(after.includes('We made up <strong>' + invented + '</strong>'))
    assert.ok(after.includes(i % 2 ? 'Missed!' : 'Correct!'))
    assert.equal(score(round), Math.ceil((i + 1) / 2))
    assert.equal(advance(round), true)
    assert.equal(advance(round), false)
  }
  assert.equal(guess(round, 0), false)
  const end = quizMarkup(round)
  assert.match(end, /5\/10/)
  assert.equal((end.match(/data-action="profile"/g) || []).length, 10)
  assert.equal((end.match(/You picked/g) || []).length, 5)
  assert.match(end, /Play again/)
  // The summary uses the same cached URL for all ten pictures.
  assert.doesNotMatch(end, /\/portraits\//)
  for (const { c } of round.cards) assert.ok(end.includes(`src="/faces/${c.id}.avif?v=6"`))
  assert.doesNotMatch(end, /quiz-guess|undefined/)
  const next = followingRound(round)
  assert.equal(next.code, 'jjebsm-2')
  assert.equal(score(next), 0)
  assert.deepEqual(next.picks, [])
  assert.ok(!next.cards.some((q) => round.cards.some((x) => x.c === q.c)))
})

test('links contain no score. Invalid progress and URL input never become markup', () => {
  const round = freshRound(sample)
  for (const card of round.cards) {
    guess(round, card.key)
    assert.deepEqual(restoreRound(null, { ...round, cards: ['tampered'], score: 44 }), round)
    advance(round)
    assert.deepEqual(restoreRound(sample, round), round)
  }
  assert.match(quizMarkup(round), /Perfect round!.*10\/10/)
  assert.equal(quizURL(round.code), '/?view=quiz&round=jjebsm-1')
  assert.deepEqual(restoreRound('abcdef-3', round), freshRound('abcdef-3'))
  assert.deepEqual(restoreRound(sample, null), freshRound(sample))
  for (const bad of [
    '',
    'xxxxxx-0',
    'xx-1',
    'abcdef-27',
    'abcdef-09',
    'ZZZZZZ-1',
    '<img onerror=x>',
    null,
    43,
    {},
  ]) {
    assert.equal(parseDeal(bad), null)
    assert.equal(quizURL(bad), '/?view=quiz')
    assert.throws(() => lineup(bad))
  }
  for (const saved of [
    { at: -1, picks: [] },
    { at: 1, picks: [] },
    { at: 0, picks: ['2'] },
    { at: 0, picks: [4] },
    { at: 0, picks: [-1] },
    { at: 10, picks: Array(11).fill(1) },
    { at: 0, picks: [1, 2] },
    { at: 1, picks: 'hack' },
    { at: 0, picks: null },
  ]) {
    assert.deepEqual(restoreRound(sample, { code: sample, ...saved }), freshRound(sample))
  }
})

test('the showcase round includes all four revised portraits on the same identities', () => {
  const requested = [
    [86, /little boy/],
    [125, /tusks/],
    [128, /horse-like muzzle/],
    [140, /mechanical praying mantis/],
  ]
  const ids = lineup(sample).map((c) => c.id)
  for (const [id, description] of requested) {
    assert.ok(ids.includes(id))
    assert.match(faceDescriptions[id], description)
    assert.ok(head(lookup.get(id)).includes('.avif?v=' + (id === 86 ? 4 : 6)))
  }
  assert.match(profile(lookup.get(86)), /Pictured as a child.*future adult self/)
})
