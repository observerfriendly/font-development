(function () {
  'use strict';

  /* ---------- Course data (titles from the original course) ---------- */
  var MODULES = [
    'Typographic architecture', 'Font file architecture', 'Unicode and writing systems',
    'Python and FontTools', 'OpenType intelligence', 'Variable typography', 'Font production',
    'Text rendering', 'Web typography infrastructure', 'Creative engineering'
  ];
  var LESSONS = [
    'Glyph anatomy and coordinate systems', 'Bézier geometry and contours', 'Spacing, metrics and optical correction',
    'TTF, OTF and WOFF2', 'OpenType table architecture', 'Inspecting fonts with TTX',
    'Characters, codepoints and glyph IDs', 'Character mapping and script coverage', 'Multiscript typography',
    'Engineering environment', 'Reading and modifying metadata', 'Automated font inspection',
    'GSUB and glyph substitution', 'GPOS and contextual positioning', 'Ligatures and feature development',
    'Axes, masters and interpolation', 'Variation tables and named instances', 'Responsive and kinetic typography',
    'UFO and designspace sources', 'Compiling fonts with Fontmake', 'Quality assurance and validation',
    'HarfBuzz and text shaping', 'Clusters, advances and positioning', 'Rasterization and hinting',
    'Compression and WOFF2', 'Subsetting and unicode-range', 'Performance and font delivery',
    'Generative typography systems', 'Building a font inspection tool', 'Final project: Computational type laboratory'
  ];
  var HUES = [250, 285, 320, 350, 65, 95, 135, 170, 205, 228];
  var ICONS = [
    'M4 20h16M6 20V8l6-4 6 4v12',
    'M7 3h7l4 4v14H7zM14 3v4h4',
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
    'M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14',
    'M4 8h10M18 8h2M4 16h2M10 16h10M14 6v4M6 14v4',
    'M4 20V4M4 20h16M4 16c5 0 6-8 16-10',
    'M4 20h16M6 20v-8l5 3v-3l5 3V8h2v12',
    'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
    'M3 9a14 14 0 0 1 18 0M6 13a9 9 0 0 1 12 0M9.5 16.5a4 4 0 0 1 5 0M12 20h.01',
    'M12 3v6M12 15v6M3 12h6M15 12h6'
  ];
  var AVAILABLE = { 1: true };
  var SECTIONS = ['Glyph position and metrics', 'Ink bounds and advance', 'The letter template', 'Plot a point', 'Character to glyph', 'Quiz', 'Your notes'];

  function hueStyle(h) { return '--fg-c:oklch(0.4 0.14 ' + h + ');--bg-c:oklch(0.95 0.04 ' + h + ')'; }
  function modOf(n) { return Math.floor((n - 1) / 3); }

  /* ---------- Storage (autosave, safe when blocked) ---------- */
  var KEY = 'fd:v1';
  var memory = null;
  function defaults() {
    return {
      v: 1, minutes: 0,
      lessons: { 1: { read: [], labTouched: false, exOk: false, assessed: false, complete: false } },
      notes: { 1: '' }, scroll: { 1: 0 },
      lab: { letter: 'H', layers: { metrics: true, points: true, handles: false, ref: false }, size: 32, upm: 1000, x: 75, y: 700, base: 50 },
      ex: { x: '', y: '' }, quiz: { answers: {}, results: null, attempts: 0 }
    };
  }
  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    var base = defaults();
    if (!raw) return base;
    try {
      var s = JSON.parse(raw);
      return merge(base, s);
    } catch (e) { return base; }
  }
  function merge(a, b) {
    if (b === null || typeof b !== 'object' || Array.isArray(b)) return b === undefined ? a : b;
    var out = Array.isArray(a) ? [] : {};
    var k;
    for (k in a) out[k] = a[k];
    for (k in b) out[k] = (a && typeof a[k] === 'object' && !Array.isArray(a[k]) && a[k] !== null) ? merge(a[k], b[k]) : b[k];
    return out;
  }
  var S = load();
  var saveTimer = null, saveEl;
  function save() {
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      var ok = true;
      try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { ok = false; }
      if (saveEl) {
        saveEl.textContent = ok ? 'Saved' : 'Not saved (browser storage is off)';
        saveEl.style.opacity = 1;
        clearTimeout(save.fade);
        save.fade = setTimeout(function () { saveEl.style.opacity = 0; }, 1600);
      }
    }, 250);
  }

  /* ---------- Progress ---------- */
  function stages(n) {
    var L = S.lessons[n];
    if (!L) return { read: false, practiced: false, assessed: false, complete: false };
    return {
      read: L.read.length >= 5,
      practiced: !!(L.labTouched && L.exOk),
      assessed: !!L.assessed,
      complete: !!L.complete
    };
  }
  var STAGE_NAMES = ['Read', 'Practiced', 'Assessed', 'Complete'];
  var STAGE_KEYS = ['read', 'practiced', 'assessed', 'complete'];

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    var st = stages(1), counts = [0, 0, 0, 0];
    STAGE_KEYS.forEach(function (k, i) { if (st[k]) counts[i]++; });
    var desc = ['Finished reading every part', 'Lab used and exercise correct', 'Quiz submitted and graded', 'Marked complete by you'];
    document.getElementById('stages').innerHTML = STAGE_NAMES.map(function (n, i) {
      return '<div class="stage"><b>' + counts[i] + '</b><span>' + n + '</span><em>of 30 lessons · ' + desc[i] + '</em></div>';
    }).join('');
    document.getElementById('studyLine').textContent = 'Study time so far: ' + Math.round(S.minutes) + ' min.';
    var started = S.lessons[1].read.length > 0 || S.lessons[1].labTouched;
    document.getElementById('resumeBtn').textContent = started ? 'Continue Lesson 01' : 'Start Lesson 01';

    var html = '';
    for (var m = 0; m < 10; m++) {
      html += '<div class="mod" style="' + hueStyle(HUES[m]) + '"><div class="chip"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[m] + '"/></svg></i><span><small>Module ' + String(m + 1).padStart(2, '0') + '</small>' + MODULES[m] + '</span></div><div>';
      for (var j = 1; j <= 3; j++) {
        var n = m * 3 + j, num = String(n).padStart(2, '0'), on = AVAILABLE[n];
        var s = stages(n), strip = '<span class="strip" aria-hidden="true">' + STAGE_KEYS.map(function (k) { return '<s class="' + (s[k] ? 'on' : '') + '"></s>'; }).join('') + '</span>';
        var label = on ? (STAGE_KEYS.filter(function (k) { return s[k]; }).length ? STAGE_NAMES[STAGE_KEYS.filter(function (k) { return s[k]; }).length - 1] : 'Not started') : 'Not yet available';
        var tag = on ? 'a href="#lesson-' + n + '"' : 'div';
        html += '<' + tag + ' class="lrow' + (on ? '' : ' off') + '"><span class="n">' + num + '</span><span class="t">' + LESSONS[n - 1] + '</span>' + strip + '<span class="status">' + label + '</span></' + (on ? 'a' : 'div') + '>';
      }
      html += '</div></div>';
    }
    document.getElementById('curriculum').innerHTML = html;
  }

  /* ---------- Letter geometry (1000-unit design space, y up) ---------- */
  var SC = 0.3, OX = 90, BY = 290;
  function px(X) { return OX + X * SC; }
  function py(Y) { return BY - Y * SC; }
  var K = 0.5523;
  function ellipse(cx, cy, rx, ry, startIdx) {
    var pts = [[cx - rx, cy], [cx, cy + ry], [cx + rx, cy], [cx, cy - ry]];
    var kx = rx * K, ky = ry * K;
    var segs = [
      [[cx - rx, cy + ky], [cx - kx, cy + ry]], [[cx + kx, cy + ry], [cx + rx, cy + ky]],
      [[cx + rx, cy - ky], [cx + kx, cy - ry]], [[cx - kx, cy - ry], [cx - rx, cy - ky]]
    ];
    var d = 'M' + pts[0].join(' ');
    var handles = [];
    for (var i = 0; i < 4; i++) {
      var nxt = pts[(i + 1) % 4];
      d += ' C' + segs[i][0].join(' ') + ' ' + segs[i][1].join(' ') + ' ' + nxt.join(' ');
      handles.push([pts[i], segs[i][0]], [nxt, segs[i][1]]);
    }
    return { d: d + ' Z', pts: pts, handles: handles };
  }
  var oOuter = ellipse(300, 250, 260, 260), oInner = ellipse(300, 250, 170, 190);
  var LETTERS = {
    H: {
      adv: 740, ink: [80, 0, 660, 700],
      d: 'M80 0 L170 0 L170 310 L570 310 L570 0 L660 0 L660 700 L570 700 L570 390 L170 390 L170 700 L80 700 Z',
      pts: [[80, 0], [170, 0], [170, 310], [570, 310], [570, 0], [660, 0], [660, 700], [570, 700], [570, 390], [170, 390], [170, 700], [80, 700]],
      handles: [], over: false,
      rules: [
        'All 12 points are corners. Keep every stem edge exactly vertical, so matching points share the same x value.',
        'Put the feet on the baseline (y = 0) and the tops on the cap height (y = 700).',
        'The crossbar sits a little above the middle. Its top and bottom edges each use one y value, shared by both sides.',
        'Left stem points share x = 80 and 170. Right stem points share x = 570 and 660.'
      ]
    },
    o: {
      adv: 600, ink: [40, -10, 560, 510],
      d: oOuter.d + ' ' + oInner.d,
      pts: oOuter.pts.concat(oInner.pts),
      handles: oOuter.handles.concat(oInner.handles), over: true,
      rules: [
        'Place on-curve points only at the extremes: leftmost, top, rightmost and bottom. Points 1–4 are the outside, points 5–8 are the inside counter.',
        'Handles are horizontal at the top and bottom, and vertical at the left and right. That keeps the curve smooth.',
        'Each handle is about 55% of the radius long. Shorter makes the shape pinch, longer makes it bulge.',
        'Round letters go slightly past the baseline and x-height (here −10 and 510). This is called overshoot, and it stops round shapes looking too small.'
      ]
    },
    n: {
      adv: 580, ink: [80, 0, 500, 510],
      d: 'M80 0 L170 0 L170 320 C170 400 230 440 300 440 C370 440 410 400 410 320 L410 0 L500 0 L500 330 C500 450 430 510 320 510 C250 510 200 480 170 430 L160 500 L80 500 Z',
      pts: [[80, 0], [170, 0], [170, 320], [300, 440], [410, 320], [410, 0], [500, 0], [500, 330], [320, 510], [170, 430], [160, 500], [80, 500]],
      handles: [
        [[170, 320], [170, 400]], [[300, 440], [230, 440]], [[300, 440], [370, 440]], [[410, 320], [410, 400]],
        [[500, 330], [500, 450]], [[320, 510], [430, 510]], [[320, 510], [250, 510]], [[170, 430], [200, 480]]
      ], over: true,
      rules: [
        'The stem is straight: its points sit on the baseline and on the x-height, with matching x values.',
        'The arch starts from the stem, so the curve leaves the stem at a smooth angle instead of a sharp corner.',
        'The top of the arch is round, so it gets overshoot above the x-height (here 510).',
        'The two legs on the right end flat on the baseline. Their points share y = 0.'
      ]
    }
  };

  /* ---------- Lab ---------- */
  var svgNS = 'http://www.w3.org/2000/svg';
  function el(name, attrs, text) {
    var e = document.createElementNS(svgNS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }
  function clear(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  var lab = {};
  function drawLetter() {
    var L = LETTERS[S.lab.letter];
    clear(lab.ref); clear(lab.metrics); clear(lab.handles); clear(lab.points);
    lab.ref.appendChild(el('path', { d: pathPx(L.d), fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.5, 'fill-rule': 'evenodd' }));
    // metrics
    var lines = [['Ascender', 750], ['Cap height', 700], ['x-height', 500], ['Baseline', 0], ['Descender', -200]];
    if (L.over) { lab.metrics.appendChild(el('rect', { x: 20, y: py(510), width: 480, height: 10 * SC, fill: '#d4291d', opacity: .12 })); lab.metrics.appendChild(el('rect', { x: 20, y: py(0), width: 480, height: 10 * SC, fill: '#d4291d', opacity: .12 })); }
    lines.forEach(function (l) {
      var base = l[1] === 0;
      lab.metrics.appendChild(el('line', { x1: 20, x2: 500, y1: py(l[1]), y2: py(l[1]), stroke: base ? '#d4291d' : '#d4d4d4', 'stroke-width': base ? 1.5 : 1, 'stroke-dasharray': base ? '' : '3 3' }));
      lab.metrics.appendChild(el('text', { x: 24, y: py(l[1]) - 4, class: 'svgt' }, l[0] + ' ' + l[1]));
    });
    lab.metrics.appendChild(el('line', { x1: px(0), x2: px(0), y1: 40, y2: 345, stroke: '#111', 'stroke-width': 1 }));
    lab.metrics.appendChild(el('line', { x1: px(L.adv), x2: px(L.adv), y1: 40, y2: 345, stroke: '#111', 'stroke-width': 1, 'stroke-dasharray': '2 3' }));
    lab.metrics.appendChild(el('text', { x: px(0) + 3, y: 352, class: 'svgt' }, 'Origin'));
    lab.metrics.appendChild(el('text', { x: px(L.adv) + 3, y: 352, class: 'svgt' }, 'Advance ' + L.adv));
    // handles
    L.handles.forEach(function (h) {
      lab.handles.appendChild(el('line', { x1: px(h[0][0]), y1: py(h[0][1]), x2: px(h[1][0]), y2: py(h[1][1]), stroke: '#111', 'stroke-width': 1 }));
      lab.handles.appendChild(el('circle', { cx: px(h[1][0]), cy: py(h[1][1]), r: 3.2, fill: '#fff', stroke: '#111', 'stroke-width': 1.2 }));
    });
    // points
    L.pts.forEach(function (p, i) {
      lab.points.appendChild(el('rect', { x: px(p[0]) - 8, y: py(p[1]) - 8, width: 16, height: 16, fill: '#111' }));
      lab.points.appendChild(el('text', { x: px(p[0]), y: py(p[1]), class: 'svgn' }, String(i + 1)));
    });
    var t = document.getElementById('rulesTitle');
    t.textContent = 'Where the points go · ' + S.lab.letter;
    var ol = document.getElementById('rulesList'); ol.innerHTML = '';
    L.rules.forEach(function (r) { var li = document.createElement('li'); li.textContent = r; ol.appendChild(li); });
    var btns = document.querySelectorAll('[data-letter]');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-checked', btns[i].dataset.letter === S.lab.letter ? 'true' : 'false');
    document.getElementById('labTitle').textContent = 'Template for the letter ' + S.lab.letter;
    updateMarker();
  }
  function pathPx(d) {
    // convert design-space path to svg px
    var tokens = d.match(/[MLCZ]|-?\d+\.?\d*/g), out = '', i = 0, cmd = '';
    while (i < tokens.length) {
      var t = tokens[i];
      if (/[MLCZ]/.test(t)) { cmd = t; out += t; i++; if (t === 'Z') out += ' '; continue; }
      var x = +tokens[i], y = +tokens[i + 1];
      out += ' ' + px(x).toFixed(2) + ' ' + py(y).toFixed(2);
      i += 2;
    }
    return out;
  }
  function applyLayers() {
    var m = { metrics: lab.metrics, points: lab.points, handles: lab.handles, ref: lab.ref };
    for (var k in m) m[k].style.display = S.lab.layers[k] ? '' : 'none';
    var cbs = document.querySelectorAll('[data-layer]');
    for (var i = 0; i < cbs.length; i++) cbs[i].checked = !!S.lab.layers[cbs[i].dataset.layer];
  }
  function num(v) { var n = parseFloat(v); return isFinite(n) ? n : NaN; }
  function updateMarker() {
    var L = S.lab, ro = document.getElementById('readout');
    var size = num(L.size), upm = num(L.upm), X = num(L.x), Y = num(L.y), base = num(L.base);
    if ([size, upm, X, Y, base].some(isNaN) || upm === 0) { ro.textContent = 'Enter all five numbers.'; lab.mk.style.display = 'none'; lab.mkx.style.display = 'none'; return; }
    var xp = X * size / upm, yp = base - Y * size / upm;
    ro.textContent = 'x = ' + xp.toFixed(2) + ' px, y = ' + yp.toFixed(2) + ' px';
    // show marker on the 1000-unit template, proportional to UPM
    var cx = px(X * 1000 / upm), cy = py(Y * 1000 / upm);
    var inView = cx >= 0 && cx <= 520 && cy >= 0 && cy <= 360;
    lab.mk.style.display = lab.mkx.style.display = inView ? '' : 'none';
    lab.mk.setAttribute('cx', cx); lab.mk.setAttribute('cy', cy);
    lab.mkx.setAttribute('d', 'M' + (cx - 14) + ' ' + cy + 'H' + (cx + 14) + 'M' + cx + ' ' + (cy - 14) + 'V' + (cy + 14));
  }
  function initLab() {
    lab.ref = document.getElementById('gRef'); lab.metrics = document.getElementById('gMetrics');
    lab.handles = document.getElementById('gHandles'); lab.points = document.getElementById('gPoints');
    lab.mk = document.getElementById('mk'); lab.mkx = document.getElementById('mkx');
    var ids = { size: 'fSize', upm: 'fUpm', x: 'fX', y: 'fY', base: 'fBase' };
    Object.keys(ids).forEach(function (k) {
      var inp = document.getElementById(ids[k]);
      inp.value = S.lab[k];
      inp.addEventListener('input', function () { S.lab[k] = inp.value === '' ? '' : inp.value; S.lessons[1].labTouched = true; updateMarker(); save(); updateOutlineMini(); });
    });
    document.querySelectorAll('[data-layer]').forEach(function (cb) {
      cb.addEventListener('change', function () { S.lab.layers[cb.dataset.layer] = cb.checked; S.lessons[1].labTouched = true; applyLayers(); save(); updateOutlineMini(); });
    });
    document.querySelectorAll('[data-letter]').forEach(function (b) {
      b.addEventListener('click', function () { S.lab.letter = b.dataset.letter; S.lessons[1].labTouched = true; drawLetter(); save(); updateOutlineMini(); });
    });
    // arrow keys within the letter picker
    document.querySelector('.seg').addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var order = ['H', 'o', 'n'], i = order.indexOf(S.lab.letter);
      i = (i + (e.key === 'ArrowRight' ? 1 : 2)) % 3;
      S.lab.letter = order[i]; drawLetter(); save();
      document.querySelector('[data-letter="' + order[i] + '"]').focus();
    });
    applyLayers(); drawLetter();
  }

  /* ---------- Exercise ---------- */
  function initExercise() {
    var x = document.getElementById('exX'), y = document.getElementById('exY'), msg = document.getElementById('exMsg');
    x.value = S.ex.x; y.value = S.ex.y;
    function sv() { S.ex.x = x.value; S.ex.y = y.value; save(); }
    x.addEventListener('input', sv); y.addEventListener('input', sv);
    document.getElementById('exCheck').addEventListener('click', function () {
      var ax = num(x.value), ay = num(y.value);
      if (isNaN(ax) || isNaN(ay)) { msg.textContent = 'Enter both numbers first.'; return; }
      var okx = Math.abs(ax - 2.4) <= 0.01, oky = Math.abs(ay - 27.6) <= 0.01;
      if (okx && oky) { msg.textContent = 'Correct.'; S.lessons[1].exOk = true; }
      else if (okx) msg.textContent = 'x is right. Check y: remember to subtract from the baseline.';
      else if (oky) msg.textContent = 'y is right. Check x: multiply by size, then divide by UPM.';
      else msg.textContent = 'Not yet. Try x = X × size ÷ UPM first.';
      save(); updateOutlineMini();
    });
    if (S.lessons[1].exOk) msg.textContent = 'Correct.';
  }

  /* ---------- Quiz ---------- */
  var QUIZ = [
    { q: 'A font has 1,000 UPM and is shown at 30 px. A point has x = 500. How many pixels from the origin is it?', a: 15, why: '500 × 30 ÷ 1000 = 15 px.' },
    { q: 'A font has 2,048 UPM and is shown at 32 px. How many font units fit in one pixel?', a: 64, why: '2048 ÷ 32 = 64 units per pixel.' },
    { q: 'A glyph has an advance of 600 units in a 1,000 UPM font shown at 40 px. How many pixels does the cursor move?', a: 24, why: '600 × 40 ÷ 1000 = 24 px.' },
    { q: 'A glyph has an advance of 500. Its ink ends at x = 470. What is the right side bearing?', a: 30, why: 'RSB = advance − ink right edge = 500 − 470 = 30.' },
    { q: 'A shape’s ink runs from y = −190 up to y = 810. How tall is the ink, in font units?', a: 1000, why: 'Height = 810 − (−190) = 1000.' }
  ];
  function initQuiz() {
    var ol = document.getElementById('qs'), form = document.getElementById('quiz'), msg = document.getElementById('quizMsg');
    ol.innerHTML = '';
    QUIZ.forEach(function (q, i) {
      var li = document.createElement('li'); li.id = 'q' + i;
      li.innerHTML = '<label for="qa' + i + '">' + q.q + '</label><div class="fields"><input id="qa' + i + '" type="number" inputmode="decimal" step="any" aria-describedby="qf' + i + '"></div><p class="fb" id="qf' + i + '"></p>';
      ol.appendChild(li);
      var inp = li.querySelector('input');
      inp.value = S.quiz.answers[i] !== undefined ? S.quiz.answers[i] : '';
      inp.addEventListener('input', function () { S.quiz.answers[i] = inp.value; save(); });
    });
    function paint() {
      var r = S.quiz.results; if (!r) return;
      QUIZ.forEach(function (q, i) {
        var li = document.getElementById('q' + i), fb = document.getElementById('qf' + i);
        li.className = r[i] ? 'ok' : 'bad';
        fb.textContent = (r[i] ? 'Correct. ' : 'Not quite. ') + q.why;
      });
      var score = r.filter(Boolean).length;
      msg.textContent = 'Score: ' + score + ' of ' + QUIZ.length + ' · attempt ' + S.quiz.attempts;
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var empty = QUIZ.some(function (q, i) { return S.quiz.answers[i] === undefined || S.quiz.answers[i] === ''; });
      if (empty) { msg.textContent = 'Answer all five questions, then submit.'; return; }
      S.quiz.results = QUIZ.map(function (q, i) { return Math.abs(num(S.quiz.answers[i]) - q.a) < 0.005; });
      S.quiz.attempts++; S.lessons[1].assessed = true;
      paint(); save(); updateOutlineMini();
    });
    document.getElementById('quizReset').addEventListener('click', function () {
      S.quiz.answers = {}; S.quiz.results = null; msg.textContent = '';
      QUIZ.forEach(function (q, i) { document.getElementById('qa' + i).value = ''; document.getElementById('q' + i).className = ''; document.getElementById('qf' + i).textContent = ''; });
      save();
    });
    paint();
  }

  /* ---------- Notes + complete ---------- */
  function initNotes() {
    var t = document.getElementById('notes'); t.value = S.notes[1] || '';
    t.addEventListener('input', function () { S.notes[1] = t.value; save(); });
    var b = document.getElementById('completeBtn');
    function paint() { var c = S.lessons[1].complete; b.setAttribute('aria-pressed', c); b.textContent = c ? 'Lesson complete. Undo' : 'Mark lesson complete'; }
    b.addEventListener('click', function () { S.lessons[1].complete = !S.lessons[1].complete; paint(); save(); updateOutlineMini(); });
    paint();
  }

  /* ---------- Outline, read tracking, scroll memory ---------- */
  var observer = null, tick = null;
  function buildOutline() {
    var ol = document.getElementById('outline');
    ol.innerHTML = SECTIONS.map(function (s, i) { return '<li><a href="#s' + (i + 1) + '" data-o="' + (i + 1) + '"><b>' + String(i + 1).padStart(2, '0') + '</b>' + s + '</a></li>'; }).join('');
    ol.addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      e.preventDefault();
      document.getElementById('s' + a.dataset.o).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    });
    // in-article links (#s3, #s4 ...) scroll without changing the route
    document.getElementById('lessonBody').addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#s"]'); if (!a) return;
      e.preventDefault();
      document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    });
  }
  function setCurrent(n) {
    document.querySelectorAll('#outline a').forEach(function (a) { a.setAttribute('aria-current', a.dataset.o === String(n) ? 'true' : 'false'); });
  }
  function updateOutlineMini() {
    var st = stages(1);
    document.getElementById('miniProgress').innerHTML = STAGE_KEYS.map(function (k, i) { return '<div class="' + (st[k] ? 'done' : '') + '"><span>' + STAGE_NAMES[i] + '</span><span>' + (st[k] ? 'Yes' : '–') + '</span></div>'; }).join('');
    var got = STAGE_NAMES.filter(function (n, i) { return st[STAGE_KEYS[i]]; });
    document.getElementById('metaStages').textContent = 'Progress: ' + (got.length ? got.join(', ') : 'Not started') + ' · ' + got.length + ' of 4 stages';
  }
  function startObserving() {
    stopObserving();
    var secs = document.querySelectorAll('[data-sec]');
    var vis = {};
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var n = +en.target.dataset.sec;
        vis[n] = en.isIntersecting;
        if (en.isIntersecting && S.lessons[1].read.indexOf(n) < 0 && n <= 5) {
          S.lessons[1].read.push(n); save(); updateOutlineMini();
        }
      });
      var cur = 1;
      for (var n = 1; n <= 7; n++) if (vis[n]) { cur = n; break; }
      setCurrent(cur);
    }, { rootMargin: '-80px 0px -45% 0px', threshold: 0 });
    secs.forEach(function (s) { observer.observe(s); });
    tick = setInterval(function () { if (!document.hidden) { S.minutes += 0.25; save(); } }, 15000);
  }
  function stopObserving() { if (observer) observer.disconnect(); observer = null; clearInterval(tick); }
  var scrollT;
  window.addEventListener('scroll', function () {
    if (route() !== 'lesson') return;
    clearTimeout(scrollT);
    scrollT = setTimeout(function () { S.scroll[1] = Math.round(window.scrollY); save(); }, 400);
  }, { passive: true });

  /* ---------- Backup ---------- */
  function initBackup() {
    var msg = document.getElementById('backupMsg');
    document.getElementById('exportBtn').addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(S, null, 2)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'font-development-backup.json'; document.body.appendChild(a); a.click(); a.remove();
      msg.textContent = 'Backup downloaded.';
    });
    document.getElementById('importFile').addEventListener('change', function (e) {
      var f = e.target.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        try {
          var d = JSON.parse(r.result);
          if (!d || d.v !== 1 || !d.lessons) throw new Error('bad');
          S = merge(defaults(), d); save(); msg.textContent = 'Backup restored.';
          renderDashboard(); initLabValues();
        } catch (err) { msg.textContent = 'That file is not a valid backup. Nothing was changed.'; }
      };
      r.readAsText(f); e.target.value = '';
    });
  }
  function initLabValues() {
    ['size:fSize', 'upm:fUpm', 'x:fX', 'y:fY', 'base:fBase'].forEach(function (p) { var a = p.split(':'); document.getElementById(a[1]).value = S.lab[a[0]]; });
    applyLayers(); drawLetter();
    document.getElementById('notes').value = S.notes[1] || '';
    document.getElementById('exX').value = S.ex.x; document.getElementById('exY').value = S.ex.y;
    initQuiz(); updateOutlineMini();
  }

  /* ---------- Routing ---------- */
  function route() { return /^#lesson-1/.test(location.hash) ? 'lesson' : 'dashboard'; }
  var lessonReady = false;
  function show() {
    var r = route();
    document.getElementById('view-dashboard').hidden = r !== 'dashboard';
    document.getElementById('view-lesson').hidden = r !== 'lesson';
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.setAttribute('aria-current', a.dataset.nav === r ? 'page' : 'false'); });
    stopObserving();
    if (r === 'dashboard') {
      renderDashboard(); document.title = 'Font Development'; window.scrollTo(0, 0);
    } else {
      if (!lessonReady) {
        lessonReady = true;
        document.getElementById('lessonEyebrow').textContent = 'Module 01 · Typographic architecture · Lesson 01';
        buildOutline(); initLab(); initExercise(); initQuiz(); initNotes();
      }
      updateOutlineMini(); setCurrent(1);
      document.title = 'Lesson 01 · Font Development';
      window.scrollTo(0, S.scroll[1] || 0);
      startObserving();
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    saveEl = document.getElementById('saveState');
    initBackup();
    window.addEventListener('hashchange', show);
    if (!location.hash) history.replaceState(null, '', '#dashboard');
    show();
  });
})();
