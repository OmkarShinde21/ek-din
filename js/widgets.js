/* Ek Din — "try the real skill" tasks.
   Each widget: (el, data, kit, done) → { destroy() }.
   kit = { t, ui, icon, esc }. done({ score: 0..1, msg: [{ k: uiKey, v: vars }] }). */
(function () {
  'use strict';
  const W = window.EkDin.widgets;
  const num = (n) => String(Math.round(n * 1000) / 1000);
  const rot = (arr, k) => arr.slice(k % arr.length).concat(arr.slice(0, k % arr.length));

  /* ---------------- Wildlife vet: dart dose ---------------- */
  W.dose = function (el, d, kit, done) {
    const mg = d.kg * d.rate, ml = mg / d.conc;
    const sets = [rot([mg / 10, mg, mg * 10], 1), rot([ml * 10, ml / 10, ml], 1)];
    let step = 0, miss = 0, fill = 0, over = false;

    const syringe = (v) => {
      const w = Math.max(0, Math.min(1, v)) * 180;
      let ticks = '';
      for (let i = 0; i <= 10; i++) {
        const x = 20 + i * 18;
        ticks += `<path d="M${x} 50v${i % 5 ? -6 : -11}" stroke="#3a3f4b" stroke-width="1.4"/>`;
      }
      return `<svg class="syr" viewBox="0 0 260 74" role="img" aria-label="${kit.esc(kit.ui('dose_syr'))}">
        <path d="M20 35H3" stroke="#9aa1ad" stroke-width="2.2" stroke-linecap="round"/>
        <rect x="20" y="20" width="180" height="30" rx="4" fill="#ffffff" stroke="#3a3f4b" stroke-width="2.4"/>
        <rect class="syr-fill" x="21.5" y="21.5" width="${w.toFixed(1)}" height="27" fill="var(--th)" opacity=".6"/>
        ${ticks}
        <rect x="${(20 + w).toFixed(1)}" y="21" width="5" height="28" fill="#3a3f4b"/>
        <path d="M${(25 + w).toFixed(1)} 35H238" stroke="#3a3f4b" stroke-width="4"/>
        <rect x="236" y="17" width="8" height="36" rx="2" fill="#3a3f4b"/>
        <text x="20" y="68" font-size="11" fill="currentColor">0</text>
        <text x="104" y="68" font-size="11" fill="currentColor">0.5</text>
        <text x="190" y="68" font-size="11" fill="currentColor">1 mL</text>
      </svg>`;
    };
    const scale = `<div class="dose-scale" aria-label="${kit.esc(kit.ui('dose_scale'))}">
        <svg viewBox="0 0 120 80" aria-hidden="true"><rect x="8" y="64" width="104" height="10" rx="3" fill="#5b6472"/>
        <rect x="22" y="22" width="76" height="42" rx="3" fill="none" stroke="#8a7656" stroke-width="3"/>
        <path d="M34 22v42M46 22v42M58 22v42M70 22v42M82 22v42" stroke="#8a7656" stroke-width="2"/></svg>
        <div><b>${d.kg}.0 kg</b><small>${kit.esc(kit.ui('dose_scale'))}</small></div></div>`;

    function render() {
      const opts = sets[step];
      const unit = step === 0 ? 'mg' : 'mL';
      el.innerHTML = `<div class="wg wg-dose">
        <div class="dose-top">${scale}${syringe(fill)}</div>
        <p class="wq">${kit.esc(step === 0 ? kit.ui('dose_q1', { kg: d.kg, rate: d.rate }) : kit.ui('dose_q2', { conc: d.conc, mg: num(mg) }))}</p>
        <div class="opts">${opts.map((v) => `<button type="button" class="opt" data-v="${v}">${num(v)} ${unit}</button>`).join('')}</div>
        <p class="whint" aria-live="polite"></p>
        <p class="wnote">${kit.icon('info', 16)} ${kit.esc(kit.ui('dose_note'))}</p>
      </div>`;
    }
    function onClick(e) {
      const b = e.target.closest('.opt');
      if (!b || over || b.disabled) return;
      const v = +b.dataset.v, want = step === 0 ? mg : ml;
      if (Math.abs(v - want) < 1e-9) {
        b.classList.add('ok');
        el.querySelectorAll('.opt').forEach((x) => { x.disabled = true; });
        if (step === 0) {
          setTimeout(() => { step = 1; render(); }, 450);
        } else {
          over = true;
          fill = ml;
          const top = el.querySelector('.dose-top');
          top.innerHTML = scale + syringe(fill);
          setTimeout(() => done({
            score: miss === 0 ? 1 : miss === 1 ? 0.5 : 0,
            msg: [{ k: 'dose_done', v: { ml: num(ml), mg: num(mg), kg: d.kg } }]
          }), 650);
        }
      } else {
        miss++;
        b.classList.add('bad');
        b.disabled = true;
        el.querySelector('.whint').textContent = step === 0 ? kit.ui('dose_h1') : kit.ui('dose_h2', { mg: num(mg), conc: d.conc });
      }
    }
    el.addEventListener('click', onClick);
    render();
    return { destroy() { el.removeEventListener('click', onClick); } };
  };

  /* ---------------- Sound engineer: kill the mains hum ---------------- */
  W.hum = function (el, d, kit, done) {
    const target = d.target || 50, Q = 8, K = 8;
    const amps = Array.from({ length: K }, (_, i) => 1 / Math.pow(i + 1, 0.8));
    let f = d.start || 78, ac = null, master = null, notches = [], timer = 0, nextT = 0, step = 0;
    let playing = false, raf = 0, finished = false, lastInput = 0, tipTimer = 0, tipped = false, stopped = false;
    const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    el.innerHTML = `<div class="wg wg-hum">
      <div class="hum-scope"><canvas aria-hidden="true"></canvas><span class="hum-tag">${kit.esc(kit.ui('hum_spec'))}</span></div>
      <div class="hum-meter"><span>${kit.esc(kit.ui('hum_level'))}</span><b><i></i></b></div>
      <div class="hum-ctl">
        <label for="humf">${kit.esc(kit.ui('hum_filter'))} <output>${f.toFixed(1)} Hz</output></label>
        <div class="hum-row">
          <button type="button" class="ib2" data-n="-0.5" aria-label="-0.5 Hz">${kit.icon('minus')}</button>
          <input id="humf" type="range" min="30" max="120" step="0.5" value="${f}">
          <button type="button" class="ib2" data-n="0.5" aria-label="+0.5 Hz">${kit.icon('plus')}</button>
        </div>
      </div>
      <div class="hum-row2">
        <button type="button" class="btn hum-play">${kit.icon('speaker')} <span>${kit.esc(kit.ui('hum_listen'))}</span></button>
        <p class="hum-tip" aria-live="polite">${kit.esc(kit.ui('hum_mute'))}</p>
      </div>
    </div>`;

    const cv = el.querySelector('canvas'), ctx = cv.getContext('2d');
    const range = el.querySelector('input'), out = el.querySelector('output');
    const meter = el.querySelector('.hum-meter i'), tip = el.querySelector('.hum-tip');
    const playBtn = el.querySelector('.hum-play');
    const theme = (getComputedStyle(el).getPropertyValue('--th') || '#3b6fd6').trim();

    const notchMag = (x, c) => { const bw = c / (2 * Q), dx = x - c; return Math.abs(dx) / Math.sqrt(dx * dx + bw * bw); };
    const gainAt = (x) => { let g = 1; for (let j = 1; j <= K; j++) g *= notchMag(x, f * j); return g; };
    const residual = () => {
      let a = 0, b = 0;
      for (let k = 1; k <= K; k++) { const g = gainAt(target * k); a += Math.pow(amps[k - 1] * g, 2); b += Math.pow(amps[k - 1], 2); }
      return Math.sqrt(a / b);
    };

    function size() {
      const r = window.devicePixelRatio || 1;
      cv.width = Math.max(10, cv.clientWidth * r);
      cv.height = Math.max(10, cv.clientHeight * r);
    }
    const ro = window.ResizeObserver ? new ResizeObserver(() => { size(); draw(performance.now()); }) : null;
    if (ro) ro.observe(cv); else size();

    function draw(now) {
      const Wd = cv.width, H = cv.height, r = window.devicePixelRatio || 1, pad = 10 * r, base = H - 20 * r;
      ctx.clearRect(0, 0, Wd, H);
      const lx = (fr) => pad + (Math.log(fr) - Math.log(30)) / (Math.log(1000) - Math.log(30)) * (Wd - 2 * pad);
      const t = reduce ? 0 : now;
      // music bars
      const N = 56;
      for (let i = 0; i < N; i++) {
        const fr = 30 * Math.pow(1000 / 30, i / (N - 1));
        const env = Math.exp(-Math.pow((Math.log(fr) - Math.log(380)) / 0.9, 2));
        const amp = (0.12 + 0.6 * env) * (0.6 + 0.4 * Math.sin(t * 0.004 * (1 + (i % 5) * 0.3) + i)) * gainAt(fr);
        const x = lx(fr), h = amp * (base - 14 * r);
        ctx.fillStyle = theme;
        ctx.globalAlpha = 0.5;
        ctx.fillRect(x - 2 * r, base - h, 4 * r, h);
      }
      ctx.globalAlpha = 1;
      // hum spikes
      for (let k = 1; k <= K; k++) {
        const x = lx(target * k), g = gainAt(target * k), h = amps[k - 1] * g * (base - 10 * r) * (0.94 + (reduce ? 0 : 0.06 * Math.sin(now * 0.02 + k)));
        ctx.strokeStyle = '#e8412c';
        ctx.lineWidth = 3.2 * r;
        ctx.beginPath(); ctx.moveTo(x, base); ctx.lineTo(x, base - h); ctx.stroke();
      }
      // notch markers
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = 'rgba(255,255,255,.35)';
      ctx.lineWidth = 1 * r;
      for (let j = 1; j <= K; j++) {
        const fr = f * j;
        if (fr > 1000) break;
        const x = lx(fr);
        ctx.setLineDash([3 * r, 4 * r]);
        ctx.beginPath(); ctx.moveTo(x, 6 * r); ctx.lineTo(x, base); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.moveTo(x - 5 * r, base + 2 * r); ctx.lineTo(x + 5 * r, base + 2 * r); ctx.lineTo(x, base + 8 * r); ctx.fill();
      }
      // axis
      ctx.fillStyle = 'rgba(255,255,255,.75)';
      ctx.font = (11 * r) + 'px system-ui, sans-serif';
      ctx.textAlign = 'center';
      [50, 100, 200, 500].forEach((fr) => ctx.fillText(fr + ' Hz', lx(fr), H - 4 * r));
    }

    function update() {
      const res = residual();
      meter.style.width = Math.max(3, res * 100).toFixed(1) + '%';
      meter.parentElement.classList.toggle('low', res < 0.18);
      out.textContent = f.toFixed(1) + ' Hz';
      if (notches.length && ac) notches.forEach((n, j) => n.frequency.setTargetAtTime(f * (j + 1), ac.currentTime, 0.02));
      return res;
    }
    function loop(now) {
      if (stopped) return;
      draw(now);
      if (!finished && residual() < 0.18 && now - lastInput > 700) finish();
      raf = requestAnimationFrame(loop);
    }

    function build() {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ac = new AC();
      master = ac.createGain();
      master.gain.value = 0;
      const input = ac.createGain();
      let prev = input;
      for (let j = 1; j <= K; j++) {
        const n = ac.createBiquadFilter();
        n.type = 'notch'; n.Q.value = Q; n.frequency.value = f * j;
        prev.connect(n); prev = n; notches.push(n);
      }
      prev.connect(master); master.connect(ac.destination);
      const hum = ac.createOscillator(); hum.type = 'sawtooth'; hum.frequency.value = target;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1400;
      const hg = ac.createGain(); hg.gain.value = 0.2;
      hum.connect(lp); lp.connect(hg); hg.connect(input); hum.start();
      [130.81, 196.0].forEach((fr) => { // a soft tanpura-like drone
        const o = ac.createOscillator(), g = ac.createGain();
        o.type = 'sine'; o.frequency.value = fr; g.gain.value = 0.045;
        o.connect(g); g.connect(input); o.start();
      });
      const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
      const pat = [0, 2, 3, 4, 3, 2, 1, 2, 0, 2, 3, 5, 4, 3, 2, 3];
      nextT = ac.currentTime + 0.1;
      timer = setInterval(() => {
        if (!playing || !ac) return;
        while (nextT < ac.currentTime + 0.3) {
          const o = ac.createOscillator(), g = ac.createGain();
          o.type = 'triangle'; o.frequency.value = scale[pat[step++ % pat.length]];
          g.gain.setValueAtTime(0.0001, nextT);
          g.gain.exponentialRampToValueAtTime(0.16, nextT + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, nextT + 0.42);
          o.connect(g); g.connect(input); o.start(nextT); o.stop(nextT + 0.45);
          nextT += 0.26;
        }
      }, 90);
      return true;
    }
    function setPlaying(on) {
      try {
        if (on && !ac && !build()) return;
        if (!ac) return;
        playing = on;
        if (on) { ac.resume && ac.resume(); nextT = Math.max(nextT, ac.currentTime + 0.05); }
        master.gain.setTargetAtTime(on ? 0.55 : 0, ac.currentTime, 0.05);
        playBtn.querySelector('span').textContent = kit.ui(on ? 'hum_pause' : 'hum_listen');
        playBtn.classList.toggle('on', on);
      } catch (e) { /* audio is optional */ }
    }
    function finish() {
      if (finished) return;
      finished = true;
      range.disabled = true;
      el.querySelectorAll('.ib2').forEach((b) => { b.disabled = true; });
      setTimeout(() => setPlaying(false), 1600);
      done({ score: tipped ? 0.67 : 1, msg: [{ k: 'hum_done', v: { f: f.toFixed(1) } }] });
    }

    function setF(v) {
      f = Math.max(30, Math.min(120, v));
      range.value = f;
      lastInput = performance.now();
      update();
    }
    range.addEventListener('input', () => setF(+range.value));
    el.addEventListener('click', (e) => {
      const nb = e.target.closest('.ib2');
      if (nb && !nb.disabled) setF(f + +nb.dataset.n);
      if (e.target.closest('.hum-play')) setPlaying(!playing);
    });
    tipTimer = setTimeout(() => { if (!finished) { tipped = true; tip.textContent = kit.ui('hum_tip'); tip.classList.add('hot'); } }, 20000);
    update();
    raf = requestAnimationFrame(loop);

    return {
      destroy() {
        stopped = true;
        cancelAnimationFrame(raf);
        clearInterval(timer);
        clearTimeout(tipTimer);
        if (ro) ro.disconnect();
        try { if (ac) ac.close(); } catch (e) { /* ignore */ }
      }
    };
  };

  /* ---------------- Forensic accountant: spot the red flags ---------------- */
  W.ledger = function (el, d, kit, done) {
    const rows = d.rows, picked = new Set();
    let locked = false;
    el.innerHTML = `<div class="wg wg-led">
      <p class="led-rule">${kit.icon('info', 18)} <span>${kit.esc(kit.ui('led_rule'))}</span></p>
      <ul class="led-list">${rows.map((r, i) => `<li><button type="button" class="led-row" data-i="${i}" aria-pressed="false">
        <span class="led-date">${kit.esc(kit.t(r.date))}</span>
        <span class="led-v">${kit.esc(kit.t(r.vendor))}</span>
        <span class="led-amt">${kit.esc(r.amount)}</span>
        <span class="led-meta">${kit.esc(kit.ui('led_inv'))} ${kit.esc(r.inv)} · ${kit.esc(kit.ui('led_by'))}: ${kit.esc(kit.t(r.by))}</span>
        <span class="led-flag">${kit.icon('search', 18)}</span>
        <span class="led-why" hidden></span></button></li>`).join('')}</ul>
      <div class="led-bar"><span class="led-count" aria-live="polite">${kit.esc(kit.ui('led_count', { n: 0 }))}</span>
        <button type="button" class="btn led-go" disabled>${kit.esc(kit.ui('led_check'))}</button></div>
    </div>`;
    const count = el.querySelector('.led-count'), go = el.querySelector('.led-go');
    el.addEventListener('click', (e) => {
      if (locked) return;
      const b = e.target.closest('.led-row');
      if (b) {
        const i = +b.dataset.i;
        if (picked.has(i)) picked.delete(i);
        else if (picked.size < 3) picked.add(i);
        else { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); return; }
        b.setAttribute('aria-pressed', picked.has(i));
        count.textContent = kit.ui('led_count', { n: picked.size });
        go.disabled = picked.size !== 3;
        return;
      }
      if (e.target.closest('.led-go') && picked.size === 3) {
        locked = true;
        let tp = 0, fp = 0;
        el.querySelectorAll('.led-row').forEach((b2) => {
          const i = +b2.dataset.i, r = rows[i], why = b2.querySelector('.led-why');
          b2.disabled = true;
          let cls = '', label = '';
          if (r.flag && picked.has(i)) { tp++; cls = 'found'; label = kit.ui('led_found'); }
          else if (r.flag) { cls = 'missed'; label = kit.ui('led_missed'); }
          else if (picked.has(i)) { fp++; cls = 'fine'; label = kit.ui('led_fine'); }
          if (cls) {
            b2.classList.add(cls);
            why.hidden = false;
            why.innerHTML = `<b>${kit.esc(label)}.</b> ${kit.esc(kit.t(r.why))}`;
          }
        });
        go.disabled = true;
        const msg = [{ k: 'led_done', v: { tp } }];
        if (fp) msg.push({ k: 'led_fp', v: { fp } });
        done({ score: Math.max(0, tp - fp) / 3, msg });
      }
    });
    return { destroy() {} };
  };

  /* ---------------- Drone pilot: GO / NO-GO ---------------- */
  W.preflight = function (el, d, kit, done) {
    const checks = d.checks, total = checks.length;
    let i = 0, right = 0;
    function render() {
      const c = checks[i];
      el.innerHTML = `<div class="wg wg-pf">
        <div class="pf-head"><span>${kit.esc(kit.ui('pf_count', { n: i + 1, total }))}</span>
          <span class="pf-dots">${checks.map((_, k) => `<i class="${k < i ? 'd' : k === i ? 'c' : ''}"></i>`).join('')}</span></div>
        <div class="pf-card"><span class="pf-ic">${kit.icon(c.icon, 30)}</span>
          <div><h4>${kit.esc(kit.t(c.title))}</h4><p>${kit.esc(kit.t(c.reading))}</p></div></div>
        <div class="pf-btns">
          <button type="button" class="btn pf-go" data-a="1">${kit.icon('check')} ${kit.esc(kit.ui('pf_go'))}</button>
          <button type="button" class="btn pf-no" data-a="0">${kit.icon('close')} ${kit.esc(kit.ui('pf_nogo'))}</button>
        </div>
        <div class="pf-fb" aria-live="polite"></div>
      </div>`;
    }
    el.addEventListener('click', (e) => {
      const a = e.target.closest('[data-a]');
      if (a && !a.disabled) {
        const c = checks[i], ok = (a.dataset.a === '1') === c.go;
        if (ok) right++;
        el.querySelectorAll('[data-a]').forEach((b) => { b.disabled = true; });
        a.classList.add(ok ? 'ok' : 'bad');
        el.querySelector('.pf-fb').innerHTML = `<p class="${ok ? 'ok' : 'bad'}"><b>${kit.esc(kit.ui(ok ? 'pf_right' : 'pf_wrong'))}.</b> ${kit.esc(kit.t(c.why))}</p>
          <button type="button" class="btn pf-next">${kit.esc(kit.ui(i < total - 1 ? 'pf_next' : 'pf_finish'))} ${kit.icon('arrow', 18)}</button>`;
        const nx = el.querySelector('.pf-next');
        if (nx && nx.focus) nx.focus({ preventScroll: true });
        return;
      }
      if (e.target.closest('.pf-next')) {
        if (i < total - 1) { i++; render(); }
        else {
          el.querySelector('.pf-next').disabled = true;
          done({ score: right / total, msg: [{ k: 'pf_done', v: { n: right, total } }] });
        }
      }
    });
    render();
    return { destroy() {} };
  };

  /* ---------------- Marine biologist: reef bleaching survey ---------------- */
  W.reef = function (el, d, kit, done) {
    const cells = d.cells.split(''), marked = new Set();
    const nB = cells.filter((x) => x === 'B').length;
    let locked = false;
    const healthy = ['#c27a4e', '#9b5fa0', '#7f8f3a', '#d48a4a'];
    function coral(kind, i) {
      const s = kind === 'B' ? '#f6f3ec' : kind === 'D' ? '#6f7d64' : healthy[i % 4];
      const dk = kind === 'B' ? '#c9d7dd' : kind === 'D' ? '#566249' : 'rgba(0,0,0,.28)';
      const type = (i * 7 + 3) % 3;
      let g = '';
      if (type === 0) {
        g = `<path d="M50 92v-26M50 76q-14 -4 -16 -22M50 72q14 -4 16 -24M50 66v-22M34 54q-6 -6 -6 -14M66 48q6 -6 5 -14" stroke="${s}" stroke-width="8" stroke-linecap="round" fill="none"/>`;
        if (kind === 'B') g = `<path d="M50 92v-26M50 76q-14 -4 -16 -22M50 72q14 -4 16 -24M50 66v-22M34 54q-6 -6 -6 -14M66 48q6 -6 5 -14" stroke="${dk}" stroke-width="10" stroke-linecap="round" fill="none"/>` + g;
      } else if (type === 1) {
        g = `<ellipse cx="50" cy="74" rx="31" ry="19" fill="${s}" stroke="${kind === 'B' ? dk : 'none'}" stroke-width="2"/>
          <path d="M25 72q6 -8 12 0t12 0t12 0t12 0M29 81q6 -6 12 0t12 0t12 0" stroke="${kind === 'B' ? dk : 'rgba(0,0,0,.25)'}" stroke-width="2.4" fill="none"/>`;
      } else {
        g = `<rect x="46" y="64" width="8" height="28" fill="${s}" stroke="${kind === 'B' ? dk : 'none'}"/><ellipse cx="50" cy="62" rx="35" ry="9" fill="${s}" stroke="${kind === 'B' ? dk : 'none'}" stroke-width="2"/>`;
      }
      if (kind === 'D') {
        let fz = '';
        for (let k = 0; k < 9; k++) fz += `<circle cx="${30 + ((k * 37) % 42)}" cy="${56 + ((k * 23) % 30)}" r="2.6" fill="#93a777"/>`;
        g += fz;
      }
      return g;
    }
    const cellSvg = cells.map((k, i) => {
      const x = (i % 4) * 100, y = Math.floor(i / 4) * 100;
      return `<g class="rc" data-i="${i}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-pressed="false" aria-label="${kit.esc(kit.ui('reef_cell', { n: i + 1 }))}">
        <rect width="100" height="100" fill="transparent"/>
        <ellipse cx="50" cy="93" rx="38" ry="5" fill="#d9c79a" opacity=".35"/>
        ${coral(k, i)}
        <circle class="mk" cx="50" cy="66" r="40" fill="none" stroke-width="5" stroke-dasharray="9 6"/>
        <path class="mx" d="M30 46l40 40M70 46l-40 40" stroke="#ff4d4d" stroke-width="6" stroke-linecap="round"/>
      </g>`;
    }).join('');
    el.innerHTML = `<div class="wg wg-reef">
      <div class="reef-key"><span><i style="background:#c27a4e"></i>${kit.esc(kit.ui('reef_key_h'))}</span><span><i style="background:#f6f3ec"></i>${kit.esc(kit.ui('reef_key_b'))}</span><span><i style="background:#6f7d64"></i>${kit.esc(kit.ui('reef_key_d'))}</span></div>
      <svg class="reef-svg" viewBox="0 0 400 400">
        <defs><linearGradient id="rfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d93b4"/><stop offset="1" stop-color="#0a4c6a"/></linearGradient></defs>
        <rect width="400" height="400" rx="14" fill="url(#rfg)"/>
        <path d="M40 0L90 0L30 400L0 400Z M200 0L240 0L190 400L150 400Z M330 0L360 0L330 400L300 400Z" fill="#ffffff" opacity=".05"/>
        <path d="M0 100H400M0 200H400M0 300H400" stroke="#ffffff" stroke-opacity=".08" stroke-dasharray="4 6"/>
        ${cellSvg}
      </svg>
      <div class="led-bar"><span class="reef-count" aria-live="polite">${kit.esc(kit.ui('reef_count', { n: 0 }))}</span>
        <button type="button" class="btn reef-go">${kit.esc(kit.ui('reef_check'))}</button></div>
    </div>`;
    const cnt = el.querySelector('.reef-count');
    function toggle(g) {
      if (locked || !g) return;
      const i = +g.dataset.i;
      if (marked.has(i)) marked.delete(i); else marked.add(i);
      g.classList.toggle('on', marked.has(i));
      g.setAttribute('aria-pressed', marked.has(i));
      cnt.textContent = kit.ui('reef_count', { n: marked.size });
    }
    el.addEventListener('click', (e) => {
      if (e.target.closest('.reef-go') && !locked) {
        locked = true;
        let tp = 0, fp = 0;
        el.querySelectorAll('.rc').forEach((g) => {
          const i = +g.dataset.i, b = cells[i] === 'B', m = marked.has(i);
          g.classList.remove('on');
          if (b && m) { tp++; g.classList.add('good'); }
          else if (b) g.classList.add('miss');
          else if (m) { fp++; g.classList.add('wrong'); }
          g.setAttribute('tabindex', '-1');
        });
        e.target.closest('.reef-go').disabled = true;
        const msg = [{ k: 'reef_done', v: { b: nB, total: cells.length, pct: Math.round(nB / cells.length * 100), tp } }];
        if (fp) msg.push({ k: 'reef_fp', v: { fp } });
        done({ score: Math.max(0, tp - fp) / nB, msg });
        return;
      }
      toggle(e.target.closest('.rc'));
    });
    el.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.rc')) { e.preventDefault(); toggle(e.target.closest('.rc')); }
    });
    return { destroy() {} };
  };
  /* ---------------- Any career: a quick skill question (used by generated careers) ----------------
     data: { q: {en,hi}, options: [{ label: {en,hi}, right: bool, why: {en,hi} }] }. Two tries. */
  W.quiz = function (el, d, kit, done) {
    const opts = d.options || [];
    let tries = 0, over = false;
    el.innerHTML = `<div class="wg wg-quiz">
      <p class="wq">${kit.esc(kit.t(d.q))}</p>
      <p class="sub">${kit.esc(kit.ui('quiz_pick'))}</p>
      <div class="qopts">${opts.map((o, i) => `<button type="button" class="qopt" data-i="${i}"><span class="lt">${'ABCD'[i]}</span><span>${kit.esc(kit.t(o.label))}</span></button>`).join('')}</div>
      <div class="qwhy" aria-live="polite"></div>
    </div>`;
    const why = el.querySelector('.qwhy');
    function onClick(e) {
      const b = e.target.closest('.qopt');
      if (!b || over || b.disabled) return;
      const o = opts[+b.dataset.i];
      tries++;
      if (o.right || tries >= 2) {
        over = true;
        el.querySelectorAll('.qopt').forEach((x) => {
          x.disabled = true;
          if (opts[+x.dataset.i].right) x.classList.add('ok');
        });
        if (!o.right) b.classList.add('bad');
        const r = opts.find((x) => x.right);
        why.innerHTML = r ? `<p>${kit.esc(kit.t(r.why))}</p>` : '';
        setTimeout(() => done({ score: o.right ? (tries === 1 ? 1 : 0.6) : 0, msg: [{ k: o.right ? (tries === 1 ? 'quiz_r1' : 'quiz_r2') : 'quiz_r0' }] }), 500);
      } else {
        b.classList.add('bad');
        b.disabled = true;
        why.innerHTML = `<p class="bad"><b>${kit.esc(kit.ui('quiz_again'))}</b> ${kit.esc(kit.t(o.why))}</p>`;
      }
    }
    el.addEventListener('click', onClick);
    return { destroy() { el.removeEventListener('click', onClick); } };
  };

  const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
  const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ---------------- Actuary: price rain insurance from past monsoons ----------------
     data: { from: first year, rain: [mm per year], trigger: mm, payout: ₹ per hectare, min, max, step, start }
     Step 1: tap the years that would have paid. Step 2: set a premium and watch the company's balance. */
  W.premium = function (el, d, kit, done) {
    const rain = d.rain, N = rain.length, trig = d.trigger, pay = d.payout;
    const dry = new Set();
    rain.forEach((v, i) => { if (v < trig) dry.add(i); });
    const exp = (dry.size * pay) / N, lo = exp * 1.1, hi = exp * 1.5;
    const marked = new Set();
    let step = 1, miss = 0, over = false, price = d.start || 1000;

    const X0 = 40, X1 = 394, T = 18, B = 196, VMIN = 300, VMAX = 1000, bw = (X1 - X0) / N;
    const yOf = (v) => B - ((Math.max(VMIN, Math.min(VMAX, v)) - VMIN) / (VMAX - VMIN)) * (B - T);
    const yr = (i) => d.from + i;
    function chart() {
      let s = '';
      [400, 600, 800, 1000].forEach((v) => {
        s += `<path d="M${X0} ${yOf(v).toFixed(1)}H${X1}" class="pg"/><text x="${X0 - 5}" y="${(yOf(v) + 4).toFixed(1)}" text-anchor="end" class="pt">${v}</text>`;
      });
      rain.forEach((v, i) => {
        const x = X0 + i * bw + 2, y = yOf(v);
        s += `<g class="rb" data-i="${i}" role="button" tabindex="0" aria-pressed="false" aria-label="${kit.esc(kit.ui('prem_bar', { yr: yr(i), mm: v }))}">
          <rect class="hit" x="${(X0 + i * bw).toFixed(1)}" y="${T}" width="${bw.toFixed(1)}" height="${B - T + 22}" fill="transparent"/>
          <rect class="bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw - 4).toFixed(1)}" height="${(B - y).toFixed(1)}" rx="2.5"/>
          <text class="bv" x="${(x + (bw - 4) / 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" text-anchor="middle">${v}</text>
          ${i % 2 === 0 ? `<text class="pt" x="${(x + (bw - 4) / 2).toFixed(1)}" y="${B + 15}" text-anchor="middle">’${String(yr(i)).slice(2)}</text>` : ''}
        </g>`;
      });
      const ty = yOf(trig).toFixed(1);
      s += `<path d="M${X0} ${ty}H${X1}" class="trig"/><text x="${X1}" y="10" text-anchor="end" class="trigt">- - ${kit.esc(kit.ui('prem_trig', { t: trig }))}</text>`;
      return `<svg class="prem-svg" viewBox="0 0 400 216" role="group" aria-label="${kit.esc(kit.ui('prem_axis'))}">
        <text x="4" y="10" class="pt">${kit.esc(kit.ui('prem_axis'))}</text>${s}</svg>`;
    }
    function fundSvg() {
      let bal = 0, pts = [[0, 0]], minB = 0, maxB = 0;
      rain.forEach((v, i) => { bal += price - (dry.has(i) ? pay : 0); pts.push([i + 1, bal]); minB = Math.min(minB, bal); maxB = Math.max(maxB, bal); });
      const span = Math.max(maxB - minB, pay), W2 = 400, H2 = 120, pad = 14;
      const fx = (i) => 30 + (i / N) * (W2 - 40), fy = (b) => pad + ((maxB - b) / span) * (H2 - 2 * pad);
      const line = pts.map((p) => fx(p[0]).toFixed(1) + ',' + fy(p[1]).toFixed(1)).join(' ');
      const z = fy(0).toFixed(1), end = pts[pts.length - 1][1];
      return `<svg class="prem-fund" viewBox="0 0 ${W2} ${H2}" aria-hidden="true">
        <path d="M30 ${z}H${W2 - 10}" class="zero"/><text x="26" y="${(+z + 4).toFixed(1)}" text-anchor="end" class="pt">0</text>
        <polygon points="30,${z} ${line} ${fx(N).toFixed(1)},${z}" class="${end >= 0 ? 'fpos' : 'fneg'}"/>
        <polyline points="${line}" class="fl"/>
        <circle cx="${fx(N).toFixed(1)}" cy="${fy(end).toFixed(1)}" r="4.5" class="${end >= 0 ? 'dpos' : 'dneg'}"/></svg>`;
    }
    function stats() {
      const inn = price * N, out = dry.size * pay, net = inn - out;
      return `<div class="prem-stats">
        <div><small>${kit.esc(kit.ui('prem_in', { y: N }))}</small><b>${inr(inn)}</b></div>
        <div><small>${kit.esc(kit.ui('prem_out'))}</small><b>${inr(out)}</b></div>
        <div class="${net >= 0 ? 'pos' : 'neg'}"><small>${kit.esc(kit.ui('prem_net'))}</small><b>${net >= 0 ? '+' : '−'}${inr(Math.abs(net))}</b></div></div>`;
    }
    function render() {
      el.innerHTML = `<div class="wg wg-prem">
        <p class="wq">${kit.esc(step === 1 ? kit.ui('prem_q1', { pay: inr(pay), t: trig }) : kit.ui('prem_q2', { n: dry.size, y: N }))}</p>
        <div class="prem-chart${step === 2 ? ' locked' : ''}">${chart()}</div>
        ${step === 1 ? `<p class="whint" aria-live="polite"></p>
        <div class="led-bar"><span class="prem-count" aria-live="polite">${kit.esc(kit.ui('prem_marked', { n: marked.size }))}</span>
          <button type="button" class="btn prem-check">${kit.esc(kit.ui('prem_check'))}</button></div>` : `
        <div class="prem-ctl"><label for="prem-r">${kit.esc(kit.ui('prem_price'))}: <output>${inr(price)}</output></label>
          <input id="prem-r" type="range" min="${d.min}" max="${d.max}" step="${d.step}" value="${price}"></div>
        <div class="prem-live">${stats()}<p class="prem-fl">${kit.esc(kit.ui('prem_fund'))}</p><div class="prem-fw">${fundSvg()}</div></div>
        <button type="button" class="btn go prem-go">${kit.esc(kit.ui('prem_go'))}</button>`}
        <p class="wnote">${kit.icon('info', 16)} ${kit.esc(kit.ui('prem_note'))}</p>
      </div>`;
      paint();
    }
    function paint() {
      el.querySelectorAll('.rb').forEach((g) => {
        const i = +g.dataset.i;
        g.classList.toggle('on', marked.has(i));
        g.setAttribute('aria-pressed', marked.has(i));
        if (step === 2) { g.classList.toggle('dry', dry.has(i)); g.setAttribute('tabindex', '-1'); }
      });
      const c = el.querySelector('.prem-count');
      if (c) c.textContent = kit.ui('prem_marked', { n: marked.size });
    }
    function toggle(g) {
      if (step !== 1 || over || !g) return;
      const i = +g.dataset.i;
      if (marked.has(i)) marked.delete(i); else marked.add(i);
      el.querySelectorAll('.rb').forEach((x) => x.classList.remove('good', 'miss', 'wrong'));
      paint();
    }
    function check() {
      let ok = 0, extra = 0;
      marked.forEach((i) => { if (dry.has(i)) ok++; else extra++; });
      const missed = dry.size - ok;
      if (!missed && !extra) { step = 2; render(); return; }
      miss++;
      el.querySelectorAll('.rb').forEach((g) => {
        const i = +g.dataset.i;
        g.classList.toggle('wrong', marked.has(i) && !dry.has(i));
      });
      const h = el.querySelector('.whint');
      if (miss >= 2) {
        h.textContent = kit.ui('prem_reveal');
        marked.clear();
        dry.forEach((i) => marked.add(i));
        setTimeout(() => { if (!over) { step = 2; render(); } }, 1400);
        el.querySelector('.prem-check').disabled = true;
        paint();
      } else {
        h.textContent = kit.ui('prem_h1', { ok, miss: missed, extra });
      }
    }
    function submit() {
      over = true;
      let verdict = 'prem_fair', base = 1;
      if (price < exp) { verdict = 'prem_loss'; base = 0; }
      else if (price < lo) { verdict = 'prem_thin'; base = 0.4; }
      else if (price > hi) { verdict = 'prem_high'; base = 0.4; }
      el.querySelector('#prem-r').disabled = true;
      el.querySelector('.prem-go').disabled = true;
      done({
        score: Math.max(0, base - 0.2 * miss),
        msg: [{ k: 'prem_done', v: { p: inr(price), e: inr(exp), n: dry.size, y: N, pay: inr(pay) } }, { k: verdict, v: { lo: inr(Math.ceil(lo / 100) * 100), hi: inr(Math.floor(hi / 100) * 100) } }]
      });
    }
    el.addEventListener('click', (e) => {
      if (e.target.closest('.prem-check')) return check();
      if (e.target.closest('.prem-go') && !over) return submit();
      toggle(e.target.closest('.rb'));
    });
    el.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.rb')) { e.preventDefault(); toggle(e.target.closest('.rb')); }
    });
    el.addEventListener('input', (e) => {
      if (e.target.id !== 'prem-r' || over) return;
      price = +e.target.value;
      el.querySelector('.prem-ctl output').textContent = inr(price);
      el.querySelector('.prem-live').innerHTML = stats() + `<p class="prem-fl">${kit.esc(kit.ui('prem_fund'))}</p><div class="prem-fw">${fundSvg()}</div>`;
    });
    render();
    return { destroy() {} };
  };

  /* ---------------- Air traffic controller: solve a conflict on radar ----------------
     data: { q, planes: [{ cs, fl, from: [x, y], to: [x, y] }], options: [{ label, why, right, act: { p, fl } | { p, spd } }] }
     The screen is 360 × 360 with 4 px to a nautical mile. Planes are safe if 5 NM (20 px) or 1,000 ft (10 FL) apart. */
  W.radar = function (el, d, kit, done) {
    const P = d.planes, opts = d.options, SEP = 20, C = 180;
    let tries = 0, over = false, busy = false, raf = 0;
    const lerp = (a, b, t) => a + (b - a) * t;
    function model(act) {
      const at = (t) => P.map((p, i) => {
        const mine = act && act.p === i;
        const k = t * (mine && act.spd ? act.spd : 1);
        const tfl = mine && act.fl ? act.fl : p.fl;
        const f = Math.min(1, Math.max(0, (t - 0.04) / 0.22));
        return { x: lerp(p.from[0], p.to[0], k), y: lerp(p.from[1], p.to[1], k), fl: p.fl + (tfl - p.fl) * f, tfl };
      });
      let worst = null;
      for (let t = 0; t <= 1.0001; t += 0.004) {
        const q = at(t);
        for (let i = 0; i < q.length; i++) {
          for (let j = i + 1; j < q.length; j++) {
            const h = Math.hypot(q[i].x - q[j].x, q[i].y - q[j].y);
            if (h < SEP && Math.abs(q[i].fl - q[j].fl) < 9.99 && (!worst || h < worst.h)) worst = { i, j, h, t };
          }
        }
      }
      return { at, worst };
    }
    const base = model(null).worst;
    const flTxt = (q) => {
      const now = Math.round(q.fl);
      if (Math.round(q.tfl) === now) return String(now);
      return now + (q.tfl > q.fl ? '↑' : '↓') + Math.round(q.tfl);
    };
    let bg = '';
    for (let r = 40; r <= 160; r += 40) bg += `<circle cx="${C}" cy="${C}" r="${r}" class="rr"/>`;
    for (let a = 0; a < 360; a += 10) {
      const rad = (a * Math.PI) / 180, r1 = a % 30 ? 166 : 160;
      bg += `<path d="M${(C + Math.sin(rad) * r1).toFixed(1)} ${(C - Math.cos(rad) * r1).toFixed(1)}L${(C + Math.sin(rad) * 172).toFixed(1)} ${(C - Math.cos(rad) * 172).toFixed(1)}" class="rt"/>`;
    }
    const tracks = P.map((p) => `<path d="M${p.from[0]} ${p.from[1]}L${p.to[0]} ${p.to[1]}" class="rtrk"/>`).join('');
    const alert = base ? (() => {
      const q = model(null).at(base.t), x = (q[base.i].x + q[base.j].x) / 2, y = (q[base.i].y + q[base.j].y) / 2;
      return `<g class="ralert"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="22"/><text x="${x.toFixed(1)}" y="${(y + 36).toFixed(1)}" text-anchor="middle">${kit.esc(kit.ui('radar_alert'))}</text></g>`;
    })() : '';
    el.innerHTML = `<div class="wg wg-radar">
      <svg class="radar-svg" viewBox="0 0 360 360" role="img" aria-label="${kit.esc(kit.ui('radar_label', { list: P.map((p) => p.cs + ' FL' + p.fl).join(', ') }))}">
        <defs><radialGradient id="rdg"><stop offset="0" stop-color="#0a2418"/><stop offset="1" stop-color="#03100a"/></radialGradient>
          <linearGradient id="rsw" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#3dff9a" stop-opacity="0"/><stop offset="1" stop-color="#3dff9a" stop-opacity=".28"/></linearGradient></defs>
        <circle cx="${C}" cy="${C}" r="174" fill="url(#rdg)" stroke="#1d5c3d" stroke-width="2"/>
        ${bg}<path d="M${C} 14V346M14 ${C}H346" class="rr"/>
        <text x="${C + 4}" y="${C - 42}" class="rl">10 NM</text>
        <text x="${C}" y="30" text-anchor="middle" class="rl">N</text>
        <g class="sweep"><path d="M${C} ${C}L${C + 172} ${C}A172 172 0 0 0 ${(C + 172 * Math.cos(0.5)).toFixed(1)} ${(C - 172 * Math.sin(0.5)).toFixed(1)}Z" fill="url(#rsw)"/></g>
        ${tracks}${alert}<g class="rplanes"></g><g class="rres"></g>
      </svg>
      <p class="wnote">${kit.icon('info', 16)} ${kit.esc(kit.ui('radar_key'))}</p>
      <p class="wq">${kit.esc(kit.t(d.q))}</p>
      <div class="qopts">${opts.map((o, i) => `<button type="button" class="qopt" data-i="${i}"><span class="lt">${'ABCD'[i]}</span><span>${kit.esc(kit.t(o.label))}</span></button>`).join('')}</div>
      <div class="qwhy" aria-live="polite"></div>
    </div>`;
    const gP = el.querySelector('.rplanes'), gR = el.querySelector('.rres'), why = el.querySelector('.qwhy');
    gP.innerHTML = P.map((p, i) => `<g class="rp" data-p="${i}"><path d="M0 -5L5 0L0 5L-5 0Z" class="rsym"/><path d="M4 -4L14 -14" class="rlead"/>
      <text x="16" y="-18" class="rcs">${kit.esc(p.cs)}</text><text x="16" y="-6" class="rfl">${p.fl}</text></g>`).join('');
    // Each plane's data block points its own way (up-right, down-right, up-left…) so labels don't pile up
    // when planes meet; near the screen edge it flips inward.
    const DIRS = [[1, -1], [1, 1], [-1, -1], [-1, 1]];
    function draw(q) {
      gP.querySelectorAll('.rp').forEach((g, i) => {
        let [sx, sy] = DIRS[i % 4];
        if (q[i].x > 250) sx = -1; else if (q[i].x < 110) sx = 1;
        if (q[i].y < 60) sy = 1; else if (q[i].y > 300) sy = -1;
        g.setAttribute('transform', `translate(${q[i].x.toFixed(1)} ${q[i].y.toFixed(1)})`);
        g.querySelector('.rlead').setAttribute('d', `M${4 * sx} ${4 * sy}L${14 * sx} ${14 * sy}`);
        const [cs, fl] = g.querySelectorAll('text');
        [cs, fl].forEach((tx) => { tx.setAttribute('x', 16 * sx); tx.setAttribute('text-anchor', sx < 0 ? 'end' : 'start'); });
        cs.setAttribute('y', sy < 0 ? -18 : 20);
        fl.setAttribute('y', sy < 0 ? -6 : 32);
        fl.textContent = flTxt(q[i]);
      });
    }
    draw(model(null).at(0));
    function finish(o, m, b) {
      busy = false;
      const q = m.at(m.worst ? m.worst.t : 1);
      draw(q);
      if (m.worst) {
        const a = q[m.worst.i], c = q[m.worst.j];
        gR.innerHTML = `<circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="${SEP / 2}" class="rbad"/><circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="${SEP / 2}" class="rbad"/>`;
      } else {
        gR.innerHTML = q.map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${SEP / 2}" class="rok"/>`).join('');
      }
      const res = m.worst
        ? kit.ui('radar_bad', { a: P[m.worst.i].cs, b: P[m.worst.j].cs, nm: (m.worst.h / 4).toFixed(1) })
        : kit.ui('radar_safe');
      if (o.right) {
        over = true;
        b.classList.add('ok');
        why.innerHTML = `<p><b>${kit.esc(res)}</b> ${kit.esc(kit.t(o.why))}</p>`;
        setTimeout(() => done({ score: tries === 1 ? 1 : 0.6, msg: [{ k: tries === 1 ? 'radar_r1' : 'radar_r2' }] }), 500);
        return;
      }
      b.classList.add('bad');
      if (tries >= 2) {
        over = true;
        const r = opts.find((x) => x.right);
        el.querySelectorAll('.qopt').forEach((x) => { if (opts[+x.dataset.i].right) x.classList.add('ok'); });
        why.innerHTML = `<p class="bad"><b>${kit.esc(res)}</b> ${kit.esc(kit.t(o.why))}</p>` + (r ? `<p>${kit.esc(kit.t(r.why))}</p>` : '');
        setTimeout(() => done({ score: 0, msg: [{ k: 'radar_r0' }] }), 500);
        return;
      }
      why.innerHTML = `<p class="bad"><b>${kit.esc(res)}</b> ${kit.esc(kit.t(o.why))} ${kit.esc(kit.ui('quiz_again'))}</p>`;
      el.querySelectorAll('.qopt').forEach((x) => { if (!x.classList.contains('bad')) x.disabled = false; });
    }
    function onClick(e) {
      const b = e.target.closest('.qopt');
      if (!b || over || busy || b.disabled) return;
      const o = opts[+b.dataset.i];
      tries++;
      busy = true;
      el.querySelectorAll('.qopt').forEach((x) => { x.disabled = true; });
      gR.innerHTML = '';
      why.innerHTML = '';
      const al = el.querySelector('.ralert');
      if (al) al.remove();
      const m = model(o.act), stopAt = m.worst ? m.worst.t : 1;
      if (reduced()) return finish(o, m, b);
      const t0 = performance.now(), dur = 3200 * stopAt;
      const tick = (now) => {
        const k = Math.min(1, (now - t0) / dur);
        draw(m.at(k * stopAt));
        if (k < 1) raf = requestAnimationFrame(tick);
        else finish(o, m, b);
      };
      raf = requestAnimationFrame(tick);
    }
    el.addEventListener('click', onClick);
    return { destroy() { cancelAnimationFrame(raf); el.removeEventListener('click', onClick); } };
  };

  /* ---------------- Chip design engineer: find the bug in a logic block ----------------
     data: { spec, inputs: [{ label }] × 3, out, fix } (all bilingual).
     The circuit as built: out = (NOT a AND b) OR c. The spec: out = NOT a AND (b OR c). */
  W.logic = function (el, d, kit, done) {
    const v = [0, 0, 0], tested = new Map();
    const chip = (a, b, c) => ((!a && b) || c ? 1 : 0);
    const spec = (a, b, c) => (!a && (b || c) ? 1 : 0);
    let miss = 0, over = false;
    const lab = (i) => kit.t(d.inputs[i].label);
    const sw = (i, y) => `<g class="lsw" data-k="${i}" role="button" tabindex="0" aria-label="${kit.esc(lab(i))}">
        <text x="8" y="${y - 17}" class="lgt">${kit.esc(lab(i))}</text>
        <rect x="8" y="${y - 11}" width="40" height="22" rx="11" class="lsw-b"/><circle cx="19" cy="${y}" r="7.5" class="lsw-k"/></g>`;
    el.innerHTML = `<div class="wg wg-logic">
      <div class="lg-spec">${kit.icon('doc', 20)}<div><b>${kit.esc(kit.ui('logic_spec'))}</b><p>${kit.esc(kit.t(d.spec))}</p></div></div>
      <svg class="lg-svg" viewBox="0 0 360 196" role="img" aria-label="${kit.esc(kit.ui('logic_svg'))}">
        <rect width="360" height="196" rx="14" class="lg-bg"/>
        <path d="M48 40H80" class="lw w-a"/><path d="M118 40H140V58H170" class="lw w-na"/>
        <path d="M48 100H150V82H170" class="lw w-b"/>
        <path d="M212 70H226V97H242" class="lw w-and"/><path d="M48 160H232V123H242" class="lw w-c"/>
        <path d="M284 110H302" class="lw w-or"/>
        <path d="M82 26L110 40L82 54Z" class="lgate"/><circle cx="114" cy="40" r="4" class="lgate"/>
        <path d="M170 48H190A22 22 0 0 1 190 92H170Z" class="lgate"/>
        <path d="M238 88Q262 88 286 110Q262 132 238 132Q250 110 238 88Z" class="lgate"/>
        <text x="96" y="70" text-anchor="middle" class="lgn">NOT</text><text x="188" y="74" text-anchor="middle" class="lgn">AND</text><text x="258" y="114" text-anchor="middle" class="lgn">OR</text>
        ${sw(0, 40)}${sw(1, 100)}${sw(2, 160)}
        <g class="lpump"><circle cx="326" cy="110" r="22" class="lp-c"/><g class="lp-fan"><path d="M326 110l0-15a7 7 0 0 1 0 15zM326 110l13 7.5a7 7 0 0 1-13-7.5zM326 110l-13 7.5a7 7 0 0 1 13-7.5z" class="lp-f"/></g>
          <text x="326" y="150" text-anchor="middle" class="lgt lp-t"></text><text x="326" y="80" text-anchor="middle" class="lgt">${kit.esc(kit.t(d.out))}</text></g>
      </svg>
      <div class="lg-ins">${[0, 1, 2].map((i) => `<button type="button" class="lg-in" data-k="${i}" aria-pressed="false"><span>${kit.esc(lab(i))}</span><b>0</b></button>`).join('')}</div>
      <p class="lg-key">${kit.esc(kit.ui('logic_key'))}</p>
      <div class="lg-row"><p class="lg-out" aria-live="polite"></p><button type="button" class="btn lg-bug">${kit.icon('search', 18)} ${kit.esc(kit.ui('logic_bug'))}</button></div>
      <p class="whint" aria-live="polite"></p>
      <details class="lg-log" open><summary>${kit.esc(kit.ui('logic_table'))} <span class="lg-n"></span></summary>
        <table><thead><tr>${[0, 1, 2].map((i) => `<th>${kit.esc(lab(i))}</th>`).join('')}<th>${kit.esc(kit.ui('logic_chip'))}</th><th class="sc">${kit.esc(kit.ui('logic_spec_col'))}</th></tr></thead>
        <tbody>${[0, 1, 2, 3, 4, 5, 6, 7].map((r) => `<tr data-r="${r}"><td>${r >> 2 & 1}</td><td>${r >> 1 & 1}</td><td>${r & 1}</td><td class="cc">?</td><td class="sc">${spec(r >> 2 & 1, r >> 1 & 1, r & 1)}</td></tr>`).join('')}</tbody></table></details>
      <div class="lg-fix" hidden><b>${kit.esc(kit.ui('logic_fix'))}:</b> ${kit.esc(kit.t(d.fix))}</div>
      <p class="wnote">${kit.icon('info', 16)} ${kit.esc(kit.ui('logic_hint'))}</p>
    </div>`;
    const idx = () => v[0] * 4 + v[1] * 2 + v[2];
    function paint() {
      const a = v[0], b = v[1], c = v[2], na = a ? 0 : 1, an = na && b ? 1 : 0, o = chip(a, b, c);
      const set = (cls, on) => el.querySelectorAll('.' + cls).forEach((p) => p.classList.toggle('on', !!on));
      set('w-a', a); set('w-b', b); set('w-c', c); set('w-na', na); set('w-and', an); set('w-or', o);
      el.querySelectorAll('.lsw').forEach((g) => {
        const k = +g.dataset.k;
        g.classList.toggle('on', !!v[k]);
        g.querySelector('.lsw-k').setAttribute('cx', v[k] ? 37 : 19);
      });
      el.querySelectorAll('.lg-in').forEach((x) => {
        const k = +x.dataset.k;
        x.setAttribute('aria-pressed', !!v[k]);
        x.querySelector('b').textContent = v[k];
      });
      el.querySelector('.lpump').classList.toggle('on', !!o);
      el.querySelector('.lp-t').textContent = kit.ui(o ? 'logic_pon' : 'logic_poff');
      el.querySelector('.lg-out').innerHTML = `${kit.esc(kit.ui('logic_chip'))}: <b class="${o ? 'on' : ''}">${kit.esc(kit.ui(o ? 'logic_on' : 'logic_off'))}</b>`;
      tested.set(idx(), o);
      el.querySelectorAll('.lg-log tr[data-r]').forEach((tr) => {
        const r = +tr.dataset.r;
        tr.classList.toggle('cur', r === idx());
        if (tested.has(r)) tr.querySelector('.cc').textContent = tested.get(r);
      });
      el.querySelector('.lg-n').textContent = kit.ui('logic_count', { n: tested.size });
    }
    function flip(k) {
      if (over) return;
      v[k] = v[k] ? 0 : 1;
      el.querySelector('.whint').textContent = '';
      paint();
    }
    function reveal() {
      over = true;
      el.classList.add('lg-done');
      el.querySelectorAll('.lg-in, .lg-bug').forEach((x) => { x.disabled = true; });
      el.querySelectorAll('.lg-log tr[data-r]').forEach((tr) => {
        const r = +tr.dataset.r, a = r >> 2 & 1, b = r >> 1 & 1, c = r & 1;
        tr.querySelector('.cc').textContent = chip(a, b, c);
        tr.classList.toggle('bug', chip(a, b, c) !== spec(a, b, c));
      });
      el.querySelector('.lg-log').open = true;
      el.querySelector('.lg-fix').hidden = false;
    }
    function report() {
      if (over) return;
      const a = v[0], b = v[1], c = v[2];
      if (chip(a, b, c) !== spec(a, b, c)) {
        reveal();
        done({ score: miss === 0 ? 1 : 0.6, msg: [{ k: 'logic_found' }, { k: 'logic_tests', v: { n: tested.size } }] });
        return;
      }
      miss++;
      const h = el.querySelector('.whint');
      if (miss >= 2) {
        h.textContent = kit.ui('logic_nobug', { out: kit.ui(chip(a, b, c) ? 'logic_on' : 'logic_off'), left: 0 });
        reveal();
        done({ score: 0, msg: [{ k: 'logic_missed' }, { k: 'logic_tests', v: { n: tested.size } }] });
        return;
      }
      h.textContent = kit.ui('logic_nobug', { out: kit.ui(chip(a, b, c) ? 'logic_on' : 'logic_off'), left: 2 - miss });
      const bt = el.querySelector('.lg-bug');
      bt.classList.remove('nope'); void bt.offsetWidth; bt.classList.add('nope');
    }
    el.addEventListener('click', (e) => {
      const s = e.target.closest('.lg-in, .lsw');
      if (s) return flip(+s.dataset.k);
      if (e.target.closest('.lg-bug')) report();
    });
    el.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.lsw')) { e.preventDefault(); flip(+e.target.closest('.lsw').dataset.k); }
    });
    paint();
    return { destroy() {} };
  };
})();
