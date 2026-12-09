# Career file format

Each career is one file in `data/careers/` that calls `EkDin.add({...})`. Plain JavaScript (not JSON) lets the app run straight from `file://` with no server. Add the file to `index.html` (before `js/widgets.js`) and to the `APP` list in `sw.js`, then run `node tools/validate.mjs`.

Every piece of visible text is bilingual: `{ en: '…', hi: '…' }`.

## Top level

| Field | Type | Notes |
|---|---|---|
| `id` | string | URL id, e.g. `wildlife-vet` (`#play-wildlife-vet`) |
| `theme` | `#rrggbb` | the career's colour; light and dark tints are derived from it |
| `scene` | `vet` · `reef` · `studio` · `ledger` · `fields` · `chart` · `tower` · `chip` | SVG landscape drawn under the moving sky |
| `cardHour` | number | time of day shown on the home card (e.g. `6.5`) |
| `title`, `hook`, `persona` | text | name, one-line teaser, "You are …" intro |
| `streams` | array of `pcb` `pcm` `commerce` `arts` | which Class 11 streams can lead here (home filter) |
| `facts` | `{stream, exam, years, start}` text | the compare table on the Passport page |
| `stats` | 3 × `{id, icon, label}` | meters; each starts at 5 (or `start`) and stays within 0–10 |
| `start` | node id | first node |
| `nodes` | map of id → node | see below |
| `endings` | array | first match wins; the last has no `if` and is the default |
| `report` | object | see below |

## Nodes

All nodes have `type`, `time` (`"HH:MM"`, drives the sky), `place`, `text` and `next`.

- **scene**: an intro paragraph with a "Start the day" button.
- **choice**: `choices` is exactly 3 options, each:
  `{ label, fx: {stat: ±n}, set?: 'flag', next?, out, real, check, pro? }`.
  `out` says what happens next and `real` says what happens in real life. `check` is `ok`, `varies` or `unsure`. Exactly one option has `pro: true`.
- **task**: `{ widget, data, fx: {win, lose}, real, check }`. A score of 0.6 or more counts as a win; a skipped task has no effect. Widgets: `dose`, `hum`, `ledger`, `preflight`, `reef`, `premium`, `radar`, `logic`, `quiz` (see `js/widgets.js` for each `data` shape). The three newest take:
  - `premium`: `{ from, rain: [mm per year], trigger, payout, min, max, step, start }`. The player marks the years below `trigger`, then sets a yearly price per hectare. Fair is 1.1 to 1.5 times the expected payout.
  - `radar`: `{ q, planes: [{ cs, fl, from: [x, y], to: [x, y] }], options: [{ label, why, right?, act: { p, fl } | { p, spd } }] }`. The screen is 360×360 at 4 px per nautical mile. An option is checked by simulating every plane's track against 5 NM / 1,000 ft separation.
  - `logic`: `{ spec, inputs: [{ label } × 3], out, fix }`. The circuit itself is fixed in the widget: the chip computes `(!a && b) || c` while the spec asks for `!a && (b || c)`.

`next` is a node id, `'end'`, or a list `[{ if: 'flag' | '!flag' | {stat, lte?, gte?}, go }, …, { go }]`, where the last entry is the default. A choice option's own `next` overrides the node's.

**Rule:** every path through the story has exactly 3 choice nodes. The validator enforces this.

## Endings

`{ id, mood: 'best' | 'mid' | 'low', if?, title, text }`. In `if`, `{stat: 'safety', lte: 3}` tests one stat and `{stat: '*', gte: 21}` tests the total of all three. Playing every `pro` option and winning the task must reach the `best` ending.

## Report

| Field | Notes |
|---|---|
| `pathShort` | one line with arrows; used in share messages |
| `salary` | 3 × `{level, range, note, check}` |
| `roadmap` | 4+ × `{when, title, text, check?}`, starting at Class 10 |
| `good`, `hard` | reality check lists |
| `startNow` | exactly 3 free things to try this week (checkboxes saved on the device) |
| `related` | ids of other careers in the app |
| `alsoTry` | other job titles (text) |
| `sources` | `{label, url, check}`, https only |

## Fact-check labels

| Label | Shown as | Meaning |
|---|---|---|
| `ok` | Checked | matches an official or primary source |
| `varies` | Varies | true in general, but changes by state, employer, city or year |
| `unsure` | Unsure | could not be confirmed from a reliable source; a rough guide only |
