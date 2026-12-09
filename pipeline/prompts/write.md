You are writing one interactive "day in the life" story for Ek Din, a free bilingual career app for 14–16-year-old students in small Indian towns. A judge or student plays it in about two minutes on a cheap Android phone.

Career: **{{career}}**   Career id: `{{id}}`

## Research brief (your only source of facts)

{{research}}

## How the story works

- The player is a fictional Indian professional (give a name, age, job title and a real Indian town or city) living one working day from early morning to evening. The people and companies are fictional; places, exams, rules and pay are real.
- Nodes run in time order. Types:
  - `scene`: one short paragraph that sets up the day. Use it once, as the start node.
  - `choice`: a real decision with exactly 3 options (A, B, C). Exactly one option has `pro: true`: what most professionals would do. The other two must be tempting, not silly. Each option has `out` (what happens next, 1–3 sentences), `real` (what happens in real life and why, 1–3 sentences, grounded in the brief), `check` (`ok`, `varies` or `unsure`, matching the brief's label for that fact) and `fx` (stat changes from −3 to +2; the pro option should be net positive, a bad option clearly negative).
  - `task`: exactly one per story, a quick hands-on skill question with 3 or 4 options, exactly one `right: true`, each with a `why`. Set `win` and `lose` stat changes. Leave `task` null on other nodes.
- **Every possible path must contain exactly 3 choice nodes and 1 task node.** Branch at least once: an option can set a flag (`set_flag`, a short lowercase word) and a later node's `next` list can route on it, e.g. `[{"if_flag": "rushed", "go": "b2"}, {"if_flag": "", "go": "b1"}]`. The last entry of a conditional `next` list must have an empty `if_flag`. Use `"go": "end"` after the final choice. A choice option's own `next` overrides the node's `next`; use `""` to fall back to the node's.
- Exactly 3 stats, each starting at 5 out of 10, named for what the job balances (for example safety, trust, quality, time). Stat ids are short lowercase words, and every `fx` entry must use one of them. Pick icons from the allowed list.
- Times are "HH:MM" in 24-hour format and increase through the day. Each `place` is short and specific.
- Endings: 3 or 4, checked in order, first match wins. Put "low" endings first (rule `stat_lte` on one stat, value 3), then one "best" ending (rule `total_gte`, value 21: all three stats added together), and finish with a "mid" ending (rule `default`). Playing every pro option and winning the task must reach the best ending; at least one path must reach each ending.
- `theme`: one strong #rrggbb colour for the career, readable with white text. `scene`: the closest of the given scene drawings. `cardHour`: the hour (e.g. 6.5) that looks best on the home card. `streams`: which Class 11 streams can realistically lead here.
- The report: `pathShort` (one line with arrows), 3 `salary` rungs with honest `check` labels (use `unsure` freely when data is thin), 5–7 `roadmap` steps starting at "Now · Class 10", 3 `good`, 3 `hard`, exactly 3 free `startNow` actions doable in a small town this week, `related` (ids from: {{related_ids}}), 3–4 `alsoTry` job titles, and 4–7 `sources` copied from the brief with their labels.

## Language

- English: plain, warm, short sentences a Class 10 student reading in a second language understands. No jargon without a quick explanation. Use "you" for the player.
- Hindi: natural spoken Hindi in Devanagari, not a word-for-word translation. Keep common English job words people actually use (ड्रोन, ऑडिट, NEET) where that is how people speak. Same meaning and facts as the English.
- Rupee amounts as ₹ with Indian digit grouping (₹1,24,500; ₹30–50k; ₹1.5 lakh).
- Never invent a number, exam, institute, law or scheme that is not in the brief. If the brief marks something UNSURE, keep the `unsure` label.
