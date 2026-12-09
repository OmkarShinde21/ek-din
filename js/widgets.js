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
})();
