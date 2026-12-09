/* The shape Claude writes a career in (structured outputs), and the converter to the app's format.
   Structured outputs need fixed object keys, so maps become arrays here
   (nodes, stat changes) and are turned back into maps by toApp(). */

const STR = { type: 'string' };
const BI = { $ref: '#/$defs/bi' };
const CHECK = { type: 'string', enum: ['ok', 'varies', 'unsure'] };
const obj = (properties) => ({ type: 'object', properties, required: Object.keys(properties), additionalProperties: false });
const arr = (items) => ({ type: 'array', items });

export const STAT_ICONS = ['paw', 'people', 'shield', 'chart', 'wave', 'headphones', 'clock', 'search', 'scale', 'target', 'doc', 'heart', 'star', 'bolt', 'leaf', 'music', 'map', 'sun', 'book', 'rupee', 'umbrella', 'radar', 'plane', 'chip'];
export const SCENES = ['vet', 'reef', 'studio', 'ledger', 'fields', 'chart', 'tower', 'chip'];
export const STREAMS = ['pcb', 'pcm', 'commerce', 'arts'];

const FX = arr(obj({ stat: STR, delta: { type: 'integer' } }));

export const careerSchema = {
  $defs: { bi: obj({ en: STR, hi: STR }) },
  ...obj({
    id: STR,
    theme: STR,
    scene: { type: 'string', enum: SCENES },
    cardHour: { type: 'number' },
    title: BI,
    hook: BI,
    persona: BI,
    streams: arr({ type: 'string', enum: STREAMS }),
    facts: obj({ stream: BI, exam: BI, years: BI, start: BI }),
    stats: arr(obj({ id: STR, icon: { type: 'string', enum: STAT_ICONS }, label: BI })),
    start: STR,
    nodes: arr(obj({
      id: STR,
      type: { type: 'string', enum: ['scene', 'choice', 'task'] },
      time: STR,
      place: BI,
      text: BI,
      choices: arr(obj({ label: BI, out: BI, real: BI, check: CHECK, pro: { type: 'boolean' }, set_flag: STR, fx: FX, next: STR })),
      next: arr(obj({ if_flag: STR, go: STR })),
      task: {
        anyOf: [
          { type: 'null' },
          obj({ question: BI, options: arr(obj({ label: BI, right: { type: 'boolean' }, why: BI })), win: FX, lose: FX, real: BI, check: CHECK })
        ]
      }
    })),
    endings: arr(obj({
      id: STR,
      mood: { type: 'string', enum: ['best', 'mid', 'low'] },
      title: BI,
      text: BI,
      rule: obj({ kind: { type: 'string', enum: ['stat_lte', 'total_gte', 'default'] }, stat: STR, value: { type: 'integer' } })
    })),
    report: obj({
      pathShort: BI,
      salary: arr(obj({ level: BI, range: BI, note: BI, check: CHECK })),
      roadmap: arr(obj({ when: BI, title: BI, text: BI, check: { type: 'string', enum: ['ok', 'varies', 'unsure', 'none'] } })),
      good: arr(BI),
      hard: arr(BI),
      startNow: arr(BI),
      related: arr(STR),
      alsoTry: arr(BI),
      sources: arr(obj({ label: BI, url: STR, check: CHECK }))
    })
  })
};

/* Fact-check verdicts: one per claim path. */
export const verdictSchema = obj({
  verdicts: arr(obj({ path: STR, check: CHECK, reason: STR, source_url: STR, suggested_fix_en: STR }))
});

const fxMap = (list) => {
  const o = {};
  (list || []).forEach((x) => { if (x.delta) o[x.stat] = (o[x.stat] || 0) + x.delta; });
  return o;
};
const nextOf = (list) => {
  const l = (list || []).filter((x) => x.go);
  if (!l.length) return 'end';
  if (l.length === 1 && !l[0].if_flag) return l[0].go;
  return l.map((x) => (x.if_flag ? { if: x.if_flag, go: x.go } : { go: x.go }));
};

/* Claude's format → the object passed to EkDin.add(). */
export function toApp(g) {
  const nodes = {};
  for (const n of g.nodes) {
    const out = { type: n.type, time: n.time, place: n.place, text: n.text };
    if (n.type === 'choice') {
      out.choices = n.choices.map((c) => {
        const ch = { label: c.label, fx: fxMap(c.fx) };
        if (c.pro) ch.pro = true;
        if (c.set_flag) ch.set = c.set_flag;
        if (c.next) ch.next = c.next;
        Object.assign(ch, { out: c.out, real: c.real, check: c.check });
        return ch;
      });
    }
    if (n.type === 'task' && n.task) {
      Object.assign(out, {
        widget: 'quiz',
        data: { q: n.task.question, options: n.task.options },
        fx: { win: fxMap(n.task.win), lose: fxMap(n.task.lose) },
        real: n.task.real,
        check: n.task.check
      });
    }
    out.next = nextOf(n.next);
    nodes[n.id] = out;
  }
  const endings = g.endings.map((e) => {
    const o = { id: e.id, mood: e.mood };
    if (e.rule.kind === 'stat_lte') o.if = { stat: e.rule.stat, lte: e.rule.value };
    if (e.rule.kind === 'total_gte') o.if = { stat: '*', gte: e.rule.value };
    return Object.assign(o, { title: e.title, text: e.text });
  });
  const rp = g.report;
  return {
    id: g.id, theme: g.theme, scene: g.scene, cardHour: g.cardHour,
    title: g.title, hook: g.hook, persona: g.persona, streams: g.streams, facts: g.facts,
    stats: g.stats, start: g.start, nodes, endings,
    report: Object.assign({}, rp, {
      roadmap: rp.roadmap.map((s) => {
        const o = { when: s.when, title: s.title, text: s.text };
        if (s.check !== 'none') o.check = s.check;
        return o;
      })
    })
  };
}

/* Every labelled claim in an app-format career, as { path, claim } for the fact-check pass. */
export function claimsOf(c) {
  const out = [];
  Object.keys(c.nodes).forEach((id) => {
    const n = c.nodes[id];
    if (n.type === 'task') out.push({ path: 'nodes.' + id, claim: n.real.en });
    (n.choices || []).forEach((ch, i) => out.push({ path: 'nodes.' + id + '.choices.' + i, claim: ch.real.en }));
  });
  c.report.salary.forEach((s, i) => out.push({ path: 'report.salary.' + i, claim: s.level.en + ': ' + s.range.en + '. ' + s.note.en }));
  c.report.roadmap.forEach((s, i) => { if (s.check) out.push({ path: 'report.roadmap.' + i, claim: s.title.en + ': ' + s.text.en }); });
  c.report.sources.forEach((s, i) => out.push({ path: 'report.sources.' + i, claim: s.label.en + ' (' + s.url + ')' }));
  return out;
}

export function setCheck(c, path, check) {
  const target = path.split('.').reduce((o, k) => (o == null ? o : o[k]), c);
  if (target && typeof target === 'object' && 'check' in target) { target.check = check; return true; }
  return false;
}
