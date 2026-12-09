#!/usr/bin/env node
/* Ek Din content validator.
   Loads the career files exactly as the browser does, then checks:
   - every bilingual field has both English and Hindi text
   - every node link points somewhere real, and every node and ending can be reached
   - every possible run has exactly 3 decisions
   - choice nodes have 3 choices, one "pro" pick, a real-life note and a fact-check label
   - the report has everything the report page needs
   Run: node tools/validate.mjs [extra-career.js ...]   (exit code 1 on any error) */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {}, console };
ctx.window.window = ctx.window;
vm.createContext(ctx);
const load = (p) => vm.runInContext(readFileSync(join(root, p), 'utf8'), ctx, { filename: p });
load('js/core.js');
ctx.EkDin = ctx.window.EkDin;
load('js/i18n.js');
/* Extra career files given on the command line (e.g. a freshly generated one) load first,
   so they replace a published career with the same id. */
const extra = process.argv.slice(2).map((p) => resolve(p));
extra.forEach((p) => vm.runInContext(readFileSync(p, 'utf8'), ctx, { filename: p }));
const files = readdirSync(join(root, 'data/careers')).filter((f) => f.endsWith('.js')).sort();
files.forEach((f) => load('data/careers/' + f));
load('js/widgets.js');

const E = ctx.window.EkDin, UI = ctx.window.EK_UI;
const errors = [], warns = [];
const err = (id, m) => errors.push(id + ': ' + m);
const warn = (id, m) => warns.push(id + ': ' + m);
const LV = ['ok', 'varies', 'unsure'];
const STREAMS = ['pcb', 'pcm', 'commerce', 'arts'];

/* UI strings: same keys in both languages, same {placeholders}. */
const ph = (s) => (String(s).match(/\{\w+\}/g) || []).sort().join(',');
Object.keys(UI.en).forEach((k) => {
  if (!(k in UI.hi)) err('i18n', 'missing hi key ' + k);
  else if (ph(UI.en[k]) !== ph(UI.hi[k])) err('i18n', 'placeholder mismatch in ' + k);
});
Object.keys(UI.hi).forEach((k) => { if (!(k in UI.en)) err('i18n', 'missing en key ' + k); });

/* Walk any value; an object with en or hi must have both, non-empty. */
function bilingual(id, v, path) {
  if (Array.isArray(v)) return v.forEach((x, i) => bilingual(id, x, path + '[' + i + ']'));
  if (!v || typeof v !== 'object') return;
  if ('en' in v || 'hi' in v) {
    ['en', 'hi'].forEach((l) => { if (typeof v[l] !== 'string' || !v[l].trim()) err(id, 'missing ' + l + ' at ' + path); });
    if (typeof v.hi === 'string' && v.hi && !/[\u0900-\u097F]/.test(v.hi) && !/^[\w\s.,₹–\-+/()&%:·]+$/.test(v.hi)) warn(id, 'hi text has no Devanagari at ' + path);
    return;
  }
  Object.keys(v).forEach((k) => bilingual(id, v[k], path + '.' + k));
}

const report = [];
E.careers.forEach((c) => {
  const id = c.id;
  bilingual(id, c, id);
  ['title', 'hook', 'persona', 'facts', 'stats', 'nodes', 'endings', 'report', 'theme', 'scene'].forEach((k) => { if (!c[k]) err(id, 'missing ' + k); });
  ['stream', 'exam', 'years', 'start'].forEach((k) => { if (!c.facts || !c.facts[k]) err(id, 'missing facts.' + k); });
  (c.streams || []).forEach((s) => { if (STREAMS.indexOf(s) < 0) err(id, 'unknown stream ' + s); });
  if (!c.streams || !c.streams.length) err(id, 'no streams');
  if (!/^#[0-9a-f]{6}$/i.test(c.theme)) err(id, 'theme must be #rrggbb');
  const statIds = c.stats.map((s) => s.id);
  if (statIds.length !== 3) err(id, 'expected 3 stats');
  const N = c.nodes;
  if (!N[c.start]) err(id, 'start node missing');

  const targets = (nx) => (!nx ? [] : typeof nx === 'string' ? [nx] : nx.map((x) => x.go));
  const fxCheck = (fx, where) => Object.keys(fx || {}).forEach((k) => { if (statIds.indexOf(k) < 0) err(id, 'unknown stat ' + k + ' in ' + where); });
  const flagsSet = new Set();
  Object.keys(N).forEach((nid) => {
    const n = N[nid];
    if (!/^\d\d:\d\d$/.test(n.time || '')) err(id, nid + ' bad time');
    if (!n.place) err(id, nid + ' no place');
    if (!n.text) err(id, nid + ' no text');
    if (n.type === 'choice') {
      if (!n.choices || n.choices.length !== 3) err(id, nid + ' needs 3 choices');
      const pros = (n.choices || []).filter((x) => x.pro).length;
      if (pros !== 1) err(id, nid + ' needs exactly 1 pro choice, has ' + pros);
      (n.choices || []).forEach((ch, i) => {
        ['label', 'out', 'real'].forEach((k) => { if (!ch[k]) err(id, nid + '.' + i + ' missing ' + k); });
        if (LV.indexOf(ch.check) < 0) err(id, nid + '.' + i + ' bad check ' + ch.check);
        if (!ch.next && !n.next) err(id, nid + '.' + i + ' has no next');
        fxCheck(ch.fx, nid + '.' + i);
        if (ch.set) flagsSet.add(ch.set);
        targets(ch.next).forEach((t) => { if (t !== 'end' && !N[t]) err(id, nid + '.' + i + ' → missing ' + t); });
      });
    } else if (n.type === 'task') {
      if (!E.widgets[n.widget]) err(id, nid + ' unknown widget ' + n.widget);
      if (!n.real || LV.indexOf(n.check) < 0) err(id, nid + ' task needs real + check');
      fxCheck(n.fx && n.fx.win, nid + '.win');
      fxCheck(n.fx && n.fx.lose, nid + '.lose');
    } else if (n.type !== 'scene') err(id, nid + ' unknown type ' + n.type);
    targets(n.next).forEach((t) => { if (t !== 'end' && !N[t]) err(id, nid + ' → missing ' + t); });
    if (Array.isArray(n.next)) {
      n.next.forEach((x) => { if (typeof x.if === 'string' && !flagsSet.has(x.if.replace('!', '')) && !Object.values(N).some((m) => (m.choices || []).some((ch) => ch.set === x.if.replace('!', '')))) err(id, nid + ' checks unknown flag ' + x.if); });
      if (n.next[n.next.length - 1].if) err(id, nid + ' conditional next needs a default last entry');
    }
  });

  /* Endings */
  const ends = c.endings || [];
  if (ends.length < 2) err(id, 'needs at least 2 endings');
  if (ends.length && ends[ends.length - 1].if) err(id, 'last ending must be the default (no if)');
  ends.forEach((e) => { if (['best', 'mid', 'low'].indexOf(e.mood) < 0) err(id, 'ending ' + e.id + ' bad mood'); });

  /* Enumerate every run. Tasks branch into win and lose (skip behaves like no change). */
  const cond = (cd, st, fl) => {
    if (!cd) return true;
    if (typeof cd === 'string') return cd[0] === '!' ? fl.indexOf(cd.slice(1)) < 0 : fl.indexOf(cd) >= 0;
    const v = cd.stat === '*' ? Object.values(st).reduce((a, b) => a + b, 0) : st[cd.stat];
    if (cd.lte != null && !(v <= cd.lte)) return false;
    if (cd.gte != null && !(v >= cd.gte)) return false;
    return true;
  };
  const nextOf = (nx, st, fl) => { if (!nx) return 'end'; if (typeof nx === 'string') return nx; for (const x of nx) if (cond(x.if, st, fl)) return x.go; return 'end'; };
  const apply = (st, fx) => { const s = { ...st }; Object.keys(fx || {}).forEach((k) => { s[k] = Math.max(0, Math.min(10, s[k] + fx[k])); }); return s; };
  const visited = new Set(), endCount = {}, decisionCounts = new Set();
  let runs = 0, proEnding = null;
  const st0 = {};
  c.stats.forEach((s) => { st0[s.id] = s.start != null ? s.start : 5; });
  (function walk(nid, st, fl, dec, allPro, depth) {
    if (depth > 30) return err(id, 'loop detected');
    if (nid === 'end' || !N[nid]) {
      runs++;
      decisionCounts.add(dec);
      const e = ends.find((x) => cond(x.if, st, fl)) || ends[ends.length - 1];
      endCount[e.id] = (endCount[e.id] || 0) + 1;
      if (allPro) proEnding = e.id;
      return;
    }
    visited.add(nid);
    const n = N[nid];
    if (n.type === 'scene') return walk(nextOf(n.next, st, fl), st, fl, dec, allPro, depth + 1);
    if (n.type === 'task') {
      walk(nextOf(n.next, st, fl), apply(st, n.fx && n.fx.win), fl, dec, allPro, depth + 1);
      walk(nextOf(n.next, st, fl), apply(st, n.fx && n.fx.lose), fl, dec, false, depth + 1);
      return;
    }
    n.choices.forEach((ch) => {
      const fl2 = ch.set ? fl.concat(ch.set) : fl;
      walk(nextOf(ch.next || n.next, st, fl2), apply(st, ch.fx), fl2, dec + 1, allPro && !!ch.pro, depth + 1);
    });
  })(c.start, st0, [], 0, true, 0);

  Object.keys(N).forEach((nid) => { if (!visited.has(nid)) err(id, 'node ' + nid + ' is unreachable'); });
  ends.forEach((e) => { if (!endCount[e.id]) err(id, 'ending ' + e.id + ' is unreachable'); });
  if (decisionCounts.size !== 1 || !decisionCounts.has(3)) err(id, 'every run must have exactly 3 decisions, saw ' + [...decisionCounts].join('/'));
  const best = ends.find((e) => e.mood === 'best');
  if (best && proEnding !== best.id) err(id, 'the all-pro run ends in "' + proEnding + '", not the best ending "' + best.id + '"');

  /* Report */
  const rp = c.report || {};
  if (!rp.pathShort) err(id, 'report.pathShort missing');
  if (!rp.salary || rp.salary.length !== 3) err(id, 'report.salary needs 3 rungs');
  (rp.salary || []).forEach((s, i) => { if (LV.indexOf(s.check) < 0) err(id, 'salary ' + i + ' bad check'); });
  if (!rp.roadmap || rp.roadmap.length < 4) err(id, 'report.roadmap needs 4+ steps');
  (rp.roadmap || []).forEach((s, i) => { if (s.check && LV.indexOf(s.check) < 0) err(id, 'roadmap ' + i + ' bad check'); });
  ['good', 'hard'].forEach((k) => { if (!rp[k] || rp[k].length < 2) err(id, 'report.' + k + ' needs 2+'); });
  if (!rp.startNow || rp.startNow.length !== 3) err(id, 'report.startNow needs 3');
  (rp.related || []).forEach((r) => { if (!E.get(r)) err(id, 'related career ' + r + ' does not exist'); });
  if (!rp.sources || rp.sources.length < 3) err(id, 'report.sources needs 3+');
  (rp.sources || []).forEach((s, i) => {
    if (!/^https:\/\//.test(s.url)) err(id, 'source ' + i + ' must be https');
    if (LV.indexOf(s.check) < 0) err(id, 'source ' + i + ' bad check');
  });

  /* Fact-check label tally across the whole career */
  const tally = { ok: 0, varies: 0, unsure: 0 };
  (function count(v) {
    if (Array.isArray(v)) return v.forEach(count);
    if (!v || typeof v !== 'object') return;
    if (LV.indexOf(v.check) >= 0) tally[v.check]++;
    Object.keys(v).forEach((k) => { if (k !== 'check') count(v[k]); });
  })(c);
  report.push({ id, runs, endings: endCount, proEnding, labels: tally });
});

const ids = E.careers.map((c) => c.id);
console.log('Ek Din content check: ' + ids.length + ' careers (' + ids.join(', ') + ')\n');
report.forEach((r) => {
  const total = Object.values(r.endings).reduce((a, b) => a + b, 0);
  console.log('  ' + r.id.padEnd(22) + String(r.runs).padStart(3) + ' runs  endings: ' +
    Object.keys(r.endings).map((k) => k + ' ' + Math.round((100 * r.endings[k]) / total) + '%').join(', ') +
    '  | labels ✓' + r.labels.ok + ' ~' + r.labels.varies + ' ?' + r.labels.unsure);
});
if (warns.length) { console.log('\nWarnings:'); warns.forEach((w) => console.log('  ! ' + w)); }
if (errors.length) {
  console.log('\nErrors:');
  errors.forEach((e) => console.log('  ✗ ' + e));
  console.log('\n' + errors.length + ' error(s).');
  process.exit(1);
}
console.log('\nAll checks passed.');
