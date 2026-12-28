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

This runs the tests, produces a self-contained ES module and validates its public routes, assets and two independent readers against an in-memory database. The tests cover all 25,650 pair and scenario combinations in both directions.

| Command               | Purpose                                                                               |
| --------------------- | ------------------------------------------------------------------------------------- |
| `npm test`            | Validate the catalog, ranking order, forecasts, poll boundaries and persistence rules |
| `npm run fit`         | Refit the editorial model after changing its source judgments                         |
| `npm run build`       | Package the Worker, D1 migration and embedded assets under `dist/`                    |
| `npm run check:build` | Validate the built module and compare every asset to the source bytes                 |

## How a verdict works

1. **Pairwise prior.** In `scripts/fit.mjs`, AI-authored editorial tiers provide a preference target for each unordered pair. A regularized Bradley–Terry fit estimates a log strength per entry. These are opinions about the capabilities of specific portrayals. The fit has no empirical accuracy claim.
2. **Directional adjustments.** The server evaluates one side against the other in both directions. Counters, equipment, terrain and preparation change the margin. This allows asymmetric advantages that a single global score cannot represent. The six ability ratings are a separate way to compare profiles.
3. **Explanation.** The server returns a qualitative margin, a rationale and a possible counter. Selected pairs also have a published encounter or the two historical list positions. The forecasts use a saved model and authored explanations. There is no live LLM call, external inference service or API key.
4. **Independent ballots.** The forecast never reads fan counts. The percentages shown after voting exclude the reader’s own ballot, so the first voter sees an empty tally. There are no seed votes.

## Data boundaries

Both endpoints accept same-origin JSON POSTs. A request to `/api/match` contains numeric `a` and `b` IDs and the enumerated `arena` and `prep`. The response for a new reader is exactly `{"voted":false}`. A POST to `/api/vote` adds `choice`, which must be one of those IDs. The unique key on sorted IDs, conditions and voter digest prevents duplicates. The first successful submission wins a race.

On Sites, the server uses the trusted, site-scoped account header when available. Guests receive a random first-party HTTP-only cookie. A digest of the site identity or random identifier is kept in the database alongside the choice. No names, email addresses or IP addresses are saved by the app. Anonymous votes are browser-based. Clearing cookies or using another browser can create another anonymous identity, so the poll is intended for recreation.

The share URL contains only the two public slugs and conditions. The API withholds the model result and crowd data on an unvoted request. The underlying model code is inspectable in the repository.

## Architecture

- `public/` contains the interface, 76 illustrated profiles, six ratings per profile and the responsive art. The original set of 36 can be filtered or read in its initial order.
- `worker/` holds the API, the prediction logic, reading notes and fitted weights. Only the allowlisted public assets are served by the Worker.
- `drizzle/` holds the schema migration. The hosted runtime expects a D1 binding named `DB`. Sites applies migrations on deployment. Other Worker hosts need to apply the migration before serving requests and provide the same binding. Only trust the identity header behind a platform that strips client-supplied copies.
- `scripts/` contains the build, validation and local SQLite adapter. The local server strips all hosted identity headers.

This is an independent fan project. The illustrations are AI-generated interpretations. Character names, designs and marks belong to their respective owners. This repository does not confer rights to third-party material. Font license texts accompany the webfonts in `public/fonts/`.
