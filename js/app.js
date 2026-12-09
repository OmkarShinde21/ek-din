/* Ek Din — app shell: routing, the story player, the day report, passport and method pages. */
(function () {
  'use strict';
  const E = window.EkDin, A = window.EkArt, U = window.EK_UI;
  const app = document.getElementById('app');
  const icon = A.icon;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* Each career has one colour; derive a soft tint and a readable ink for light and dark themes. */
  const themeVars = (c) => {
    const th = c.theme;
    return '--th:' + th + ';--th-soft:' + A.mix(th, '#ffffff', 0.86) + ';--th-softd:' + A.mix(th, '#13110e', 0.7) +
      ';--th-ink:' + A.mix(th, '#000000', 0.32) + ';--th-lite:' + A.mix(th, '#ffffff', 0.5);
  };

  /* ---------- storage (may be unavailable: everything still works) ---------- */
  const store = {
    get(k, d) { try { const v = localStorage.getItem('ekdin.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('ekdin.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
    del(k) { try { localStorage.removeItem('ekdin.' + k); } catch (e) { /* ignore */ } }
  };

  /* ---------- language ---------- */
  let lang = store.get('lang', null) || (/^hi\b/i.test(navigator.language || '') ? 'hi' : 'en');
  const t = (x) => (x == null ? '' : typeof x === 'string' ? x : (x[lang] != null ? x[lang] : (x.en || '')));
  const ui = (k, v) => {
    let s = (U[lang] && U[lang][k]) || U.en[k] || k;
    if (v) Object.keys(v).forEach((n) => { s = s.split('{' + n + '}').join(v[n]); });
    return s;
  };
  const kit = { t, ui, icon, esc };

  function fmtTime(tm) {
    const h = A.hour(tm), hh = Math.floor(h), mm = String(Math.round((h - hh) * 60)).padStart(2, '0');
    const h12 = ((hh + 11) % 12) + 1;
    if (lang === 'hi') {
      const part = hh < 4 ? 'night' : hh < 12 ? 'morning' : hh < 16 ? 'afternoon' : hh < 20 ? 'evening' : 'night';
      return { main: h12 + ':' + mm, sub: ui(part), pre: true };
    }
    return { main: h12 + ':' + mm, sub: hh < 12 ? 'AM' : 'PM', pre: false };
  }
  const timeText = (tm) => { const f = fmtTime(tm); return f.pre ? f.sub + ' ' + f.main : f.main + ' ' + f.sub; };
  const fmtDur = (s) => { s = Math.max(1, s | 0); const m = Math.floor(s / 60); return m >= 60 ? Math.floor(m / 60) + 'h ' + (m % 60) + 'm' : m + ':' + String(s % 60).padStart(2, '0'); };
  const fmtDate = (ms) => { try { return new Date(ms).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short' }); } catch (e) { return ''; } };

  /* ---------- small components ---------- */
  const badge = (lv) => {
    lv = lv || 'ok';
    return '<button type="button" class="fb fb-' + lv + '" data-fb="' + lv + '" aria-label="' + esc(ui('fb_' + lv) + ': ' + ui('fbx_' + lv)) + '">' +
      icon(lv === 'ok' ? 'check' : lv === 'varies' ? 'tilde' : 'question', 14) + '<span>' + esc(ui('fb_' + lv)) + '</span></button>';
  };
  function topbar() {
    const n = Object.keys(store.get('pp', {})).length;
    return '<header class="bar"><a class="brand" href="#home" aria-label="Ek Din, ' + esc(ui('home')) + '">' + A.logo() +
      '<span class="bn">Ek Din</span><span class="bh" lang="hi">एक दिन</span></a>' +
      '<nav class="bar-r"><div class="seg" role="group" aria-label="' + esc(ui('language')) + '">' +
      '<button type="button" data-lang="en" aria-pressed="' + (lang === 'en') + '">EN</button>' +
      '<button type="button" data-lang="hi" lang="hi" aria-pressed="' + (lang === 'hi') + '">हिं</button></div>' +
      '<a class="pp-link" href="#passport">' + icon('passport') + '<span>' + esc(ui('passport')) + '</span>' + (n ? '<b>' + n + '</b>' : '') + '</a></nav></header>';
  }
  function footer() {
    return '<footer class="foot"><div class="foot-in"><p>' + esc(ui('footer')) + ' ' + esc(ui('checkedOn', { date: fmtDate(new Date(E.checkedOn + 'T12:00:00').getTime()) + ' ' + E.checkedOn.slice(0, 4) })) + '</p>' +
      '<p>' + esc(ui('teachers')) + '</p><nav><a href="#method">' + esc(ui('method')) + '</a><a href="#passport">' + esc(ui('passport')) + '</a><a href="#home">' + esc(ui('home')) + '</a></nav></div></footer>';
  }

  /* ---------- routing ---------- */
  let cleanupFns = [];
  function cleanup() {
    cleanupFns.forEach((f) => { try { f(); } catch (e) { /* ignore */ } });
    cleanupFns = [];
    stopSpeech();
  }
  function route() {
    cleanup();
    document.documentElement.lang = lang;
    const h = decodeURIComponent((location.hash || '').slice(1));
    let m;
    if ((m = h.match(/^play-([a-z0-9-]+)$/)) && E.get(m[1])) return renderPlay(E.get(m[1]));
    if ((m = h.match(/^report-([a-z0-9-]+)$/)) && E.get(m[1])) return renderReport(E.get(m[1]));
    if (h === 'passport') return renderPassport();
    if (h === 'method') return renderMethod();
    if (E.get(h)) return renderPlay(E.get(h));
    return renderHome();
  }
  const go = (hash) => { if (location.hash === '#' + hash) route(); else location.hash = hash; };
  function setLang(l) {
    if (l === lang) return;
    lang = l;
    store.set('lang', l);
    const y = window.scrollY;
    route();
    window.scrollTo(0, y);
  }

  /* =====================================================================
     HOME
     ===================================================================== */
  function careerCard(c, pp, filter) {
    const rec = pp[c.id];
    const end = rec && c.endings.find((e) => e.id === rec.ending);
    const open = filter === 'all' || (c.streams || []).indexOf(filter) >= 0;
    return '<a class="ccard' + (open ? '' : ' dim') + '" href="#play-' + c.id + '" style="' + themeVars(c) + '">' +
      '<div class="ccard-art">' + A.scene(c.scene, c.cardHour || 9, { sky: true, accent: c.theme, label: t(c.title) }) + '</div>' +
      '<div class="ccard-b"><h3>' + esc(t(c.title)) + '</h3><p>' + esc(t(c.hook)) + '</p>' +
      '<ul class="meta"><li>' + icon('cap', 16) + esc(t(c.facts.stream)) + '</li><li>' + icon('rupee', 16) + esc(t(c.facts.start)) + '</li></ul>' +
      (end ? '<span class="lived">' + icon('check', 15) + esc(ui('lived')) + ' · ' + esc(t(end.title)) + '</span>' : (open && filter !== 'all' ? '<span class="opento">' + esc(ui('openTo')) + '</span>' : '')) +
      '</div></a>';
  }
  function renderHome() {
    document.title = 'Ek Din · ' + (lang === 'hi' ? 'एक दिन' : 'A day in a career');
    const pp = store.get('pp', {});
    const filter = store.get('stream', 'all');
    const streams = ['all', 'pcb', 'pcm', 'commerce', 'arts'];
    const list = E.careers.slice().sort((a, b) => {
      const oa = filter === 'all' || a.streams.indexOf(filter) >= 0, ob = filter === 'all' || b.streams.indexOf(filter) >= 0;
      return (ob - oa);
    });
    app.innerHTML = topbar() +
      '<section class="hero"><div class="hero-in"><h1>' + esc(ui('h1')) + '</h1><p class="lead">' + esc(ui('lead')) + '</p>' +
      '<div class="cta"><a class="btn big" href="#play-wildlife-vet">' + icon('play') + '<span>' + esc(ui('demo')) + '</span></a>' +
      '<button type="button" class="btn ghost" id="surprise">' + icon('dice') + '<span>' + esc(ui('surprise')) + '</span></button></div>' +
      '<p class="trust">' + esc(ui('trust')) + '</p></div><div class="pano">' + A.panorama() + '</div></section>' +

      '<section class="band pick" id="pick"><div class="wrap"><div class="pick-head"><div><h2>' + esc(ui('pickTitle')) + '</h2><p class="sub">' + esc(ui('pickSub')) + '</p></div>' +
      '<div class="streams"><p id="stq">' + esc(ui('streamQ')) + '</p><div class="chips" role="radiogroup" aria-labelledby="stq">' +
      streams.map((s) => '<button type="button" class="chip" role="radio" data-st="' + s + '" aria-checked="' + (s === filter) + '">' + esc(ui('st_' + s)) + '</button>').join('') +
      '</div></div></div><div class="grid n' + list.length + '">' + list.map((c) => careerCard(c, pp, filter)).join('') + '</div></div></section>' +

      '<section class="band how"><div class="wrap"><h2>' + esc(ui('howTitle')) + '</h2><ol class="steps">' +
      [['sun', 'how1'], ['rupee', 'how2'], ['route', 'how3']].map((s) => '<li><span class="si">' + icon(s[0], 26) + '</span><h3>' + esc(ui(s[1] + 't')) + '</h3><p>' + esc(ui(s[1])) + '</p></li>').join('') +
      '</ol><div class="legend"><div><h3>' + esc(ui('badgeTitle')) + '</h3><p>' + esc(ui('badgeSub')) + '</p><a class="lnk" href="#method">' + esc(ui('method')) + ' ' + icon('arrow', 16) + '</a></div><ul>' +
      ['ok', 'varies', 'unsure'].map((l) => '<li>' + badge(l) + '<span>' + esc(ui('fbx_' + l)) + '</span></li>').join('') +
      '</ul></div></div></section>' + footer();

    app.querySelector('#surprise').addEventListener('click', () => {
      const fresh = E.careers.filter((c) => !pp[c.id] && c.id !== 'wildlife-vet');
      const pool = fresh.length ? fresh : E.careers;
      go('play-' + pool[Math.floor(Math.random() * pool.length)].id);
    });
    app.querySelector('.chips').addEventListener('click', (e) => {
      const b = e.target.closest('[data-st]');
      if (!b) return;
      store.set('stream', b.dataset.st);
      const y = window.scrollY;
      renderHome();
      window.scrollTo(0, y);
    });
  }

  /* =====================================================================
     PLAY
     ===================================================================== */
  let C = null, R = null, skyFront = 'a';

  function shapeOf(c) {
    if (c._shape) return c._shape;
    const out = [], seen = {};
    let id = c.start, guard = 0;
    while (id && id !== 'end' && c.nodes[id] && guard++ < 50) {
      const n = c.nodes[id];
      if (seen[id]) break;
      seen[id] = 1;
      if (n.type !== 'scene') out.push(n.type);
      let nx = n.type === 'choice' ? (n.choices[0].next || n.next) : n.next;
      if (Array.isArray(nx)) nx = nx[nx.length - 1].go;
      id = nx;
    }
    c._shape = out;
    return out;
  }
  function newRun(c) {
    const stats = {};
    c.stats.forEach((s) => { stats[s.id] = s.start != null ? s.start : 5; });
    return { id: c.id, node: c.start, stats, flags: [], log: [], t0: Date.now(), pending: null, done: false };
  }
  const saveRun = () => store.set('run', R);
  function cond(cd) {
    if (!cd) return true;
    if (typeof cd === 'string') return cd[0] === '!' ? R.flags.indexOf(cd.slice(1)) < 0 : R.flags.indexOf(cd) >= 0;
    const v = cd.stat === '*' ? Object.keys(R.stats).reduce((a, k) => a + R.stats[k], 0) : R.stats[cd.stat];
    if (cd.lte != null && !(v <= cd.lte)) return false;
    if (cd.gte != null && !(v >= cd.gte)) return false;
    return true;
  }
  function nextOf(nx) {
    if (!nx) return 'end';
    if (typeof nx === 'string') return nx;
    for (let i = 0; i < nx.length; i++) if (cond(nx[i].if)) return nx[i].go;
    return 'end';
  }
  function applyFx(fx) {
    const d = [];
    Object.keys(fx || {}).forEach((k) => {
      if (!(k in R.stats)) return;
      const b = R.stats[k];
      R.stats[k] = Math.max(0, Math.min(10, b + fx[k]));
      d.push([k, R.stats[k] - b]);
    });
    return d;
  }
  const statOf = (id) => C.stats.find((s) => s.id === id);

  function renderPlay(c) {
    C = c;
    R = store.get('run', null);
    if (!R || R.id !== c.id || R.done || !c.nodes[R.node]) { R = newRun(c); saveRun(); }
    document.title = t(c.title) + ' · Ek Din';
    app.innerHTML = '<div class="play" style="' + themeVars(c) + '">' +
      '<div class="sky" id="sky"><div class="sky-l" data-l="a"></div><div class="sky-l" data-l="b"></div><div class="stars" id="stars"></div>' +
      '<div class="sun" id="sun"></div><div class="scene" id="scene"></div>' +
      '<div class="sky-ui"><a class="ib" href="#home" aria-label="' + esc(ui('close')) + '">' + icon('close') + '</a>' +
      '<div class="prog" id="prog" aria-hidden="true"></div>' +
      (canSpeak ? '<button type="button" class="ib" id="speak" aria-label="' + esc(ui('readAloud')) + '" aria-pressed="false">' + icon('speaker') + '</button>' : '<span class="ib-sp"></span>') +
      '</div><div class="clock"><p class="clk" id="clk"></p><p class="plc" id="plc"></p></div></div>' +
      '<div class="meters" id="meters"></div><main class="stage" id="stage" tabindex="-1"></main></div>';
    const sp = app.querySelector('#speak');
    if (sp) sp.addEventListener('click', () => (speaking ? stopSpeech() : speakText(currentReadText())));
    renderMeters();
    showNode(true);
  }

  function setSky(time) {
    const h = A.hour(time);
    const sky = app.querySelector('#sky');
    if (!sky) return;
    const back = skyFront === 'a' ? 'b' : 'a';
    const lb = sky.querySelector('[data-l="' + back + '"]'), lf = sky.querySelector('[data-l="' + skyFront + '"]');
    lb.style.background = A.skyCss(h);
    lb.classList.add('on');
    lf.classList.remove('on');
    skyFront = back;
    const p = A.sunPos(h), sun = sky.querySelector('#sun');
    sun.style.left = p.x + '%';
    sun.style.top = p.y + '%';
    sun.classList.toggle('moon', !p.sun);
    const L = A.sky(h).light;
    const st = sky.querySelector('#stars');
    if (!st.firstChild) st.innerHTML = A.stars(0);
    st.style.opacity = L < 0.5 ? String(1 - L * 2) : '0';
    sky.querySelector('#scene').innerHTML = A.scene(C.scene, h, { accent: C.theme, label: t(C.title) });
    sky.classList.toggle('night', L < 0.42);
    const f = fmtTime(time);
    app.querySelector('#clk').innerHTML = f.pre ? '<small>' + esc(f.sub) + '</small> ' + esc(f.main) : esc(f.main) + ' <small>' + esc(f.sub) + '</small>';
  }

  function renderProg() {
    const shape = shapeOf(C), done = R.log.length;
    app.querySelector('#prog').innerHTML = shape.map((k, i) =>
      '<i class="' + (k === 'task' ? 'tk ' : '') + (i < done ? 'd' : i === done ? 'c' : '') + '">' + (k === 'task' ? icon('bolt', 11) : '') + '</i>').join('');
  }

  function renderMeters(deltas) {
    const m = app.querySelector('#meters');
    if (!m) return;
    if (!m.firstChild) {
      m.innerHTML = C.stats.map((s) => '<div class="m" data-s="' + s.id + '"><span class="mi">' + icon(s.icon, 18) + '</span><span class="ml">' + esc(t(s.label)) +
        '</span><span class="mb" role="progressbar" aria-valuemin="0" aria-valuemax="10" aria-label="' + esc(t(s.label)) + '"><i></i></span><span class="mv"></span></div>').join('');
    }
    C.stats.forEach((s) => {
      const el = m.querySelector('[data-s="' + s.id + '"]'), v = R.stats[s.id];
      el.querySelector('.mb i').style.width = (v * 10) + '%';
      el.querySelector('.mb').setAttribute('aria-valuenow', v);
      el.querySelector('.mv').textContent = v;
      el.classList.toggle('low', v <= 3);
    });
    (deltas || []).forEach((d) => {
      if (!d[1]) return;
      const el = m.querySelector('[data-s="' + d[0] + '"]');
      el.classList.remove('up', 'dn');
      void el.offsetWidth;
      el.classList.add(d[1] > 0 ? 'up' : 'dn');
      const f = document.createElement('span');
      f.className = 'mf ' + (d[1] > 0 ? 'up' : 'dn');
      f.textContent = (d[1] > 0 ? '+' : '') + d[1];
      el.appendChild(f);
      setTimeout(() => f.remove(), 1500);
    });
  }

  const chips = (d) => {
    const items = (d || []).filter((x) => x[1]);
    if (!items.length) return '';
    return '<div class="deltas">' + items.map((x) => {
      const s = statOf(x[0]);
      return '<span class="dc ' + (x[1] > 0 ? 'up' : 'dn') + '">' + icon(s.icon, 15) + (x[1] > 0 ? '+' : '') + x[1] + ' ' + esc(t(s.label)) + '</span>';
    }).join('') + '</div>';
  };
  const realBox = (txt, check) => '<div class="real"><div class="real-h">' + icon('book', 18) + '<b>' + esc(ui('inRealLife')) + '</b>' + badge(check) + '</div><p>' + esc(t(txt)) + '</p></div>';

  function showNode(first) {
    cleanup();
    const n = C.nodes[R.node];
    if (!n || R.node === 'end') return finishRun();
    setSky(n.time);
    renderProg();
    app.querySelector('#plc').textContent = t(n.place);
    const st = app.querySelector('#stage');
    if (!first) window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });

    if (n.type === 'scene') {
      const isStart = R.node === C.start;
      st.innerHTML = '<article class="card-s">' + (isStart && C.persona ? '<p class="role">' + esc(t(C.persona)) + '</p>' : '') +
        '<p class="txt">' + esc(t(n.text)) + '</p>' +
        (isStart ? '<div class="matters"><p>' + esc(ui('todayMatters')) + '</p><ul>' + C.stats.map((s) => '<li>' + icon(s.icon, 18) + esc(t(s.label)) + '</li>').join('') + '</ul></div>' : '') +
        '</article><button type="button" class="btn big go" id="go">' + esc(isStart ? ui('begin') : ui('continue')) + icon('arrow') + '</button>';
      st.querySelector('#go').addEventListener('click', () => { R.node = nextOf(n.next); saveRun(); showNode(); });
    } else if (n.type === 'choice') {
      const dn = R.log.filter((x) => C.nodes[x.n] && C.nodes[x.n].type === 'choice').length + (R.pending && R.pending.n === R.node ? 0 : 1);
      const total = shapeOf(C).filter((k) => k === 'choice').length;
      st.innerHTML = '<p class="dlabel">' + esc(ui('decision', { n: dn, total })) + '</p>' +
        '<article class="card-s"><p class="txt">' + esc(t(n.text)) + '</p></article>' +
        '<div class="choices">' + n.choices.map((ch, i) => '<button type="button" class="ch" data-i="' + i + '"><span class="lt">' + 'ABC'[i] + '</span><span class="cl">' + esc(t(ch.label)) + '</span></button>').join('') + '</div><div id="out"></div>';
      st.querySelector('.choices').addEventListener('click', (e) => {
        const b = e.target.closest('.ch');
        if (b && !b.disabled && !(R.pending && R.pending.n === R.node)) choose(+b.dataset.i);
      });
      if (R.pending && R.pending.n === R.node) showOutcome(n, R.pending.c, true);
    } else if (n.type === 'task') {
      st.innerHTML = '<p class="dlabel task">' + icon('bolt', 16) + esc(ui('skillTask')) + '</p>' +
        '<article class="card-s"><p class="txt">' + esc(t(n.text)) + '</p></article><div class="wbox" id="wbox"></div>' +
        '<button type="button" class="skip" id="skip">' + esc(ui('skip')) + '</button><div id="out"></div>';
      if (R.pending && R.pending.n === R.node) {
        st.querySelector('#skip').remove();
        st.querySelector('#wbox').remove();
        showTaskOutcome(n, R.pending.res);
      } else {
        const wb = st.querySelector('#wbox');
        let fired = false;
        const finish = (res) => { if (fired) return; fired = true; taskDone(n, res); };
        const w = (E.widgets[n.widget] || E.widgets.dose)(wb, n.data, kit, finish);
        cleanupFns.push(() => w && w.destroy && w.destroy());
        st.querySelector('#skip').addEventListener('click', () => finish({ skipped: true, score: 0 }));
      }
    }
    if (!first) st.focus({ preventScroll: true });
  }

  function choose(i) {
    const n = C.nodes[R.node], ch = n.choices[i];
    const d = applyFx(ch.fx);
    if (ch.set) R.flags.push(ch.set);
    R.log.push({ n: R.node, c: i });
    R.pending = { n: R.node, c: i, d };
    saveRun();
    renderMeters(d);
    renderProg();
    showOutcome(n, i);
  }

  function showOutcome(n, i, restored) {
    const ch = n.choices[i], st = app.querySelector('#stage');
    st.querySelectorAll('.ch').forEach((b) => {
      b.disabled = true;
      b.classList.add(+b.dataset.i === i ? 'sel' : 'dim');
      if (+b.dataset.i === i) b.setAttribute('aria-pressed', 'true');
    });
    const nx = nextOf(ch.next || n.next);
    const out = st.querySelector('#out');
    out.innerHTML = '<section class="out" aria-live="polite"><h3>' + esc(ui('whatHappened')) + '</h3><p class="out-t">' + esc(t(ch.out)) + '</p>' +
      chips(R.pending && R.pending.d) + realBox(ch.real, ch.check) +
      (ch.pro ? '<p class="pro">' + icon('star', 18) + esc(ui('proPick')) + '</p>' : '') +
      '<button type="button" class="btn big go" id="go">' + esc(nx === 'end' ? ui('seeDay') : ui('continue')) + icon('arrow') + '</button></section>';
    out.querySelector('#go').addEventListener('click', () => { R.pending = null; R.node = nx; saveRun(); showNode(); });
    if (!restored) setTimeout(() => out.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }), 60);
  }

  function taskDone(n, res) {
    const fx = res.skipped ? null : (res.score >= 0.6 ? (n.fx && n.fx.win) : (n.fx && n.fx.lose));
    const d = applyFx(fx);
    R.log.push({ n: R.node, s: res.skipped ? null : Math.round(res.score * 100) / 100 });
    R.pending = { n: R.node, res: { skipped: !!res.skipped, score: res.score, msg: res.msg || [] }, d };
    saveRun();
    renderMeters(d);
    renderProg();
    const sk = app.querySelector('#skip');
    if (sk) sk.remove();
    if (res.skipped) { const wb = app.querySelector('#wbox'); if (wb) wb.remove(); }
    showTaskOutcome(n, R.pending.res);
  }
  function showTaskOutcome(n, res) {
    const out = app.querySelector('#out');
    const msg = res.skipped ? ui('skipped') : (res.msg || []).map((m) => ui(m.k, m.v)).join('');
    out.innerHTML = '<section class="out" aria-live="polite"><h3>' + esc(ui('taskDone')) + '</h3><p class="out-t">' + esc(msg) + '</p>' +
      chips(R.pending && R.pending.d) + realBox(n.real, n.check) +
      '<button type="button" class="btn big go" id="go">' + esc(ui('continue')) + icon('arrow') + '</button></section>';
    out.querySelector('#go').addEventListener('click', () => { R.pending = null; R.node = nextOf(n.next); saveRun(); showNode(); });
    setTimeout(() => out.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' }), 60);
  }

  function finishRun() {
    const end = C.endings.find((e) => cond(e.if)) || C.endings[C.endings.length - 1];
    const pp = store.get('pp', {}), prev = pp[C.id] || {};
    pp[C.id] = { ending: end.id, stats: R.stats, log: R.log, secs: Math.round((Date.now() - R.t0) / 1000), at: Date.now(), feel: prev.feel || null, runs: (prev.runs || 0) + 1 };
    store.set('pp', pp);
    R.done = true;
    saveRun();
    go('report-' + C.id);
  }

  /* ---------- read aloud ---------- */
  const canSpeak = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';
  const reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  let speaking = false;
  function currentReadText() {
    const st = app.querySelector('#stage');
    if (!st) return '';
    const out = st.querySelector('.out');
    if (out) return out.innerText.replace(/\s+/g, ' ');
    const parts = [];
    st.querySelectorAll('.role, .txt').forEach((p) => parts.push(p.textContent));
    st.querySelectorAll('.ch').forEach((b) => parts.push(b.querySelector('.lt').textContent + '. ' + b.querySelector('.cl').textContent));
    return parts.join('. ');
  }
  function setSpeakBtn() {
    const b = document.getElementById('speak');
    if (!b) return;
    b.innerHTML = icon(speaking ? 'stop' : 'speaker');
    b.setAttribute('aria-pressed', speaking);
    b.setAttribute('aria-label', ui(speaking ? 'stopReading' : 'readAloud'));
  }
  function speakText(text) {
    if (!canSpeak || !text) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
      const vs = speechSynthesis.getVoices() || [];
      const want = lang === 'hi' ? ['hi'] : ['en-in', 'en-gb', 'en'];
      let v = null;
      for (let i = 0; i < want.length && !v; i++) v = vs.find((x) => (x.lang || '').toLowerCase().replace('_', '-').indexOf(want[i]) === 0);
      if (v) u.voice = v;
      u.rate = 0.95;
      u.onend = u.onerror = () => { speaking = false; setSpeakBtn(); };
      speaking = true;
      speechSynthesis.speak(u);
      setSpeakBtn();
    } catch (e) { speaking = false; }
  }
  function stopSpeech() {
    try { if (canSpeak) speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    speaking = false;
    setSpeakBtn();
  }

  /* =====================================================================
     REPORT
     ===================================================================== */
  /* Link only to a real public address: never a local file path or a sandboxed frame.
     A deployment can set window.EK_SHARE_URL to its public address. */
  function shareUrl(c) {
    let base = window.EK_SHARE_URL || '';
    if (!base && /^https?:$/.test(location.protocol) && window.self === window.top && !/^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(location.hostname)) base = location.href.split('#')[0];
    return base ? base.split('#')[0] + '#play-' + c.id : '';
  }
  function shareTextFor(c, end) {
    const url = shareUrl(c);
    return ui('shareText', { title: t(c.title), ending: t(end.title), path: t(c.report.pathShort) }) + (url ? ui('shareLink', { url }) : '');
  }
  function renderReport(c) {
    const pp = store.get('pp', {}), rec = pp[c.id];
    const end = rec && c.endings.find((e) => e.id === rec.ending);
    const rp = c.report;
    document.title = t(c.title) + ' · Ek Din';
    let h = topbar() + '<div class="rep" style="' + themeVars(c) + '">';

    h += '<section class="rep-hero"><div class="rep-art">' + A.scene(c.scene, end ? 19.1 : 9, { sky: true, accent: c.theme, label: t(c.title) }) + '</div><div class="rep-card">';
    if (end) {
      h += '<div class="rep-top"><div class="rep-seal">' + A.seal(c.stats[0].icon, end.mood, c.theme) + '</div><div><p class="rep-k">' + esc(ui('yourDayAs', { title: t(c.title) })) + '</p>' +
        '<h1>' + esc(t(end.title)) + '</h1></div></div><p class="rep-t">' + esc(t(end.text)) + '</p>' +
        '<div class="rep-stats">' + c.stats.map((s) => '<div class="m' + (rec.stats[s.id] <= 3 ? ' low' : '') + '"><span class="mi">' + icon(s.icon, 18) + '</span><span class="ml">' + esc(t(s.label)) + '</span><span class="mb"><i style="width:' + rec.stats[s.id] * 10 + '%"></i></span><span class="mv">' + rec.stats[s.id] + '</span></div>').join('') + '</div>' +
        '<p class="rep-time">' + icon('clock', 16) + esc(ui('livedIn', { time: fmtDur(rec.secs) })) + '</p>';
    } else {
      h += '<p class="rep-k">' + esc(t(c.title)) + '</p><h1>' + esc(ui('notLived')) + '</h1><p class="rep-t">' + esc(t(c.hook)) + '</p>' +
        '<a class="btn big" href="#play-' + c.id + '">' + icon('play') + '<span>' + esc(ui('liveNow')) + '</span></a>';
    }
    h += '</div></section><div class="rep-body">';

    if (end) {
      const picks = rec.log.filter((x) => c.nodes[x.n] && c.nodes[x.n].type === 'choice');
      h += '<section class="sec"><h2>' + icon('check') + esc(ui('yourChoices')) + '</h2><ol class="recap">' + picks.map((x) => {
        const n = c.nodes[x.n], ch = n.choices[x.c], pro = n.choices.find((y) => y.pro);
        return '<li><span class="rc-t">' + esc(timeText(n.time)) + '</span><div><p class="rc-p">' + esc(t(n.place)) + '</p><p><b>' + esc(ui('youChose')) + ':</b> ' + esc(t(ch.label)) + '</p>' +
          (ch.pro ? '<p class="rc-pro same">' + icon('check', 16) + esc(ui('sameAsPro')) + '</p>' : pro ? '<p class="rc-pro">' + icon('star', 16) + '<span><b>' + esc(ui('proChose')) + ':</b> ' + esc(t(pro.label)) + '</span></p>' : '') + '</div></li>';
      }).join('') + '</ol>' +
        '<div class="feel"><p>' + esc(ui('feelQ')) + '</p><div class="feel-b">' +
        [['love', 'heart'], ['maybe', 'meh'], ['no', 'no']].map((f) => '<button type="button" data-feel="' + f[0] + '" aria-pressed="' + (rec.feel === f[0]) + '">' + icon(f[1]) + esc(ui('feel_' + f[0])) + '</button>').join('') +
        '</div><p class="feel-msg" aria-live="polite"></p></div></section>';
    }

    h += '<section class="sec pay"><h2>' + icon('rupee') + esc(ui('payTitle')) + '</h2><p class="sub">' + esc(ui('paySub')) + '</p><ol class="ladder">' +
      rp.salary.map((s, i) => '<li class="rung r' + i + '"><span class="lv">' + esc(t(s.level)) + '</span><b class="amt">' + esc(t(s.range)) + '</b>' + badge(s.check) + '<p>' + esc(t(s.note)) + '</p></li>').join('') + '</ol></section>';

    h += '<section class="sec path"><h2>' + icon('route') + esc(ui('pathTitle')) + '</h2><dl class="keys">' +
      '<div><dt>' + esc(ui('pathPick')) + '</dt><dd>' + esc(t(c.facts.stream)) + '</dd></div>' +
      '<div><dt>' + esc(ui('pathExam')) + '</dt><dd>' + esc(t(c.facts.exam)) + '</dd></div>' +
      '<div><dt>' + esc(ui('pathYears')) + '</dt><dd>' + esc(t(c.facts.years)) + '</dd></div></dl><ol class="tl">' +
      rp.roadmap.map((s) => '<li><span class="when">' + esc(t(s.when)) + '</span><div class="what"><h3>' + esc(t(s.title)) + '</h3><p>' + esc(t(s.text)) + '</p>' + (s.check ? badge(s.check) : '') + '</div></li>').join('') + '</ol></section>';

    h += '<section class="sec reality"><h2>' + icon('scale') + esc(ui('realityTitle')) + '</h2><div class="two">' +
      '<div class="col good"><h3>' + icon('heart', 18) + esc(ui('good')) + '</h3><ul>' + rp.good.map((x) => '<li>' + esc(t(x)) + '</li>').join('') + '</ul></div>' +
      '<div class="col hard"><h3>' + icon('bolt', 18) + esc(ui('hard')) + '</h3><ul>' + rp.hard.map((x) => '<li>' + esc(t(x)) + '</li>').join('') + '</ul></div></div></section>';

    const todo = (store.get('todo', {})[c.id]) || [];
    h += '<section class="sec start"><h2>' + icon('bolt') + esc(ui('startTitle')) + '</h2><ul class="todo">' +
      rp.startNow.map((x, i) => '<li><label><input type="checkbox" data-todo="' + i + '"' + (todo[i] ? ' checked' : '') + '><span>' + esc(t(x)) + '</span></label></li>').join('') + '</ul></section>';

    h += '<section class="sec related"><h2>' + icon('sun') + esc(ui('relatedTitle')) + '</h2><div class="rel">' +
      (rp.related || []).map((id) => { const o = E.get(id); return o ? '<a class="rchip" href="#play-' + o.id + '" style="' + themeVars(o) + '">' + icon('play', 14) + esc(t(o.title)) + '</a>' : ''; }).join('') +
      (rp.alsoTry || []).map((x) => '<span class="rchip plain">' + esc(t(x)) + '</span>').join('') + '</div></section>';

    h += '<section class="sec sources"><details><summary>' + icon('book') + esc(ui('sourcesTitle')) + ' (' + rp.sources.length + ')</summary><ul>' +
      rp.sources.map((s) => '<li>' + badge(s.check) + '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(t(s.label)) + '</a></li>').join('') + '</ul></details></section>';

    if (end) {
      const st = shareTextFor(c, end);
      h += '<section class="sec share"><h2>' + icon('chat') + esc(ui('shareTitle')) + '</h2><p class="share-text" id="stext">' + esc(st) + '</p><div class="share-row">' +
        '<a class="btn wa" href="https://wa.me/?text=' + encodeURIComponent(st) + '" target="_blank" rel="noopener">' + icon('chat') + '<span>' + esc(ui('shareWa')) + '</span></a>' +
        '<button type="button" class="btn ghost" id="copy">' + icon('copy') + '<span>' + esc(ui('copy')) + '</span></button>' +
        '<button type="button" class="btn ghost" id="card">' + icon('image') + '<span>' + esc(ui('saveCard')) + '</span></button></div><p class="share-msg" id="smsg" aria-live="polite"></p></section>';
    }
    h += '<nav class="rep-nav"><a class="btn big" href="#play-' + c.id + '" id="again">' + icon('refresh') + '<span>' + esc(ui('playAgain')) + '</span></a><a class="btn ghost big" href="#home">' + icon('arrow') + '<span>' + esc(ui('another')) + '</span></a></nav>';
    h += '</div></div>' + footer();
    app.innerHTML = h;
    window.scrollTo(0, 0);

    const again = app.querySelector('#again');
    if (again) again.addEventListener('click', () => { const r = store.get('run', null); if (r && r.id === c.id) store.del('run'); });
    app.querySelectorAll('[data-feel]').forEach((b) => b.addEventListener('click', () => {
      const p = store.get('pp', {});
      if (!p[c.id]) return;
      p[c.id].feel = b.dataset.feel;
      store.set('pp', p);
      app.querySelectorAll('[data-feel]').forEach((x) => x.setAttribute('aria-pressed', x === b));
      app.querySelector('.feel-msg').textContent = ui('feelThanks');
    }));
    app.querySelectorAll('[data-todo]').forEach((cb) => cb.addEventListener('change', () => {
      const all = store.get('todo', {}), list = all[c.id] || [];
      list[+cb.dataset.todo] = cb.checked;
      all[c.id] = list;
      store.set('todo', all);
    }));
    const msg = app.querySelector('#smsg');
    const copyB = app.querySelector('#copy');
    if (copyB) copyB.addEventListener('click', () => {
      const text = app.querySelector('#stext').textContent;
      const ok = () => { msg.textContent = ui('copied'); };
      const fail = () => { msg.textContent = ui('copyFail'); selectText(app.querySelector('#stext')); };
      try { navigator.clipboard.writeText(text).then(ok, fail); } catch (e) { fail(); }
    });
    const cardB = app.querySelector('#card');
    if (cardB) cardB.addEventListener('click', () => {
      cardB.disabled = true;
      makeCard(c, end).then((r) => {
        let fig = app.querySelector('.card-prev');
        if (!fig) { fig = document.createElement('figure'); fig.className = 'card-prev'; msg.after(fig); }
        fig.innerHTML = '<img alt="' + esc(t(c.title) + ' · ' + t(end.title)) + '" src="' + URL.createObjectURL(r.blob) + '"><figcaption>' + esc(ui('cardHint')) + '</figcaption>';
        if (!r.saved) fig.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
      }).catch(() => { msg.textContent = ui('cardFail'); }).then(() => { cardB.disabled = false; });
    });
  }
  function selectText(el) {
    try { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } catch (e) { /* ignore */ }
  }

  /* A 1080×1350 picture of the day, for WhatsApp status */
  function wrapText(x, text, X, Y, maxW, lh, maxLines) {
    const words = String(text).split(' ');
    let line = '', n = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (x.measureText(test).width > maxW && line) {
        x.fillText(line, X, Y + n * lh);
        line = words[i];
        if (++n >= maxLines - 1) { line = words.slice(i).join(' '); break; }
      } else line = test;
    }
    while (line && x.measureText(line).width > maxW) line = line.slice(0, -2) + '…';
    x.fillText(line, X, Y + n * lh);
    return Y + (n + 1) * lh;
  }
  async function makeCard(c, end) {
    const W = 1080, H = 1350, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const x = cv.getContext('2d');
    x.fillStyle = c.theme; x.fillRect(0, 0, W, H);
    const svg = A.scene(c.scene, 18.3, { sky: true, accent: '#ffffff', fit: 'xMidYMid slice' }).replace('<svg class="scn"', '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="600"');
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    await (img.decode ? img.decode() : new Promise((res, rej) => { img.onload = res; img.onerror = rej; }));
    x.drawImage(img, 0, 0, W, 600);
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { /* ignore */ }
    const D = '"Baloo 2", "Mukta", system-ui, sans-serif', B = '"Mukta", system-ui, sans-serif';
    x.fillStyle = '#ffffff';
    x.font = '600 40px ' + B; x.fillText(ui('yourDayAs', { title: t(c.title) }), 72, 690);
    x.font = '800 92px ' + D;
    let y = wrapText(x, t(end.title), 72, 790, 936, 96, 2);
    x.font = '400 38px ' + B; x.globalAlpha = 0.92;
    y = wrapText(x, t(end.text), 72, y + 10, 936, 52, 4);
    x.globalAlpha = 1;
    x.fillStyle = 'rgba(255,255,255,.16)';
    x.beginPath(); if (x.roundRect) x.roundRect(72, 1040, 936, 180, 28); else x.rect(72, 1040, 936, 180); x.fill();
    x.fillStyle = '#ffffff';
    x.font = '700 34px ' + B; x.fillText(ui('pathTitle'), 108, 1098);
    x.font = '500 36px ' + B; wrapText(x, t(c.report.pathShort), 108, 1152, 870, 48, 2);
    x.font = '800 46px ' + D; x.fillText('Ek Din · एक दिन', 72, 1296);
    const blob = await new Promise((res) => cv.toBlob(res, 'image/png'));
    if (!blob) throw new Error('no blob');
    /* Inside a sandboxed frame, sharing files and downloads are blocked: show the picture to long-press instead. */
    if (window.self !== window.top) return { blob, saved: false };
    const name = 'ek-din-' + c.id + '.png';
    try {
      const file = new File([blob], name, { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], text: shareTextFor(c, end) });
        return { blob, saved: true };
      }
    } catch (e) { if (e && e.name === 'AbortError') return { blob, saved: true }; }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    return { blob, saved: true };
  }

  /* =====================================================================
     PASSPORT
     ===================================================================== */
  function renderPassport() {
    document.title = ui('ppTitle') + ' · Ek Din';
    const pp = store.get('pp', {});
    const n = E.careers.filter((c) => pp[c.id]).length;
    const feelTxt = (f) => (f ? icon(f === 'love' ? 'heart' : f === 'maybe' ? 'meh' : 'no', 16) + esc(ui('feel_' + f)) : '–');
    app.innerHTML = topbar() + '<main class="band pp"><div class="wrap"><h1>' + esc(ui('ppTitle')) + '</h1><p class="sub">' + esc(ui('ppSub', { n, total: E.careers.length })) + '</p>' +
      (n ? '' : '<p class="empty">' + esc(ui('ppEmpty')) + '</p>') +
      '<div class="stamps">' + E.careers.map((c) => {
        const r = pp[c.id], end = r && c.endings.find((e) => e.id === r.ending);
        return '<a class="stamp' + (r ? ' got' : '') + '" href="#' + (r ? 'report-' : 'play-') + c.id + '" style="' + themeVars(c) + '"><span class="st-seal">' +
          (r ? A.seal(c.stats[0].icon, end.mood, c.theme) : icon(c.stats[0].icon, 34)) + '</span><b>' + esc(t(c.title)) + '</b><span>' + (r ? esc(t(end.title)) + ' · ' + esc(fmtDate(r.at)) : esc(ui('notYet'))) + '</span></a>';
      }).join('') + '</div>' +
      '<h2>' + esc(ui('compareTitle')) + '</h2><div class="scroll"><table class="cmp stack"><thead><tr><th>' + esc(ui('c_career')) + '</th><th>' + esc(ui('c_stream')) + '</th><th>' + esc(ui('c_exam')) + '</th><th>' + esc(ui('c_years')) + '</th><th>' + esc(ui('c_pay')) + '</th><th>' + esc(ui('c_feel')) + '</th></tr></thead><tbody>' +
      E.careers.map((c) => {
        const r = pp[c.id];
        return '<tr' + (r ? '' : ' class="nl"') + '><td data-l="' + esc(ui('c_career')) + '"><a href="#report-' + c.id + '" style="' + themeVars(c) + '">' + esc(t(c.title)) + '</a></td>' +
          '<td data-l="' + esc(ui('c_stream')) + '">' + esc(t(c.facts.stream)) + '</td><td data-l="' + esc(ui('c_exam')) + '">' + esc(t(c.facts.exam)) + '</td>' +
          '<td data-l="' + esc(ui('c_years')) + '">' + esc(t(c.facts.years)) + '</td><td data-l="' + esc(ui('c_pay')) + '" class="nw">' + esc(t(c.facts.start)) + '</td>' +
          '<td data-l="' + esc(ui('c_feel')) + '" class="feelc">' + (r ? feelTxt(r.feel) : '–') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      (n ? '<button type="button" class="btn ghost" id="reset">' + esc(ui('reset')) + '</button>' : '') + '</div></main>' + footer();
    const rb = app.querySelector('#reset');
    if (rb) rb.addEventListener('click', () => {
      if (!rb.classList.contains('sure')) { rb.classList.add('sure'); rb.textContent = ui('resetSure'); return; }
      store.del('pp'); store.del('run'); store.del('todo');
      renderPassport();
    });
  }

  /* =====================================================================
     METHOD
     ===================================================================== */
  function renderMethod() {
    document.title = ui('mTitle') + ' · Ek Din';
    app.innerHTML = topbar() + '<main class="band method"><div class="wrap narrow"><h1>' + esc(ui('mTitle')) + '</h1><p class="lead">' + esc(ui('mLead')) + '</p><ol class="msteps">' +
      [['search', 'm1'], ['doc', 'm2'], ['check', 'm3'], ['info', 'm4']].map((s) => '<li><span class="si">' + icon(s[0], 24) + '</span><div><h2>' + esc(ui(s[1] + 't')) + '</h2><p>' + esc(ui(s[1])) + '</p></div></li>').join('') +
      '</ol><h2>' + esc(ui('mLabels')) + '</h2><ul class="mlabels">' + ['ok', 'varies', 'unsure'].map((l) => '<li>' + badge(l) + '<p>' + esc(ui('fbx_' + l)) + '</p></li>').join('') + '</ul>' +
      '<div class="mclass"><h2>' + icon('people') + esc(ui('mClass')) + '</h2><p>' + esc(ui('mClassText')) + '</p></div>' +
      '<p class="sub">' + esc(ui('checkedOn', { date: E.checkedOn })) + '</p></div></main>' + footer();
  }

  /* ---------- fact-label sheet ---------- */
  function openSheet(lv) {
    let sh = document.getElementById('sheet');
    if (!sh) {
      sh = document.createElement('div');
      sh.id = 'sheet';
      sh.className = 'sheet';
      document.body.appendChild(sh);
      sh.addEventListener('click', (e) => { if (e.target === sh || e.target.closest('.sheet-x')) closeSheet(); });
    }
    sh.innerHTML = '<div class="sheet-in" role="dialog" aria-modal="true" aria-labelledby="shh"><h3 id="shh" class="fb fb-' + lv + ' big">' + icon(lv === 'ok' ? 'check' : lv === 'varies' ? 'tilde' : 'question', 18) + esc(ui('fb_' + lv)) + '</h3>' +
      '<p>' + esc(ui('fbx_' + lv)) + '</p><div class="sheet-a"><a href="#method" class="lnk">' + esc(ui('method')) + '</a><button type="button" class="btn sheet-x">' + esc(ui('gotIt')) + '</button></div></div>';
    sh.classList.add('open');
    sh.querySelector('.sheet-x').focus();
  }
  function closeSheet() { const sh = document.getElementById('sheet'); if (sh) sh.classList.remove('open'); }

  /* ---------- global events ---------- */
  document.addEventListener('click', (e) => {
    const l = e.target.closest('[data-lang]');
    if (l) { setLang(l.dataset.lang); return; }
    const f = e.target.closest('[data-fb]');
    if (f) { e.preventDefault(); openSheet(f.dataset.fb); return; }
    const a = e.target.closest('a[href="#method"]');
    if (a) closeSheet();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });
  window.addEventListener('hashchange', route);

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol) && window.self === window.top && !window.EK_SINGLE_FILE) {
    window.addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
  }

  /* keep an in-progress day across live reloads of a hosted artifact */
  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) { try { hot.snapshot(() => ({ run: store.get('run', null) })); } catch (e) { /* ignore */ } }
  const start = (data) => { if (data && data.run && !store.get('run', null)) store.set('run', data.run); route(); };
  if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});
})();
