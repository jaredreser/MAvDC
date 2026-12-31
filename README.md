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

This runs the tests, produces a self-contained ES module and validates its public routes, assets and two independent readers against an in-memory database. The tests cover all 718,200 character and 7,020 team comparisons, spanning nine scenarios for each pair in both directions. The ranking tests recompute each league from the prediction functions and compare every row with the shipped totals.

| Command               | Purpose                                                                               |
| --------------------- | ------------------------------------------------------------------------------------- |
| `npm test`            | Validate the catalog, ranking order, forecasts, poll boundaries and persistence rules |
| `npm run fit`         | Refit editorial judgments and regenerate the standings                         |
| `npm run standings` | Regenerate standings after changing matchup rules or lineups |
| `npm run build`       | Package the Worker, D1 migration and embedded assets under `dist/`                    |
| `npm run check:build` | Validate the built module and compare every asset to the source bytes                 |

## Battle History

Open **Battle History** in the top bar or visit `/?view=history`. The archive covers 100 encounters, split between 50 crossovers and 25 fights within each publisher. It loads separately from the voting interface. Reading a published result never casts a vote, changes a ranking or reveals the forecast.

| View | Example |
| --- | --- |
| Crossovers, oldest first | `/?view=history&series=cross&order=oldest` |
| The 11 bouts in the 1996 tournament | `/?view=history&series=1996` |
| The five reader decisions | `/?view=history&series=1996&outcome=readers` |
| A single fight and other meetings | `/?view=history&fight=superman-hulk-1996` |

The card gives the on-sale year, issue or one-shot, fighters, outcome and finish. **Sources** links to publication records, publisher retrospectives, interviews and recaps. We count each encounter separately. A win can mean a knockout, a pin, a retreat or achieving a stated objective. A draw means a tie. An interruption, truce or unclear ending goes under **No decision**. Only the eleven tournament fights count toward the 1996 score.

[Battle records](public/battle-data.js) use stable slugs. The version table identifies the person in the issue when the roster uses another name or costume. [Battle History](public/history.js) handles the filters, search and individual links. [Post-vote notes](worker/encounters.js) can point to a record by slug. Search text stays in the tab’s history. A shared link identifies the fight and leaves out the reader’s search and ballot.

## Minds of the Multiverse

Select **Psychology** in the masthead or open `/?view=psychology` to see **DSM & traits** grouped by trait. Switch to **Profiles** to search the 25 profiles by name, identity, topic or trait. Open a profile and use **Compare with** to read two profiles side by side. Each profile links to its sources. **Share** preserves the current list, comparison or chart.

| View | Example |
| --- | --- |
| Profile directory | `/?view=psychology&section=profiles` |
| Two profiles | `/?view=psychology&profile=mister-fantastic&compare=the-maker` |
| A top 25 with the DC filter | `/?view=psychology&section=intelligence&by=deduction&publisher=dc` |
| Conditions and traits grouped by trait | `/?view=psychology&section=dsm` |
| Alphabetical character index | `/?view=psychology&section=dsm&layout=characters` |
| Text-only entry | `/?view=psychology&section=dsm&character=starman` |
| One character across lists | `/?view=psychology&section=dsm&character=green-goblin` |
| Two lists together | `/?view=psychology&section=dsm&topic=psychopathy&also=narcissism` |
| DC entries mentioned in print | `/?view=psychology&section=dsm&publisher=dc&basis=named` |

The twelve intelligence lists each select 25 characters from the entire roster. The order is an editorial reading of a specific skill. A publisher filter keeps the original places. The CSV includes all 300 placements and explanations. Selecting a ranked portrait opens a file with links to that character’s other placements. The intelligence lists are independent of the publisher ability rankings, ballot database and fight model.

Edit the ordered ID and explanation pairs in [mind-rankings.js](public/mind-rankings.js). Each list explains the skill, the choice for first place and the reasons for each ranking. The source links provide further reading. The psychology modules load on demand.

[Profiles](public/mind-profiles.js) and their [further reading](public/mind-references.js) use stable roster IDs. The [conditions index](public/mind-conditions.js) includes 109 entries for 76 characters across 14 DSM-5-TR topics and three separate behavioral lists. The app counts distinct people per list. A name on multiple lists can refer to different portrayals. The counts describe our selections. They don’t estimate prevalence, measure severity or affect combat predictions.

**By trait** shows every list with its members in alphabetical order. **By character** shows each person once with all their lists. Search either view by name, identity or topic. Open **Why & sources** on a list and pick a second list under **Also listed under** to see who appears on both. Publisher and source filters apply to both lists. Share links keep the view and filters and omit search text.

Each entry identifies the portrayal and the basis for including it. `named` means a book or publisher mentions the condition or symptom, including tentative suggestions. `creator` covers an author or editor’s comments. `reading` marks editorial interpretation. Include a reference for each entry and a clinical background link for each topic. Keep alternate versions explicit. Add characters outside the fight roster to `guests` in that module and use their slug as the entry ID. Their names link to the same source notes as everyone else’s, with no portrait or matchup page. Keep only the numeric IDs of roster members in `indexedIds` in [mind-links.js](public/mind-links.js). The full CSV has a row per entry, including the supporting links.

## Face quiz

Open `/?view=quiz` or select **Face quiz** in the masthead. The original deck stays fixed at 256 to preserve shared rounds and saved answers. Each round deals ten portraits with five from each publisher. A question offers one correct answer, two related roster names and a name invented for this quiz. Pick with the mouse, tap or focus a choice and press A through D. The first guess locks the question. The recap links to the ten profile pages.

- The link from **Share round** carries a six-character series ID and a round number. These determine the faces, distractors and answer order. Guesses stay in tab-scoped session storage when it is available. Playing and scoring require no account, database access or ballot requests.
- **Play again** advances through the series. The first 25 rounds show 250 different portraits. Round 26 includes the remaining six. The two eras of Carol Danvers are identified by her name and appear in different rounds.
- Public portrait IDs map to `/faces/{id}.avif` in the quiz. This keeps the answer out of image filenames in the interface. Descriptions for screen readers cover only visible details. The answer logic runs in the browser and is intended for casual play.
- The quiz tests cover roster reach, name collisions, deterministic sharing, answer locking, persistence and scoring. The release check compares all 400 numbered portrait responses to the original files.

## Browse profiles and rankings

A fresh visit to `/` opens Superman versus Hulk on neutral ground without preparation. The Versus Lab logo draws a new character matchup and cycles through Blueprint, White analytics and Comic city. The browser remembers the theme when local storage is available. **Matchups** draws a new character pair and keeps the current theme. The red die stays in team mode during a team battle. All three controls keep the current arena and preparation settings. A shared link with `a` and `b` opens that exact fight in the reader’s preferred theme.

On the homepage, the navy **Name That Face** strip separates the three comic counterparts from the featured covers. The **Character rankings** strip sits between **More matchups** and **Team battles**. Its two links open the popularity lists for [Marvel](https://versus-lab.scalykiwi8.chatgpt.site/?view=rankings&publisher=marvel&by=popularity) and [DC](https://versus-lab.scalykiwi8.chatgpt.site/?view=rankings&publisher=dc&by=popularity). **Show three more** skips the active matchup in either order. The full counterpart index keeps its own order.

Both sides’ ratings and their unweighted sums stay visible before and after the vote. Each character has seven grades for a total of up to 70. Each team has six grades for a total of up to 60. Scenario weights and counters apply to the forecast separately.

After voting, **Our pick** shows who the model favors and why. Both sides’ paths to victory are visible, with a compact summary of other votes underneath. Select either portrait, your pick, our pick or a name in the vote summary to open a profile without leaving the verdict. Use **Change** under either side to choose a replacement.

The question mark opens the illustrated field guide. The [origin comic](https://versus-lab.scalykiwi8.chatgpt.site/?view=story) tells the story of how Jared Reser and Andrew Blackman collected their data across the multiverse in 2015. The 32 panel records in `public/comic-pages.js` supply both the speech balloons and the readable transcript. The [print edition](editions/Versus-Lab-Issue-1.pdf) is separate from the Worker bundle.

The separate publisher charts live at `/?view=rankings&publisher=marvel` and `/?view=rankings&publisher=dc`. In **Match wins**, each entry faces the other 199 in its own field. Rank is one plus the number of competitors with more predicted wins. Equal win counts or equal attribute totals share a place on those charts. Movement compares a prepared entry to its rank with no preparation at the same location. Filtering by name or role leaves the denominator and the rank unchanged.

**All 7 ranks** opens the [Marvel table](https://versus-lab.scalykiwi8.chatgpt.site/?view=rankings&publisher=marvel&by=intelligence&layout=table) or [DC table](https://versus-lab.scalykiwi8.chatgpt.site/?view=rankings&publisher=dc&by=intelligence&layout=table). Select a column to sort or download the full publisher’s CSV in that order. Each of the 14 ability charts uses every place from 1 through 200 exactly once. A character’s grade out of 10 can match a neighbor’s, but each has a distinct place. Select a rank on a profile to jump to that row in the individual chart.

**Combine two** opens a second row of ability buttons. Pick one in each row. For [Intelligence + Agility](https://versus-lab.scalykiwi8.chatgpt.site/?view=rankings&publisher=marvel&by=intelligence&plus=agility), Black Panther’s #31 and #16 give a sum of 47. On the DC chart, Ozymandias leads with #16 and #11, a sum of 27. The lowest sum ranks first. Equal sums favor the more balanced pair, then the higher editorial placement if the two places are reversed. The browser computes 200 sums and sorts them. Switching the order of the abilities leaves all ranks unchanged. The share URL preserves both options and the CSV includes each combined place and sum.

**Popularity** estimates fan interest in each portrayal using reader polls, long-term readership and reach through adaptations. Sources and editorial choices are in the chart notes. Coverage is uneven, especially for lesser-known characters. The [two ordered lists](public/popularity.js) use stable IDs and never feed into predicted outcomes or fan ballots. Each profile links to its entry. **A–Z** orders the names on the cards, ignoring case and punctuation. Both views offer a CSV with popularity and all seven ability ranks.

- `arena` accepts `neutral`, `city` or `ocean`. Both sides get the same window of preparation, set by `prep=none`, `week` or `year`. The default is an unexpected encounter on neutral ground.
- `by` accepts `wins`, `popularity`, `alphabetical`, `attribute-total`, `editorial`, `strength`, `speed`, `durability`, `power`, `combat-skill`, `intelligence` or `agility`. Speed covers movement and reaction time. Agility concerns balance, evasion and changing direction. Attribute totals, individual grades and editorial values are fixed across scenarios.
- `plus` accepts a different ability when `by` is an ability. The chart ignores duplicates, other metrics and unknown values.
- Add `&layout=table` to any ability chart for the sortable table. A fragment like `#rank-292` selects a character by stable ID.
- `/?view=teams` ranks 40 teams, 20 from each publisher. The default order uses whole-team power. Add `&by=wins` for projected match records against all 39 rivals. Search roster notes and aliases or filter by publisher while retaining overall team ranks. A link such as `/?view=teams&team=quintessence` opens the profile and sources.
- `/?view=counterparts` features 100 cross-publisher matchups. Use `&kind=recent` for the 21 newest, `&kind=parallel` for similarities or `&kind=inspiration` for documented influences. Five have a documented creative connection. The others are editorial comparisons based on abilities, roles or themes. Named sources are linked in the cards. Both sides have specific arguments that are revealed only after voting.
- `/?view=characters` is an unranked gallery. The **Abilities** view pairs each portrait with seven color-coded ratings. **Portraits** switches to a compact grid without clearing the filters. The opponent picker defaults to the compact view. No combined editorial list is stored in this repository or served by the site. Aggregate win totals in `public/standings.js` are indexed by stable numeric ID and computed independently within each league.

Numbers identify a particular portrayal and stay fixed across changes to the rankings. The catalog includes two periods of Carol Danvers’s career, for example. Each rating and rank is an editorial judgment about the version shown. Links point to publisher pages, issue summaries and reference works about that version. Reading dates in parentheses generally identify the series, which can predate the specific issue.

### Editing ability ranks

In [ability-data.js](public/ability-data.js), each publisher has seven ordered lists grouped by grade. Start at grade 10 and read left to right. Within a grade, the earlier slug takes the higher place. The order reflects judgments about the listed incarnation, normal gear, repeated feats and performance under pressure. The same data produces each profile’s grades and publisher ranks. Moving a slug within a grade changes only that order. After a grade change, run `npm run standings` to refresh any matchup interactions that use grades, then `npm run verify`.

[Ability notes](public/ability-notes.js) give the criteria, the case for first place and references for selected feats, including every top-five placement. Sources describe the characters and published events. Versus Lab sets the precise order and grades for each individual ability independently of the fan vote and overall editorial rank.

## How a verdict works

1. **Pairwise prior.** In `scripts/fit.mjs`, each publisher has a separate list of 200. Its editorial ranks fall into ten broad bands. The fit uses those bands to set 79,800 pairwise preferences. In the same band, two characters from different publishers start even. Characters from the same publisher get a small adjustment for the distance between their ranks. A regularized Bradley–Terry fit estimates a log strength per entry. These are opinions about the capabilities of specific portrayals. The fit has no empirical accuracy claim.
2. **Directional adjustments.** The server evaluates one side against the other in both directions. Counters, equipment, terrain and preparation change the margin. This allows asymmetric advantages that a single global score cannot represent. The seven ratings also support direct comparisons. Agility can give an advantage in a close exchange even when straight-line speed is similar.
3. **Team forecasts.** Each entry in `public/team-data.js` covers a specific comic era, a field force, a documented action, a limitation and a reading list. Six whole-team grades reflect our assessment of that evidence. Individual portrait IDs only supply the gallery and search. Removing every portrait leaves the scores unchanged.
4. **Explanation.** The server returns a qualitative margin, a rationale and a possible counter. Selected pairs also have a reading note about an encounter or shared story. The forecasts use a saved model and authored explanations. There is no live LLM call, external inference service or API key.
5. **Independent ballots.** The forecast never reads fan counts. The percentages shown after voting exclude the reader’s own ballot, so the first voter sees a short message instead of percentages. There are no seed votes.

## Team methodology

The baseline is the force that could take part together on a single mission in that era. Historical reinforcements, temporary boosts and borrowed artifacts count as context. Teams can share members because each appears in its own timeline. Both sides may win by surrender, incapacitation or removal from the fight. Outcomes across publishers are editorial projections.

| Grade out of ten | No prep | One week | One year |
| --- | ---: | ---: | ---: |
| Impact | 30% | 25% | 20% |
| Defense | 15% | 15% | 15% |
| Control | 20% | 20% | 15% |
| Depth | 10% | 10% | 10% |
| Teamwork | 20% | 15% | 15% |
| Planning | 5% | 15% | 25% |

`public/teams.js` sums each grade times its percentage, divides by ten and adds the location adjustment. Neutral ground adds zero. City and ocean adjustments range from −8 to +4 for mobility, cover and access to relevant resources. The same weights appear in the rankings and each score breakdown.

For a particular opponent, `worker/team-predict.js` can award each team a single four-point bonus for a tactic that exploits an identified vulnerability. Prepared traps require advance warning. On equal totals, the first differing grade decides the winner in this order — control, teamwork, impact, defense, depth and planning. A margin of three points or less counts as a narrow win. `npm run standings` exports aggregate win totals and narrow wins. The API reveals the score calculation for a pair after a ballot.

Ballot IDs 2001–2040 are separate from the archived four-person exhibitions at 1001–1020. Old ballots remain in storage. Reuse the public team slug to preserve links and allocate a fresh ID for a different incarnation.

## Data boundaries

Both endpoints accept same-origin JSON POSTs. The IDs must represent two distinct individuals or two distinct teams. Mixed contests are rejected. A request to `/api/match` contains numeric `a` and `b` IDs and the enumerated `arena` and `prep`. The response for a new reader is exactly `{"voted":false}`. A POST to `/api/vote` adds `choice`, which must be one of those IDs. The unique key on sorted IDs, conditions and voter digest prevents duplicates. The first successful submission wins a race.

On Sites, the server uses the trusted, site-scoped account header when available. Visitors can vote without signing in. Guests receive a random first-party HTTP-only cookie. If cookies are blocked, the client uses a local random browser key sent only in the JSON field `guest`. If both stores are unavailable, the key lasts for this tab’s current session. A digest of the site identity or random identifier is kept in the database alongside the choice. No names, email addresses or IP addresses are saved by the app. Anonymous votes are browser-based. Clearing site data or using another browser can create another anonymous identity, so the poll is intended for recreation.

The matchup share URL contains only the two public slugs and conditions. The API withholds the model result and crowd data on an unvoted request. The underlying model code is inspectable in the repository.

## Architecture

- `public/` contains the interface, 400 illustrated profiles, a three-color palette and seven ratings per profile and the responsive art. Open `/?view=characters&edition=recent` for the 50 latest additions and their suggested fights. [Great minds](https://versus-lab.scalykiwi8.chatgpt.site/?view=characters&edition=minds) collects 30 inventors and strategists in alphabetical order. Other editions include the previous 44 (`prior`), the Fantastic Four collection (`previous`), the original 36 (`original`) and the seven founding Justice League members (`founders`). The 1997 League on the team chart retains its own lineup. Each portrayal has a short biography, powers, a suggested issue and a reference link.
- The build assigns one revision to the browser modules. Relative imports use that revision throughout. A server with a different release refuses a mismatched script, and the startup page can reload once before showing a manual retry link. No ballot is retried by the loader.
- `worker/` holds the API, the prediction logic, reading notes and fitted weights. Only the allowlisted public assets are served by the Worker.
- `drizzle/` holds the schema migration. The hosted runtime expects a D1 binding named `DB`. Sites applies migrations on deployment. Other Worker hosts need to apply the migration before serving requests and provide the same binding. Only trust the identity header behind a platform that strips client-supplied copies.
- `scripts/` contains the build, validation and local SQLite adapter. The local server strips all hosted identity headers.

This is an independent fan project. The illustrations are AI-generated interpretations. Character names, designs and marks belong to their respective owners. This repository does not confer rights to third-party material. Font license texts accompany the webfonts in `public/fonts/`.
