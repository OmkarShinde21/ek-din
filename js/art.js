/* Ek Din — artwork. Everything is drawn in code as SVG: no image downloads.
   - EkArt.icon(name)        24px stroke icons
   - EkArt.sky(hour)         sky colours for any time of day
   - EkArt.scene(name, hour) a career's landscape, lit for that hour
   - EkArt.panorama()        the home-page horizon */
(function () {
  'use strict';
  var A = {};
  var uid = 0;

  /* ---------- colour ---------- */
  function rgb(h) {
    h = h.replace('#', '');
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function hex(a) {
    return '#' + a.map(function (v) {
      v = Math.round(Math.max(0, Math.min(255, v)));
      return (v < 16 ? '0' : '') + v.toString(16);
    }).join('');
  }
  function mix(a, b, t) {
    var x = rgb(a), y = rgb(b);
    return hex(x.map(function (v, i) { return v + (y[i] - v) * t; }));
  }
  A.mix = mix;

  function rng(seed) {
    var s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
  }

  /* ---------- sky ---------- */
  // [hour, top colour, horizon colour, daylight 0..1]
  var SKY = [
    [0, '#0a0f26', '#1a2044', 0],
    [4.6, '#121838', '#2a2a55', 0.04],
    [5.6, '#3a3d78', '#f2956f', 0.3],
    [6.6, '#7590d0', '#ffc79c', 0.66],
    [8, '#68b6ee', '#cfeeff', 0.92],
    [12, '#3a9ff0', '#bfe5ff', 1],
    [15.5, '#4aa5e8', '#dcefff', 0.96],
    [17.4, '#5f78c4', '#ffc489', 0.72],
    [18.4, '#3b3c7a', '#f27d5d', 0.45],
    [19.4, '#1f2350', '#6b4977', 0.18],
    [21, '#0e1430', '#242a53', 0.04],
    [24, '#0a0f26', '#1a2044', 0]
  ];
  A.hour = function (t) {
    if (typeof t === 'number') return t;
    var p = String(t || '12:00').split(':');
    return (+p[0] || 0) + (+p[1] || 0) / 60;
  };
  A.sky = function (h) {
    h = ((A.hour(h) % 24) + 24) % 24;
    for (var i = 0; i < SKY.length - 1; i++) {
      var a = SKY[i], b = SKY[i + 1];
      if (h >= a[0] && h <= b[0]) {
        var t = (h - a[0]) / (b[0] - a[0] || 1);
        return { top: mix(a[1], b[1], t), bottom: mix(a[2], b[2], t), light: a[3] + (b[3] - a[3]) * t };
      }
    }
    return { top: SKY[0][1], bottom: SKY[0][2], light: 0 };
  };
  A.skyCss = function (h) {
    var s = A.sky(h);
    return 'linear-gradient(180deg,' + s.top + ' 0%,' + s.bottom + ' 100%)';
  };
  // Sun or moon position as % of the box (x from left, y from top)
  A.sunPos = function (h) {
    h = A.hour(h);
    if (h >= 5.6 && h <= 18.9) {
      var t = (h - 5.6) / 13.3;
      return { x: 7 + 86 * t, y: 86 - Math.sin(Math.PI * t) * 72, sun: true };
    }
    var hh = h < 5.6 ? h + 24 : h;
    var m = (hh - 18.9) / (29.6 - 18.9);
    return { x: 7 + 86 * m, y: 78 - Math.sin(Math.PI * m) * 58, sun: false };
  };
  // Light the base (daytime) colour of an object for a given hour
  function lighter(h) {
    var s = A.sky(h), L = s.light;
    var warm = Math.max(0, 1 - Math.abs(h - 6.2) / 1.1) + Math.max(0, 1 - Math.abs(h - 18.1) / 1.1);
    return function (base) {
      var c = mix(base, '#0b1230', (1 - L) * 0.8);
      if (warm > 0) c = mix(c, '#ff9466', Math.min(warm, 1) * 0.16);
      return c;
    };
  }

  /* ---------- icons ---------- */
  var F = ' fill="currentColor" stroke="none"';
  var I = {
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    back: '<path d="M15 5l-7 7 7 7"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    speaker: '<path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z"/><path d="M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10"/>',
    stop: '<rect x="7" y="7" width="10" height="10" rx="1.5"/>',
    passport: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10.5" r="3"/><path d="M9 16.5h6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    tilde: '<path d="M5 13.5c2-3 4-3 7 0s5 3 7 0"/>',
    question: '<path d="M9.2 9a2.9 2.9 0 1 1 4.3 2.5c-1 .6-1.5 1.2-1.5 2.3"/><path d="M12 17.6v.2"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"' + F + '/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3.5"/><circle cx="8.5" cy="8.5" r="1.3"' + F + '/><circle cx="15.5" cy="8.5" r="1.3"' + F + '/><circle cx="12" cy="12" r="1.3"' + F + '/><circle cx="8.5" cy="15.5" r="1.3"' + F + '/><circle cx="15.5" cy="15.5" r="1.3"' + F + '/>',
    paw: '<circle cx="6.8" cy="10" r="1.9"' + F + '/><circle cx="10.2" cy="6.4" r="1.9"' + F + '/><circle cx="13.8" cy="6.4" r="1.9"' + F + '/><circle cx="17.2" cy="10" r="1.9"' + F + '/><path' + F + ' d="M12 11.3c-2.7 0-5 3.1-5 5.4 0 1.5 1.2 2.2 2.5 2.2 1 0 1.6-.5 2.5-.5s1.5.5 2.5.5c1.3 0 2.5-.7 2.5-2.2 0-2.3-2.3-5.4-5-5.4z"/>',
    people: '<circle cx="9" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.4"/><path d="M3.5 19.5c.6-3.4 3-5.3 5.5-5.3s4.9 1.9 5.5 5.3"/><path d="M15 14.2c2.6-.2 4.8 1.5 5.4 4.6"/>',
    shield: '<path d="M12 3.2l7 2.8v5.2c0 4.6-3 8-7 9.6-4-1.6-7-5-7-9.6V6z"/><path d="M9 12l2.2 2.2L15.2 10"/>',
    chart: '<path d="M4 20h16"/><path d="M7.5 16.5v-4M12 16.5V7.5M16.5 16.5v-6"/>',
    wave: '<path d="M3 9c1.5 0 2.2-1.6 4.5-1.6S10.5 9 12 9s2.2-1.6 4.5-1.6S19.5 9 21 9"/><path d="M3 15c1.5 0 2.2-1.6 4.5-1.6S10.5 15 12 15s2.2-1.6 4.5-1.6S19.5 15 21 15"/>',
    headphones: '<path d="M4.5 15v-3a7.5 7.5 0 0 1 15 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    scale: '<path d="M12 4v16M8 20h8M5 7.5h14"/><path d="M5 7.5l-2.6 6a2.6 2.6 0 0 0 5.2 0zM19 7.5l-2.6 6a2.6 2.6 0 0 0 5.2 0z"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2"' + F + '/>',
    doc: '<path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5V8h4M9.5 12.5h6M9.5 16h6"/>',
    drone: '<rect x="9.5" y="10" width="5" height="4" rx="1"/><path d="M9.5 10.5L6.5 7.5M14.5 10.5l3-3M9.5 13.5l-3 3M14.5 13.5l3 3"/><path d="M3 6.5h6M15 6.5h6M3 17.5h6M15 17.5h6"/>',
    rupee: '<path d="M7 4.5h10M7 8.5h10M8 4.5h2.5a4 4 0 0 1 0 8H7.5l8 7"/>',
    route: '<circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/>',
    cap: '<path d="M2.5 9.5L12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5v4.2c3.3 2.2 7.7 2.2 11 0v-4.2M21.5 9.5v5"/>',
    star: '<path d="M12 3.5l2.4 5.5 5.6.6-4.2 3.8 1.2 5.6L12 16.2 7 19l1.2-5.6L4 9.6l5.6-.6z"/>',
    bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
    heart: '<path d="M12 19.5S5 15.2 5 9.8A3.8 3.8 0 0 1 12 7.6a3.8 3.8 0 0 1 7 2.2c0 5.4-7 9.7-7 9.7z"/>',
    meh: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 15h7"/><circle cx="9" cy="9.8" r="1.1"' + F + '/><circle cx="15" cy="9.8" r="1.1"' + F + '/>',
    no: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    chat: '<path d="M4.5 19.5l1.2-3.6A7.5 7.5 0 1 1 9 19.1z"/><path d="M9 10.5c.5 1.6 1.9 3 3.5 3.5"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
    image: '<rect x="3.5" y="5" width="17" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M20.5 15.5L16 11l-8 8"/>',
    refresh: '<path d="M19 12a7 7 0 1 1-2.1-5"/><path d="M19.5 4.5v4h-4"/>',
    book: '<path d="M4.5 5.5a2 2 0 0 1 2-2h12v14h-12a2 2 0 0 0-2 2z"/><path d="M4.5 19.5a2 2 0 0 0 2 2h12v-4"/>',
    battery: '<rect x="3.5" y="7.5" width="15" height="9" rx="2"/><path d="M21 10.5v3M6.5 10.5v3M9.5 10.5v3M12.5 10.5v3"/>',
    fan: '<circle cx="12" cy="12" r="1.8"/><path d="M12 10.2C11 6.5 13 3.5 15.5 4.5S15 9 13.6 11.1M13.6 12.9c3.4 2 3.6 5.7 1 6.2s-3-3.7-3.6-5.5M10.4 11.4C6.8 12 4 10 5.2 7.6s4.4.9 5.3 2.8"/>',
    wind: '<path d="M3.5 9h11a2.5 2.5 0 1 0-2.5-2.5M3.5 13h15a2.5 2.5 0 1 1-2.5 2.5M3.5 17h7"/>',
    map: '<path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z"/><path d="M9 4.5v13M15 6.5v13"/>',
    id: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 15.5c.6-1.4 1.7-2 3-2s2.4.6 3 2M14 10h4M14 13h3"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5V5M12 19v2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M2.5 12H5M19 12h2.5M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/>',
    music: '<path d="M9 18V5.5l10.5-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17" cy="16" r="2.5"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l8-8"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    umbrella: '<path d="M3.5 12.5a8.5 8.5 0 0 1 17 0c-1.4-1.2-2.9-1.2-4.25 0-1.4-1.2-2.9-1.2-4.25 0-1.4-1.2-2.9-1.2-4.25 0-1.4-1.2-2.9-1.2-4.25 0z"/><path d="M12 12v6a2 2 0 0 1-4 0M12 4v-1"/>',
    radar: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12l6-6"/><circle cx="8.6" cy="14.6" r="1.3"' + F + '/>',
    plane: '<path d="M12 3c.8 0 1.4.9 1.4 2v4l7.1 4.2v1.9l-7.1-2.1v4.1l2.1 1.5V20.5L12 19.6l-3.5.9v-1.9l2.1-1.5V13l-7.1 2.1v-1.9L10.6 9V5c0-1.1.6-2 1.4-2z"/>',
    chip: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><rect x="10" y="10" width="4" height="4" rx=".5"/><path d="M9.5 3.5V7M14.5 3.5V7M9.5 17v3.5M14.5 17v3.5M3.5 9.5H7M3.5 14.5H7M17 9.5h3.5M17 14.5h3.5"/>'
  };
  A.icon = function (name, size) {
    size = size || 20;
    return '<svg class="ic" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (I[name] || I.info) + '</svg>';
  };
  A.logo = function () {
    return '<svg class="logo" viewBox="0 0 32 32" width="30" height="30" aria-hidden="true">' +
      '<path d="M5.5 21a10.5 10.5 0 0 1 21 0z" fill="#ff7a1a"/>' +
      '<path d="M16 4.5v3.6M6.2 8.6l2.6 2.6M25.8 8.6l-2.6 2.6" stroke="#ff7a1a" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M3 21h26" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M9 25.5h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" opacity=".45"/></svg>';
  };

  /* ---------- reusable drawings ---------- */
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function f1(n) { return (Math.round(n * 10) / 10).toString(); }

  function leopard(x, y, c, sc) {
    var b = c('#d9a33f'), d = c('#4e3210'), l = c('#f0d08c');
    var spots = [[-21, -13], [-11, -16], [0, -14], [10, -16], [19, -12], [-16, -6], [-5, -8], [6, -7], [15, -5], [-26, -7], [25, -9], [-2, -2], [10, -1]];
    var s = '<g transform="translate(' + x + ' ' + y + ') scale(' + (sc || 1) + ')">' +
      '<path d="M-30 -8C-46 -12 -57 -4 -55 10C-54 18 -47 20 -45 15" stroke="' + b + '" stroke-width="4.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M-22 -2L-25 20M-12 0L-10 20M17 0L19 20M26 -2L28 20" stroke="' + b + '" stroke-width="6.2" stroke-linecap="round"/>' +
      '<ellipse cx="0" cy="-8" rx="32" ry="11.5" fill="' + b + '"/>' +
      '<path d="M-24 -2C-9 3 11 3 27 -3" stroke="' + l + '" stroke-width="3" fill="none" opacity=".55"/>' +
      '<path d="M24 -14C30 -22 36 -24 41 -22" stroke="' + b + '" stroke-width="11" stroke-linecap="round"/>' +
      '<circle cx="41" cy="-22" r="8.6" fill="' + b + '"/>' +
      '<ellipse cx="48.5" cy="-19" rx="5" ry="4" fill="' + b + '"/>' +
      '<circle cx="37" cy="-29.5" r="2.7" fill="' + b + '"/><circle cx="43.5" cy="-30.5" r="2.7" fill="' + b + '"/>' +
      '<circle cx="44.5" cy="-23.5" r="1.25" fill="' + d + '"/>';
    spots.forEach(function (p, i) {
      s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="' + (i % 3 ? 2 : 2.4) + '" fill="none" stroke="' + d + '" stroke-width="1.3"/>';
    });
    s += '<circle cx="-51" cy="4" r="1.5" fill="' + d + '"/><circle cx="-47" cy="-7" r="1.5" fill="' + d + '"/>';
    return s + '</g>';
  }

  function palm(x, y, h, c) {
    var t = c('#7a5a3a'), f = c('#2e7a43'), tx = x + 5, ty = y - h;
    return '<path d="M' + x + ' ' + y + 'q-3 ' + f1(-h / 2) + ' 5 ' + (-h) + '" stroke="' + t + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<g stroke="' + f + '" stroke-width="2.6" fill="none" stroke-linecap="round">' +
      '<path d="M' + tx + ' ' + ty + 'q-11 -6 -21 3"/><path d="M' + tx + ' ' + ty + 'q11 -6 21 3"/>' +
      '<path d="M' + tx + ' ' + ty + 'q-7 -10 -15 -11"/><path d="M' + tx + ' ' + ty + 'q7 -10 15 -11"/>' +
      '<path d="M' + tx + ' ' + ty + 'q1 -8 3 -14"/></g>';
  }

  function turtle(x, y, c, sc) {
    var skin = c('#2f7f6d'), shell = c('#6f8f3b'), line = c('#3f5a22');
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (sc || 1) + ')">' +
      '<ellipse cx="7" cy="-9" rx="11" ry="3.6" fill="' + skin + '" transform="rotate(-28 7 -9)"/>' +
      '<ellipse cx="7" cy="9" rx="11" ry="3.6" fill="' + skin + '" transform="rotate(28 7 9)"/>' +
      '<ellipse cx="-13" cy="-6" rx="5" ry="2.4" fill="' + skin + '" transform="rotate(30 -13 -6)"/>' +
      '<ellipse cx="-13" cy="6" rx="5" ry="2.4" fill="' + skin + '" transform="rotate(-30 -13 6)"/>' +
      '<ellipse cx="0" cy="0" rx="15" ry="10" fill="' + shell + '"/>' +
      '<path d="M-8 -6l6 6-6 6M2 -8l5 8-5 8M-14 0h28" stroke="' + line + '" stroke-width="1.2" fill="none" opacity=".7"/>' +
      '<circle cx="19" cy="0" r="4.6" fill="' + skin + '"/></g>';
  }

  function drone(x, y, c, accent, sc, spray) {
    var body = c('#2b2e36'), tank = c('#e6edf1');
    var s = '<g transform="translate(' + x + ' ' + y + ') scale(' + (sc || 1) + ')">';
    if (spray) {
      var r = rng(31);
      for (var i = 0; i < 40; i++) {
        var yy = 18 + r() * 44, spread = 8 + (yy - 18) * 0.75;
        s += '<circle cx="' + f1((r() - 0.5) * 2 * spread) + '" cy="' + f1(yy) + '" r="' + f1(0.7 + r() * 1.1) + '" fill="#ffffff" opacity="' + f1(0.25 + r() * 0.4) + '"/>';
      }
    }
    s += '<path d="M-24 -7L24 7M-24 7L24 -7" stroke="' + body + '" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M-8 12L-12 19M8 12L12 19M-15 19h6M9 19h6" stroke="' + body + '" stroke-width="2" stroke-linecap="round"/>' +
      '<rect x="-7" y="3" width="14" height="10" rx="2.5" fill="' + tank + '"/>' +
      '<rect x="-11" y="-5" width="22" height="10" rx="3.5" fill="' + body + '"/>' +
      '<circle cx="6" cy="0" r="1.6" fill="' + accent + '"/>';
    [[-25, -8], [25, -8], [-25, 8], [25, 8]].forEach(function (p) {
      s += '<ellipse cx="' + p[0] + '" cy="' + (p[1] - 3) + '" rx="11" ry="2.1" fill="' + accent + '" opacity=".8"/>' +
        '<rect x="' + (p[0] - 1.5) + '" y="' + (p[1] - 4) + '" width="3" height="4" fill="' + body + '"/>';
    });
    return s + '</g>';
  }

  function skyline(x0, x1, base, c, r, night, hmin, hmax) {
    var s = '', x = x0;
    var tones = ['#8090b4', '#7282a8', '#8d9abc', '#6c7aa0'];
    var lit = night ? '#ffd46e' : c('#c7d1e6');
    while (x < x1) {
      var w = 16 + r() * 26, h = hmin + r() * (hmax - hmin);
      s += '<rect x="' + f1(x) + '" y="' + f1(base - h) + '" width="' + f1(w) + '" height="' + f1(h + 2) + '" fill="' + c(tones[Math.floor(r() * 4)]) + '"/>';
      for (var wy = base - h + 6; wy < base - 6; wy += 8) {
        for (var wx = x + 4; wx < x + w - 5; wx += 7) {
          if (r() < (night ? 0.45 : 0.75)) s += '<rect x="' + f1(wx) + '" y="' + f1(wy) + '" width="3" height="4" fill="' + lit + '"/>';
        }
      }
      x += w + 2 + r() * 4;
    }
    return s;
  }

  // A small airliner seen from the side, nose to the left
  function plane(x, y, c, accent, sc, lights) {
    var s = '<g transform="translate(' + x + ' ' + y + ') scale(' + sc + ') rotate(-6)">';
    if (lights) s += '<path d="M-31 0L-120 26L-120 -8Z" fill="#fff6c8" opacity=".16"/>';
    s += P('M18 -5L29 -19H35L31 -4Z', accent) +
      P('M-31 0C-31 -4 -26 -6 -19 -6H24C30 -6 34 -3 36 0C34 3 30 4 24 4H-19C-26 4 -31 3 -31 0Z', c('#eef1f5')) +
      P('M-6 1L9 13H16L9 1Z', c('#b9c3cf')) + P('M24 -1L33 -2L33 1L24 1Z', c('#b9c3cf'));
    for (var i = 0; i < 8; i++) s += '<circle cx="' + (-20 + i * 5) + '" cy="-2.2" r="1" fill="' + c('#5b6b80') + '"/>';
    if (lights) s += '<circle cx="-30" cy="0.5" r="2.2" fill="#fff6c8"/><circle cx="2" cy="12" r="1.6" fill="#ff5a4f"/>';
    return s + '</g>';
  }

  /* ---------- career scenes (viewBox 0 0 400 200) ---------- */
  var SCENES = {
    vet: function (c, h, acc) {
      var r = rng(7), s = '';
      s += P('M0 118C40 96 86 94 128 110C170 126 206 90 254 98C300 106 342 88 400 100V200H0Z', c('#a9c79c'));
      s += P('M0 130C60 118 120 124 180 130C240 136 330 120 400 128V200H0Z', c('#86b072'));
      s += P('M0 146C120 138 280 140 400 144V200H0Z', c('#5e9a4c'));
      for (var i = 0; i < 95; i++) {
        var x = r() * 400;
        if (x > 248 && x < 344) continue;
        var hh = 18 + r() * 26, lean = (r() - 0.5) * 12, y = 148 + r() * 6;
        s += '<path d="M' + f1(x) + ' ' + f1(y) + 'q' + f1(lean / 2) + ' ' + f1(-hh / 2) + ' ' + f1(lean) + ' ' + f1(-hh) + '" stroke="' + c(i % 3 ? '#3d7a33' : '#4f8f3d') + '" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
      }
      s += '<rect x="266" y="150" width="60" height="30" rx="3" fill="' + c('#b3a693') + '"/>' +
        '<path d="M266 160h60M266 170h60M281 150v10M301 150v10M316 160v10M276 160v10M291 170v10M311 170v10" stroke="' + c('#8c7f6c') + '" stroke-width="1.2"/>' +
        '<ellipse cx="296" cy="150" rx="31" ry="6.5" fill="' + c('#d6cab6') + '"/><ellipse cx="296" cy="150.5" rx="24" ry="4.2" fill="' + c('#26211c') + '"/>' +
        '<path d="M274 151V116M318 151V116M270 117h52" stroke="' + c('#6e5236') + '" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M296 117v31" stroke="' + c('#dccb9f') + '" stroke-width="1.4"/><circle cx="296" cy="119" r="3.5" fill="' + c('#4a3826') + '"/>';
      s += P('M0 176C140 170 260 172 400 176V200H0Z', c('#40702f'));
      s += leopard(130, 168, c, 1);
      return s;
    },

    reef: function (c, h, acc) {
      var r = rng(11), id = 'sea' + (++uid), s = '';
      s += '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c('#3cc4cb') + '"/><stop offset="1" stop-color="' + c('#0b5f7f') + '"/></linearGradient></defs>';
      s += '<rect y="124" width="400" height="76" fill="url(#' + id + ')"/>';
      s += P('M20 126C60 108 124 106 180 126Z', c('#ead69e'));
      s += P('M42 124C74 111 124 109 164 124Z', c('#4d9a52'));
      s += palm(72, 120, 30, c) + palm(102, 116, 38, c) + palm(136, 120, 28, c);
      s += P('M232 128h86l-13 15h-61z', c('#e0613f')) + '<rect x="258" y="115" width="27" height="13" rx="1.5" fill="' + c('#f3efe4') + '"/>' +
        '<path d="M298 128V98" stroke="' + c('#5a4632') + '" stroke-width="2"/>' + P('M298 100l14 4-14 4z', acc);
      for (var i = 0; i < 16; i++) {
        var x = r() * 380, y = 136 + r() * 30;
        s += '<path d="M' + f1(x) + ' ' + f1(y) + 'q6 -3 12 0t12 0" stroke="' + c('#d3f7f4') + '" stroke-width="1.4" fill="none" opacity=".55"/>';
      }
      var corals = ['#f2998d', '#f6d26a', '#e46fa0', '#ffb27a'];
      for (var k = 0; k < 9; k++) {
        var cx = 14 + k * 46 + r() * 10, cy = 200, col = c(corals[k % 4]);
        s += '<path d="M' + f1(cx) + ' ' + cy + 'v-14m0 6q-7 -2 -8 -12m8 8q7 -2 8 -12m-8 4v-9" stroke="' + col + '" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".9"/>';
      }
      s += turtle(176, 172, c, 1);
      return s;
    },

    studio: function (c, h, acc, night) {
      var r = rng(5), s = '';
      s += skyline(-6, 406, 152, c, r, night, 34, 96);
      s += '<path d="M133 0V152M267 0V152" stroke="' + c('#2a2d36') + '" stroke-width="5"/>';
      s += '<rect y="150" width="400" height="50" fill="' + c('#2b2a30') + '"/><rect y="150" width="400" height="4" fill="' + c('#4a4651') + '"/>';
      s += P('M74 156H326L342 192H58Z', c('#3b3f4b'));
      for (var i = 0; i < 16; i++) {
        var x = 89 + i * 14.6;
        s += '<path d="M' + f1(x) + ' 162V187" stroke="' + c('#17181d') + '" stroke-width="2.2"/>' +
          '<rect x="' + f1(x - 4.2) + '" y="' + f1(163 + r() * 19) + '" width="8.4" height="5" rx="1.2" fill="' + (i % 4 === 0 ? acc : c('#ebe8e2')) + '"/>';
      }
      [[22, 100], [344, 100]].forEach(function (p) {
        s += '<rect x="' + (p[0] + 14) + '" y="' + (p[1] + 46) + '" width="6" height="8" fill="' + c('#1b1c21') + '"/>' +
          '<rect x="' + p[0] + '" y="' + p[1] + '" width="34" height="48" rx="4" fill="' + c('#1d1e24') + '"/>' +
          '<circle cx="' + (p[0] + 17) + '" cy="' + (p[1] + 31) + '" r="10.5" fill="' + c('#3a3c47') + '"/><circle cx="' + (p[0] + 17) + '" cy="' + (p[1] + 31) + '" r="4" fill="' + c('#15161a') + '"/>' +
          '<circle cx="' + (p[0] + 17) + '" cy="' + (p[1] + 11) + '" r="4" fill="' + c('#3a3c47') + '"/>';
      });
      return s;
    },

    ledger: function (c, h, acc, night) {
      var r = rng(9), s = '';
      s += skyline(-6, 406, 158, c, r, night, 50, 118);
      s += '<rect y="156" width="400" height="44" fill="' + c('#7a4e33') + '"/><rect y="156" width="400" height="3" fill="' + c('#9b6c49') + '"/>';
      var files = ['#ead9ae', '#d6b77c', '#c96f4a', '#ead9ae', '#8fa5b8'];
      files.forEach(function (col, i) {
        s += '<rect x="' + (28 + (i % 2) * 3) + '" y="' + (148 - i * 8) + '" width="74" height="8" rx="1.2" fill="' + c(col) + '"/>' +
          '<rect x="' + (80 - (i % 2) * 6) + '" y="' + (146 - i * 8) + '" width="12" height="3" rx="1" fill="' + c(col) + '"/>';
      });
      s += P('M166 112H252V156H166Z', c('#20232a')) + '<rect x="171" y="117" width="76" height="34" fill="' + c('#2f3540') + '"/>' +
        '<polyline points="175,145 187,139 198,142 209,131 220,134 231,122 242,126" fill="none" stroke="' + acc + '" stroke-width="2.4" stroke-linejoin="round"/>' +
        P('M154 156H264L271 163H147Z', c('#b9bdc7'));
      s += '<g transform="rotate(-6 320 168)"><rect x="286" y="150" width="74" height="40" fill="' + c('#f7f3ea') + '"/>' +
        '<path d="M293 158h58M293 165h58M293 172h40M293 179h52" stroke="' + c('#c9c2b2') + '" stroke-width="1.6"/>' +
        '<rect x="333" y="169" width="22" height="6" fill="' + acc + '" opacity=".4"/></g>';
      s += '<circle cx="330" cy="164" r="17" fill="#ffffff" opacity=".28" stroke="' + c('#34363c') + '" stroke-width="4.5"/>' +
        '<path d="M342 176L358 192" stroke="' + c('#34363c') + '" stroke-width="7" stroke-linecap="round"/>';
      return s;
    },

    fields: function (c, h, acc) {
      var s = '';
      s += P('M0 112C60 92 120 96 170 108C230 122 300 92 400 104V200H0Z', c('#aac8a4'));
      s += P('M0 126C80 116 170 122 240 126C300 130 350 118 400 122V200H0Z', c('#8db488'));
      s += '<rect y="134" width="400" height="66" fill="' + c('#84b25a') + '"/>';
      for (var i = -12; i <= 26; i++) {
        var xb = i * 26 - 60, t = (134 - 128) / (200 - 128), xt = 200 + (xb - 200) * t;
        s += '<path d="M' + f1(xt) + ' 134L' + f1(xb) + ' 200" stroke="' + c('#4f7a31') + '" stroke-width="' + (i % 2 ? 1.6 : 2.6) + '"/>';
      }
      s += '<rect x="322" y="117" width="28" height="15" fill="' + c('#dcc6a2') + '"/>' + P('M318 118L336 106L354 118Z', c('#a5532e')) +
        '<rect x="332" y="123" width="7" height="9" fill="' + c('#6b4a30') + '"/>';
      s += drone(250, 62, c, acc, 1, true);
      return s;
    },

    chart: function (c, h, acc) {
      var r = rng(13), s = '';
      s += P('M0 112C40 92 70 96 104 84C140 72 170 96 214 90C260 84 300 66 346 78C370 84 388 90 400 88V200H0Z', c('#7fa47a'));
      s += P('M0 130C70 120 150 126 220 122C290 118 350 126 400 122V200H0Z', c('#a7b86a'));
      for (var i = 0; i < 7; i++) s += P('M' + (i * 64 - 40) + ' 200L' + (i * 64 + 14) + ' 126H' + (i * 64 + 44) + 'L' + (i * 64 + 22) + ' 200Z', c(i % 2 ? '#c9b37a' : '#93ad57'), ' opacity=".75"');
      s += '<g fill="' + c('#7c8696') + '"><ellipse cx="300" cy="40" rx="46" ry="18"/><ellipse cx="268" cy="47" rx="30" ry="14"/><ellipse cx="336" cy="48" rx="32" ry="13"/><ellipse cx="306" cy="28" rx="26" ry="16"/></g>';
      for (var k = 0; k < 18; k++) {
        var x = 248 + r() * 116, y = 62 + r() * 44;
        s += '<path d="M' + f1(x) + ' ' + f1(y) + 'l-4 12" stroke="' + c('#9cc3e4') + '" stroke-width="1.6" stroke-linecap="round"/>';
      }
      s += '<rect y="160" width="400" height="40" fill="' + c('#6d4c35') + '"/><rect y="160" width="400" height="3" fill="' + c('#8d6748') + '"/>';
      s += '<g transform="translate(-22 0)">' + P('M118 96H254V156H118Z', c('#20232a')) + '<rect x="123" y="101" width="126" height="50" fill="' + c('#f4f6f8') + '"/>';
      [34, 26, 14, 30, 38, 11, 28, 32, 16, 36].forEach(function (b, j) {
        s += '<rect x="' + f1(129 + j * 11.8) + '" y="' + (147 - b) + '" width="8" height="' + b + '" fill="' + (b < 20 ? acc : c('#4f9fe0')) + '"/>';
      });
      s += '<path d="M126 127H246" stroke="' + c('#c0392b') + '" stroke-width="1.4" stroke-dasharray="4 3"/>';
      s += '<rect x="178" y="156" width="16" height="5" fill="' + c('#2b2f37') + '"/>' + P('M158 161H214L218 165H154Z', c('#b9bdc7')) + '</g>';
      s += '<g transform="translate(-34 0)"><path d="M320 160V112" stroke="' + c('#3a3f4b') + '" stroke-width="3"/><path d="M320 160q0 7 -7 7" stroke="' + c('#3a3f4b') + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
      s += P('M282 114a38 30 0 0 1 76 0c-6-5-13-5-19 0c-6-5-13-5-19 0c-6-5-13-5-19 0c-6-5-13-5-19 0z', acc) +
        '<path d="M301 112.5Q306 92 320 84M339 112.5Q334 92 320 84" stroke="#000000" stroke-opacity=".18" stroke-width="1.5" fill="none"/>' +
        '<path d="M320 84v-5" stroke="' + c('#3a3f4b') + '" stroke-width="3" stroke-linecap="round"/></g>';
      s += '<g transform="translate(18 6) rotate(-8 60 170)"><rect x="34" y="150" width="54" height="28" rx="2" fill="' + c('#f7f3ea') + '"/><path d="M40 158h40M40 165h40M40 172h26" stroke="' + c('#c9c2b2') + '" stroke-width="1.6"/></g>';
      return s;
    },

    tower: function (c, h, acc, night) {
      var s = '', lit = night ? '#ffd46e' : c('#9fd0e8');
      s += P('M0 132C80 126 160 130 240 128C300 126 360 131 400 129V200H0Z', c('#93a37f'));
      s += '<rect y="146" width="400" height="54" fill="' + c('#7d8c6c') + '"/>';
      s += '<rect x="282" y="126" width="118" height="22" fill="' + c('#c9ccd4') + '"/><rect x="282" y="124" width="118" height="4" fill="' + c('#9aa0ab') + '"/>';
      for (var w = 0; w < 9; w++) s += '<rect x="' + (288 + w * 12.5) + '" y="132" width="8" height="9" fill="' + lit + '" opacity="' + (night ? 1 : 0.8) + '"/>';
      s += P('M170 146H230L334 200H66Z', c('#43474f'));
      [[150, 153], [157, 162], [167, 174], [180, 189], [194, 200]].forEach(function (d) {
        s += '<path d="M200 ' + d[0] + 'V' + d[1] + '" stroke="' + c('#f4f1e6') + '" stroke-width="' + f1(1 + (d[0] - 146) / 18) + '"/>';
      });
      for (var i = 0; i < 7; i++) {
        var t = i / 6, y = 147 + 52 * t, rr = 0.9 + t * 1.8, ly = night ? '#ffe9a8' : c('#f4f1e6');
        s += '<circle cx="' + f1(170 - 104 * t) + '" cy="' + f1(y) + '" r="' + f1(rr) + '" fill="' + ly + '"/><circle cx="' + f1(230 + 104 * t) + '" cy="' + f1(y) + '" r="' + f1(rr) + '" fill="' + ly + '"/>';
      }
      s += '<g transform="translate(54 0)">' + P('M64 150V74H80V150Z', c('#d9d4c7')) + P('M60 150H84V146H60Z', c('#b3ad9e'));
      s += P('M48 74L55 55H89L96 74Z', c('#5d6675')) + '<rect x="57" y="59" width="30" height="11" fill="' + lit + '"/>' +
        '<path d="M64.5 59v11M72 59v11M79.5 59v11" stroke="' + c('#5d6675') + '" stroke-width="1.5"/>' +
        P('M50 55H94L87 48H57Z', c('#3d4350')) + '<path d="M72 48V34" stroke="' + c('#3d4350') + '" stroke-width="2"/><circle cx="72" cy="33" r="2.4" fill="#ff4d4d"/></g>';
      s += '<path d="M352 124V100" stroke="' + c('#8a909b') + '" stroke-width="3"/><g transform="rotate(-18 352 96)">' + P('M334 96Q352 84 370 96Q352 108 334 96Z', c('#e6e8ec')) + '</g>';
      s += plane(262, 68, c, acc, 1, night || h > 17.6 || h < 6.4);
      return s;
    },

    chip: function (c, h, acc, night) {
      var r = rng(23), s = '';
      s += skyline(-6, 406, 156, c, r, night, 40, 104);
      s += '<circle cx="38" cy="126" r="26" fill="' + c('#4f8a4a') + '"/><circle cx="64" cy="136" r="20" fill="' + c('#5e9a52') + '"/><rect x="44" y="140" width="5" height="18" fill="' + c('#5a4632') + '"/>';
      s += '<rect y="156" width="400" height="44" fill="' + c('#3c4250') + '"/><rect y="156" width="400" height="3" fill="' + c('#566074') + '"/>';
      s += P('M94 98H206V152H94Z', c('#1b1f27')) + '<rect x="98" y="102" width="104" height="46" fill="' + c('#0e1218') + '"/>';
      ['M102 113h10v-6h14v6h8v-6h18v6h10v-6h14v6h22', 'M102 127h22v-6h22v6h22v-6h22v6h10', 'M102 141h6v-6h6v6h6v-6h6v6h6v-6h6v6h6v-6h6v6h6v-6h6v6h6v-6h6v6h6v-6h6v6h14'].forEach(function (d, i) {
        s += '<path d="' + d + '" stroke="' + (i === 1 ? acc : c(i ? '#7cc4ff' : '#5fe3a1')) + '" stroke-width="1.6" fill="none"/>';
      });
      s += '<rect x="144" y="152" width="12" height="5" fill="' + c('#2b2f37') + '"/>';
      s += P('M214 98H318V152H214Z', c('#1b1f27')) + '<rect x="218" y="102" width="96" height="46" fill="' + c('#101521') + '"/>';
      var cols = ['#e86a6a', '#6ab0e8', '#e8c46a', '#8ae86a', '#c46ae8'];
      for (var k = 0; k < 16; k++) s += '<rect x="' + f1(222 + r() * 76) + '" y="' + f1(106 + r() * 30) + '" width="' + f1(6 + r() * 12) + '" height="' + f1(4 + r() * 7) + '" fill="' + c(cols[k % 5]) + '" opacity=".75"/>';
      s += '<rect x="260" y="152" width="12" height="5" fill="' + c('#2b2f37') + '"/>';
      s += '<g transform="translate(206 178) scale(.7)">';
      for (var p = -2; p <= 2; p++) s += '<path d="M' + (p * 8) + ' -24v-7M' + (p * 8) + ' 24v7M-24 ' + (p * 8) + 'h-7M24 ' + (p * 8) + 'h7" stroke="' + c('#d9b45a') + '" stroke-width="3"/>';
      s += '<rect x="-24" y="-24" width="48" height="48" rx="4" fill="' + c('#1e232b') + '"/><rect x="-14" y="-14" width="28" height="28" rx="2" fill="' + acc + '"/>' +
        '<path d="M-9 -7h7v7h11M-9 6h6v-4M4 -9v5h5" stroke="#ffffff" stroke-width="1.4" fill="none" opacity=".75"/></g>';
      return s;
    }
  };

  function sunSvg(h, W, H) {
    var p = A.sunPos(h), x = p.x / 100 * W, y = p.y / 100 * H;
    if (p.sun) {
      return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + (W * 0.075) + '" fill="#ffd27a" opacity=".35"/>' +
        '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + (W * 0.045) + '" fill="#fff1c2"/>';
    }
    return '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + (W * 0.032) + '" fill="#f4f1e6"/>' +
      '<circle cx="' + f1(x + W * 0.014) + '" cy="' + f1(y - W * 0.008) + '" r="' + (W * 0.028) + '" fill="' + A.sky(h).top + '"/>';
  }
  function starsSvg(h, W, H, seed) {
    var L = A.sky(h).light;
    if (L > 0.5) return '';
    var r = rng(seed || 3), s = '<g fill="#ffffff" opacity="' + f1(1 - L * 2) + '">';
    for (var i = 0; i < 34; i++) s += '<circle cx="' + f1(r() * W) + '" cy="' + f1(r() * H * 0.55) + '" r="' + f1(0.4 + r() * 0.9) + '"/>';
    return s + '</g>';
  }
  A.stars = function (h) {
    return '<svg viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + starsSvg(h, 400, 200, 3) + '</svg>';
  };

  /* scene(name, hour, {accent, sky:true}) — with sky:true the sky and sun are painted in */
  A.scene = function (name, h, o) {
    o = o || {};
    h = A.hour(h);
    var c = lighter(h), sky = A.sky(h), night = sky.light < 0.42;
    var acc = o.accent || '#e2552d';
    var body = (SCENES[name] || SCENES.fields)(c, h, acc, night);
    var pre = '';
    if (o.sky) {
      var gid = 'sk' + (++uid);
      pre = '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky.top + '"/><stop offset="1" stop-color="' + sky.bottom + '"/></linearGradient></defs>' +
        '<rect width="400" height="200" fill="url(#' + gid + ')"/>' + starsSvg(h, 400, 200, 3) + sunSvg(h, 400, 200);
    }
    return '<svg class="scn" viewBox="0 0 400 200" preserveAspectRatio="' + (o.fit || 'xMidYMax slice') + '" role="img" aria-label="' + (o.label || '') + '">' + pre + body + '</svg>';
  };

  /* Home-page horizon: one dawn, many careers */
  A.panorama = function () {
    var h = 6.9, c = lighter(h), r = rng(21), s = '';
    var W = 1200, H = 320;
    s += '<circle cx="470" cy="236" r="120" fill="#ffd9a0" opacity=".35"/><circle cx="470" cy="236" r="66" fill="#fff0c8"/>';
    s += P('M0 222C110 186 210 182 320 204C430 226 520 176 640 186C760 196 860 160 980 178C1080 192 1140 182 1200 188V320H0Z', c('#a7c59b'));
    // left: sugarcane and leopard
    s += P('M0 250C100 240 220 242 330 252V320H0Z', c('#5e9a4c'));
    for (var i = 0; i < 70; i++) {
      var x = r() * 330, hh = 20 + r() * 30, lean = (r() - 0.5) * 12, y = 252 + r() * 8;
      s += '<path d="M' + f1(x) + ' ' + f1(y) + 'q' + f1(lean / 2) + ' ' + f1(-hh / 2) + ' ' + f1(lean) + ' ' + f1(-hh) + '" stroke="' + c(i % 3 ? '#3d7a33' : '#4f8f3d') + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    }
    s += leopard(170, 288, c, 1.35);
    // middle-left: the sea with an island and a boat
    s += '<rect x="330" y="246" width="300" height="80" fill="' + c('#2fb3c0') + '"/>';
    s += P('M330 246C400 252 560 250 630 246V262H330Z', c('#57cfd4'));
    s += P('M372 248C410 230 480 228 524 248Z', c('#ead69e')) + P('M392 246C420 234 474 232 508 246Z', c('#4d9a52'));
    s += palm(420, 242, 32, c) + palm(452, 238, 40, c) + palm(486, 243, 28, c);
    s += P('M548 252h70l-11 13h-48z', c('#e0613f')) + '<rect x="566" y="240" width="22" height="12" fill="' + c('#f3efe4') + '"/>';
    for (var w = 0; w < 10; w++) s += '<path d="M' + f1(340 + r() * 270) + ' ' + f1(272 + r() * 40) + 'q6 -3 12 0t12 0" stroke="#e3fbf8" stroke-width="1.6" fill="none" opacity=".6"/>';
    // middle-right: the city (studio + office)
    s += skyline(630, 880, 262, c, r, false, 40, 120);
    s += '<rect x="630" y="258" width="250" height="70" fill="' + c('#5b6178') + '"/>';
    // right: fields and a drone
    s += '<rect x="880" y="244" width="320" height="80" fill="' + c('#84b25a') + '"/>';
    for (var k = 0; k < 18; k++) {
      var xb = 880 + k * 24 - 40;
      s += '<path d="M' + f1(1040 + (xb - 1040) * 0.12) + ' 244L' + f1(xb) + ' 320" stroke="' + c('#4f7a31') + '" stroke-width="2"/>';
    }
    s += drone(1030, 150, c, '#ff7a1a', 1.5, true);
    s += '<path d="M660 112C700 104 760 100 806 96" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".45" fill="none"/>' + plane(830, 94, c, '#2f55c8', 0.8, false);
    s += P('M0 300C300 292 900 292 1200 300V320H0Z', c('#3f6e2f'));
    return '<svg class="pano-svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A dawn horizon: a leopard in sugarcane fields, an island with palm trees, a city skyline, a drone over farm fields and a plane overhead">' + s + '</svg>';
  };

  /* Ending seal: a round stamp with the career's icon */
  A.seal = function (icon, mood, theme) {
    var ring = mood === 'best' ? '#f2b705' : mood === 'low' ? '#d9534f' : '#9aa3ad';
    return '<svg class="seal" viewBox="0 0 120 120" aria-hidden="true">' +
      '<circle cx="60" cy="60" r="56" fill="' + ring + '"/>' +
      '<circle cx="60" cy="60" r="47" fill="' + theme + '"/>' +
      '<circle cx="60" cy="60" r="41" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="3 4" opacity=".7"/>' +
      '<g transform="translate(36 36) scale(2)" color="#ffffff">' + (I[icon] ? '<g fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[icon].replace(/currentColor/g, '#ffffff') + '</g>' : '') + '</g></svg>';
  };

  window.EkArt = A;
})();
