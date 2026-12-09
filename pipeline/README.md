# Ek Din content pipeline

Adds a new career to Ek Din with Claude (`claude-opus-5-5`), in four steps:

1. **Research.** Claude uses web search, preferring Indian primary sources, and writes a brief in which every fact is labelled CHECKED, VARIES or UNSURE with its URL. Saved to `out/<id>.research.md`.
2. **Write.** Claude turns the brief into a bilingual branching day. The output is structured JSON matching [`schema.mjs`](schema.mjs), which is then converted to the app's format.
3. **Validate.** [`../tools/validate.mjs`](../tools/validate.mjs) walks every path. Any problems go back to Claude for one repair round.
4. **Fact-check.** A separate pass (different instructions, fresh web searches) rechecks every claim and sets its label. The verdicts, with reasons and suggested fixes, go to `out/<id>.factcheck.md` for a human editor.

Generated careers use the general-purpose `quiz` skill task. The eight built-in careers use hand-built tasks (dose, hum, ledger, preflight, reef, premium, radar, logic), which can be added later for a new career.

## Run

```bash
cd pipeline
npm install
ant auth login   # or set ANTHROPIC_API_KEY
node generate-career.mjs "Forensic accountant" --setting "Indore, Madhya Pradesh"
```

Options:

- `--id <career-id>`: file and URL id (default: from the name)
- `--setting "Town, State"`: where the day takes place
- `--install`: also copy into `data/careers/`, add the script to `index.html` and the offline list in `sw.js`

Each run makes several paid API calls with web search. Review `out/<id>.factcheck.md` before publishing.

## Request settings

- Streaming with `finalMessage()`, because outputs are long.
- `thinking: { type: "adaptive" }` and `output_config.effort: "high"`.
- Structured outputs (`output_config.format`) for the story and the verdicts.
- The `web_search_20260318` tool with an India location for research and fact-checking. Paused turns are continued automatically.
- `fallbacks: "default"` (beta `server-side-fallback-2026-07-01`), so a declined request is retried on Anthropic's recommended fallback model.
