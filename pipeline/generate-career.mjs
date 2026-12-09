#!/usr/bin/env node
/* Ek Din content pipeline: research → write → fact-check → validate.

   node generate-career.mjs "Forensic accountant" [--id forensic-accountant] [--setting "Indore, MP"] [--install]

   1. Research   Claude searches the web and writes a sourced brief, labelling every fact.
   2. Write      Claude turns the brief into a bilingual branching day (structured JSON output).
   3. Validate   tools/validate.mjs checks links, paths, endings and Hindi; errors go back to Claude once.
   4. Fact-check A separate Claude pass re-checks every claim with web search and sets its label.

   Output: out/<id>.js (the career), out/<id>.research.md and out/<id>.factcheck.md (for a human editor).
   --install also copies the career into data/careers/ and adds it to index.html and sw.js.

   Credentials: run `ant auth login` once, or set ANTHROPIC_API_KEY. Every run makes paid API calls. */
import Anthropic from '@anthropic-ai/sdk';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { careerSchema, verdictSchema, toApp, claimsOf, setCheck } from './schema.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');
const MODEL = 'claude-opus-5-5';

/* ---------- arguments ---------- */
const args = process.argv.slice(2);
const flag = (name) => { const i = args.indexOf('--' + name); return i >= 0 ? args.splice(i, 2)[1] : null; };
const install = args.includes('--install') && args.splice(args.indexOf('--install'), 1);
const id0 = flag('id');
const setting = flag('setting');
const career = args.join(' ').trim();
if (!career) {
  console.error('Usage: node generate-career.mjs "Career name" [--id career-id] [--setting "Town, State"] [--install]');
  process.exit(1);
}
const id = id0 || career.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const outDir = join(here, 'out');
mkdirSync(outDir, { recursive: true });

const fill = (tpl, vars) => tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));
const prompt = (name) => readFileSync(join(here, 'prompts', name + '.md'), 'utf8');
const log = (...m) => console.log('[' + new Date().toISOString().slice(11, 19) + ']', ...m);

/* ---------- one Claude call ----------
   Streams (long outputs), retries a declined request on Anthropic's recommended fallback model,
   and continues turns that pause during long web searches. */
const client = new Anthropic();
const WEB_SEARCH = { type: 'web_search_20260318', name: 'web_search', max_uses: 25, user_location: { type: 'approximate', country: 'IN', timezone: 'Asia/Kolkata' } };

async function ask({ system, user, tools, format, maxTokens = 32000, effort = 'high' }) {
  const messages = [{ role: 'user', content: user }];
  for (let turn = 0; turn < 8; turn++) {
    const stream = client.beta.messages.stream({
      model: MODEL,
      max_tokens: maxTokens,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      thinking: { type: 'adaptive' },
      output_config: format ? { effort, format: { type: 'json_schema', schema: format } } : { effort },
      system,
      tools,
      messages
    });
    const msg = await stream.finalMessage();
    if (msg.stop_reason === 'refusal') throw new Error('Claude declined this request (refusal).');
    if (msg.stop_reason === 'max_tokens') throw new Error('Output hit max_tokens; raise maxTokens.');
    if (msg.stop_reason === 'pause_turn') { messages.push({ role: 'assistant', content: msg.content }); continue; }
    const text = msg.content.filter((b) => b.type === 'text').map((b) => b.text).join('');
    const sources = [];
    for (const b of msg.content) {
      if (b.type === 'web_search_tool_result' && Array.isArray(b.content)) b.content.forEach((r) => r.url && sources.push({ title: r.title, url: r.url }));
    }
    log('  tokens in/out:', msg.usage.input_tokens, '/', msg.usage.output_tokens);
    return { text, sources, json: format ? JSON.parse(text) : null };
  }
  throw new Error('Too many paused turns.');
}

const SYSTEM = 'You write accurate, honest career content for Indian school students. Accuracy matters more than drama: never invent facts, numbers, laws or institutes, and say clearly when something is uncertain.';

/* ---------- 1. research ---------- */
log('1/4 Researching "' + career + '" with web search…');
const research = await ask({
  system: SYSTEM,
  user: fill(prompt('research'), { career, setting_line: setting ? 'Set the day in or near: ' + setting + '.' : '' }),
  tools: [WEB_SEARCH],
  maxTokens: 48000
});
const seen = new Set();
const searched = research.sources.filter((s) => !seen.has(s.url) && seen.add(s.url));
writeFileSync(join(outDir, id + '.research.md'), '# Research brief: ' + career + '\n\n' + research.text +
  '\n\n## Pages the search returned\n\n' + searched.map((s) => '- [' + (s.title || s.url) + '](' + s.url + ')').join('\n') + '\n');
log('  brief saved: out/' + id + '.research.md (' + searched.length + ' pages searched)');

/* ---------- 2. write ---------- */
const related = readFileSync(join(root, 'index.html'), 'utf8').match(/data\/careers\/([a-z0-9-]+)\.js/g).map((s) => s.slice(13, -3)).filter((x) => x !== id);
const writePrompt = fill(prompt('write'), { career, id, research: research.text, related_ids: related.join(', ') });
const example = readFileSync(join(root, 'data/careers/wildlife-vet.js'), 'utf8');
const writeUser = writePrompt + '\n\n## A finished career, for tone and depth (its format differs from yours)\n\n```js\n' + example + '\n```';

const file = join(outDir, id + '.js');
const save = (c) => writeFileSync(file, '/* ' + c.title.en + '. Generated by the Ek Din pipeline (' + MODEL + ') on ' + new Date().toISOString().slice(0, 10) +
  '. Review out/' + id + '.factcheck.md before publishing. Story and people are fictional. */\nEkDin.add(' + JSON.stringify(c, null, 2) + ');\n');
const validate = () => {
  try { return { ok: true, out: execFileSync('node', [join(root, 'tools/validate.mjs'), file], { encoding: 'utf8' }) }; }
  catch (e) { return { ok: false, out: String(e.stdout || e.message) }; }
};

log('2/4 Writing the bilingual story…');
let gen = (await ask({ system: SYSTEM, user: writeUser, format: careerSchema, maxTokens: 64000 })).json;
gen.id = id;
let app = toApp(gen);
save(app);

/* ---------- 3. validate (one repair round) ---------- */
log('3/4 Validating…');
let v = validate();
if (!v.ok) {
  const mine = v.out.split('\n').filter((l) => l.includes(id + ':') || l.includes('i18n')).join('\n');
  log('  problems found, asking Claude to fix them:\n' + mine);
  gen = (await ask({
    system: SYSTEM,
    user: writeUser + '\n\n## Your previous draft\n\n```json\n' + JSON.stringify(gen) + '\n```\n\n## The validator reported these problems. Fix all of them and return the full corrected career.\n\n' + mine,
    format: careerSchema,
    maxTokens: 64000
  })).json;
  gen.id = id;
  app = toApp(gen);
  save(app);
  v = validate();
}
console.log(v.out);
if (!v.ok) { log('Validation still fails. The draft is in out/' + id + '.js for a human to fix.'); process.exit(1); }

/* ---------- 4. fact-check (independent pass) ---------- */
log('4/4 Fact-checking every claim with a separate pass…');
const claims = claimsOf(app);
const notes = await ask({
  system: 'You are a careful, sceptical fact-checker. You did not write these claims. Search before you judge.',
  user: fill(prompt('factcheck'), { career, claims: claims.map((c) => c.path + ': ' + c.claim).join('\n') }),
  tools: [WEB_SEARCH],
  maxTokens: 48000
});
const verdicts = (await ask({
  system: 'Convert fact-check notes into structured verdicts. Copy paths exactly. Do not change any label or reason.',
  user: 'Claim paths:\n' + claims.map((c) => c.path).join('\n') + '\n\nFact-check notes:\n\n' + notes.text,
  format: verdictSchema,
  maxTokens: 16000,
  effort: 'low'
})).json.verdicts;

let changed = 0;
const rows = verdicts.map((x) => {
  const before = x.path.split('.').reduce((o, k) => (o == null ? o : o[k]), app);
  const was = before && before.check;
  if (setCheck(app, x.path, x.check) && was !== x.check) changed++;
  return '| `' + x.path + '` | ' + (was || '–') + ' → **' + x.check + '** | ' + x.reason.replace(/\|/g, '/') + ' | ' + (x.source_url || '') + ' | ' + (x.suggested_fix_en || '').replace(/\|/g, '/') + ' |';
});
save(app);
writeFileSync(join(outDir, id + '.factcheck.md'), '# Fact-check: ' + career + '\n\n' + changed + ' label(s) changed by the independent check. ' +
  'Fix any row with a suggested fix, then re-run tools/validate.mjs.\n\n| Claim | Label | Reason | Source | Suggested fix |\n|---|---|---|---|---|\n' + rows.join('\n') + '\n\n## Raw notes\n\n' + notes.text + '\n');
log('  ' + verdicts.length + ' claims checked, ' + changed + ' label(s) changed → out/' + id + '.factcheck.md');

v = validate();
if (!v.ok) { console.log(v.out); process.exit(1); }

/* ---------- install ---------- */
if (install) {
  copyFileSync(file, join(root, 'data/careers', id + '.js'));
  const idx = join(root, 'index.html'), sw = join(root, 'sw.js');
  let h = readFileSync(idx, 'utf8');
  if (!h.includes('data/careers/' + id + '.js')) {
    h = h.replace('<script src="js/widgets.js"></script>', '<script src="data/careers/' + id + '.js"></script>\n<script src="js/widgets.js"></script>');
    writeFileSync(idx, h);
  }
  let s = readFileSync(sw, 'utf8');
  if (!s.includes('data/careers/' + id + '.js')) {
    s = s.replace("'data/careers/drone-pilot.js',", "'data/careers/drone-pilot.js', 'data/careers/" + id + ".js',").replace(/ekdin-v(\d+)/, (_, n) => 'ekdin-v' + (+n + 1));
    writeFileSync(sw, s);
  }
  log('Installed: data/careers/' + id + '.js (added to index.html and sw.js).');
} else {
  log('Done. Review out/' + id + '.js and out/' + id + '.factcheck.md, then run again with --install, or copy it into data/careers/ yourself.');
}
