# Versus Lab

A scenario-aware pairwise inference system with a transactional voting API and a responsive comparison interface.

Two inputs, a setting and a preparation window define a poll. Each reader commits a choice before the server discloses the other votes and the model's assessment. Changing the order of the two inputs preserves the poll. Changing the conditions creates a different one.

## Run locally

Use Node.js 24 or newer. The project uses the platform APIs and has no third-party runtime dependencies.

```sh
npm run dev
```

Open the URL printed by the development server. Local ballots persist in the ignored `.sites-runtime/development.sqlite` database. The server listens on loopback by default. To choose another port, run `npm run dev -- --port 4100`.

## Verify a release

```sh
npm run verify
```

This runs the tests, produces a self-contained ES module and validates its public routes, assets and two independent readers against an in-memory database. The tests cover all 293,760 individual matchups and 1,710 team matchups across nine scenarios in both directions. The ranking tests recompute each league from the prediction functions and compare every row with the shipped totals.

| Command               | Purpose                                                                               |
| --------------------- | ------------------------------------------------------------------------------------- |
| `npm test`            | Validate the catalog, ranking order, forecasts, poll boundaries and persistence rules |
| `npm run fit`         | Refit editorial judgments and regenerate the standings                         |
| `npm run standings` | Regenerate standings after changing matchup rules or lineups |
| `npm run build`       | Package the Worker, D1 migration and embedded assets under `dist/`                    |
| `npm run check:build` | Validate the built module and compare every asset to the source bytes                 |

## Face quiz

Open `/?view=quiz` or select **Face quiz** in the masthead. Each round deals ten portraits with five from each publisher. A question offers one correct answer, two related roster names and a name invented for this quiz. Pick with the mouse, tap or focus a choice and press A through D. The first guess locks the question. The recap links to the ten profile pages.

- The link from **Share round** carries a six-character series ID and a round number. These determine the faces, distractors and answer order. Guesses stay in tab-scoped session storage when it is available. Playing and scoring require no account, database access or ballot requests.
- **Play again** advances through the series. The first 25 rounds show 250 different portraits. Round 26 includes the remaining six. The two eras of Carol Danvers are identified by her name and appear in different rounds.
- Public portrait IDs map to `/faces/{id}.avif` in the quiz. This keeps the answer out of image filenames in the interface. Descriptions for screen readers cover only visible details. The answer logic runs in the browser and is intended for casual play.
- The quiz tests cover roster reach, name collisions, deterministic sharing, answer locking, persistence and scoring. The release check compares all 256 numbered portrait responses to the original files.

## Browse profiles and rankings

The homepage opens with Superman and Hulk. An explicit link with `a` and `b` selects a different matchup. The first three featured counterparts always follow the order in `public/counterparts.js`.

The separate publisher charts live at `/?view=rankings&publisher=marvel` and `/?view=rankings&publisher=dc`. Each entry faces the other 127 in its own field. Rank is one plus the number of competitors with more predicted wins. A tie shares a place. The movement column compares a prepared entry to its rank with no preparation at the same location. Filtering by name or role leaves the denominator and the rank unchanged.

- `arena` accepts `neutral`, `city` or `ocean`. Both sides get the same window of preparation, set by `prep=none`, `week` or `year`. The default is an unexpected encounter on neutral ground.
- `by` accepts `wins`, `editorial`, `strength`, `speed`, `durability`, `power`, `combat-skill`, `intelligence` or `agility`. Speed covers movement and reaction time. Agility concerns balance, evasion and changing direction. Ability and editorial values are fixed across scenarios.
- `/?view=teams` uses a separate 20-entry league. The two publishers contribute ten fixed lineups each. These four-person selections draw on multiple comic eras. Every lineup faces all 19 others. Search by team, member or alias. Change the ballot ID if changing the members.
- `/?view=counterparts` pairs 56 cross-publisher matchups. Five have a documented creative connection. The others are editorial comparisons based on abilities, roles or themes. Named sources are linked in the cards. Both sides have specific arguments that are revealed only after voting.
- `/?view=characters` is an unranked gallery. The **Abilities** view pairs each portrait with seven color-coded ratings. **Portraits** switches to a compact grid without clearing the filters. The opponent picker defaults to the compact view. No combined editorial list is stored in this repository or served by the site. Aggregate win totals in `public/standings.js` are indexed by stable numeric ID and computed independently within each league.

Numbers identify a particular portrayal and stay fixed across changes to the rankings. The catalog includes two periods of Carol Danvers’s career, for example. Each rating and rank is an editorial judgment about the version shown. Links point to publisher pages, issue summaries and reference works about that version. Reading dates in parentheses generally identify the series, which can predate the specific issue.

## How a verdict works

1. **Pairwise prior.** In `scripts/fit.mjs`, each publisher has a separate list of 128. Its editorial ranks fall into ten broad bands. The fit uses those bands to set 32,640 pairwise preferences. In the same band, two characters from different publishers start even. Characters from the same publisher get a small adjustment for the distance between their ranks. A regularized Bradley–Terry fit estimates a log strength per entry. These are opinions about the capabilities of specific portrayals. The fit has no empirical accuracy claim.
2. **Directional adjustments.** The server evaluates one side against the other in both directions. Counters, equipment, terrain and preparation change the margin. This allows asymmetric advantages that a single global score cannot represent. The seven ratings also support direct comparisons. Agility can give an advantage in a close exchange even when straight-line speed is similar.
3. **Team forecasts.** For each lineup pair the model evaluates 16 signed individual margins in the same conditions. A hyperbolic tangent bounds the effect of any one mismatch. It blends the mean with the best assignment for each side, testing all 24 permutations. The best pairings carry 20% of the initial score in a surprise fight, 35% after a week of preparation and 45% after a year. The remainder comes from all 16 matchups. Teamwork bonuses, such as shielding a ranged attacker, are added afterward. Each lineup page shows how many of the 76 opposing fighters each member is favored against, along with the team record and narrow wins for all three prep times. Each team win counts once. Only a voter sees which side led each part of a specific team matchup.
4. **Explanation.** The server returns a qualitative margin, a rationale and a possible counter. Selected pairs also have a reading note about an encounter or shared story. The forecasts use a saved model and authored explanations. There is no live LLM call, external inference service or API key.
5. **Independent ballots.** The forecast never reads fan counts. The percentages shown after voting exclude the reader’s own ballot, so the first voter sees an empty tally. There are no seed votes.

## Data boundaries

Both endpoints accept same-origin JSON POSTs. The IDs must represent two distinct individuals or two distinct teams. Mixed contests are rejected. A request to `/api/match` contains numeric `a` and `b` IDs and the enumerated `arena` and `prep`. The response for a new reader is exactly `{"voted":false}`. A POST to `/api/vote` adds `choice`, which must be one of those IDs. The unique key on sorted IDs, conditions and voter digest prevents duplicates. The first successful submission wins a race.

On Sites, the server uses the trusted, site-scoped account header when available. Visitors can vote without signing in. Guests receive a random first-party HTTP-only cookie. If cookies are blocked, the client uses a local random browser key sent only in the JSON field `guest`. If both stores are unavailable, the key lasts for this tab’s current session. A digest of the site identity or random identifier is kept in the database alongside the choice. No names, email addresses or IP addresses are saved by the app. Anonymous votes are browser-based. Clearing site data or using another browser can create another anonymous identity, so the poll is intended for recreation.

The matchup share URL contains only the two public slugs and conditions. The API withholds the model result and crowd data on an unvoted request. The underlying model code is inspectable in the repository.

## Architecture

- `public/` contains the interface, 256 illustrated profiles, a three-color palette and seven ratings per profile and the responsive art. The original 36 are available as a gallery filter. Each portrayal has a short biography, powers, a suggested issue and a reference link.
- `worker/` holds the API, the prediction logic, reading notes and fitted weights. Only the allowlisted public assets are served by the Worker.
- `drizzle/` holds the schema migration. The hosted runtime expects a D1 binding named `DB`. Sites applies migrations on deployment. Other Worker hosts need to apply the migration before serving requests and provide the same binding. Only trust the identity header behind a platform that strips client-supplied copies.
- `scripts/` contains the build, validation and local SQLite adapter. The local server strips all hosted identity headers.

This is an independent fan project. The illustrations are AI-generated interpretations. Character names, designs and marks belong to their respective owners. This repository does not confer rights to third-party material. Font license texts accompany the webfonts in `public/fonts/`.
