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
      ex: { x: '', y: '' }, quiz: { answers: {}, results: null, attempts: 0 },
      map: {}, review: { answers: {}, results: null, attempts: 0 }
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
      return '<div class="stage"><b>' + counts[i] + '</b><span>' + icon(['book', 'hand', 'list', 'flag'][i]) + n + '</span><em>of 30 lessons · ' + desc[i] + '</em></div>';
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
    updateMarker(); buildPtTable();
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
      inp.addEventListener('input', function () { S.lab[k] = inp.value === '' ? '' : inp.value; S.lessons[1].labTouched = true; updateMarker(); refreshPtTable(); save(); updateOutlineMini(); });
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

  /* ---------- Reference page ---------- */
  var TERMS = {
    upm: { t: 'UPM', s: 's1', d: 'The number of grid units across the glyph square. Common values are 1,000 and 2,048.' },
    origin: { t: 'Origin', s: 's1', d: 'The point (0, 0), where the baseline meets the left edge of the glyph.' },
    baseline: { t: 'Baseline', s: 's1', d: 'The line letters sit on. It is y = 0; points above are positive, below are negative.' },
    xh: { t: 'x-height', s: 's1', d: 'The height of a lowercase letter like “o” or “x”.' },
    cap: { t: 'Cap height', s: 's1', d: 'The height of a capital letter like “H”.' },
    adv: { t: 'Advance', s: 's2', d: 'How far the cursor moves forward after the glyph. It is wider than the ink so letters do not touch.' },
    lsb: { t: 'Left side bearing', n: 'LSB', s: 's2', d: 'The empty space between the origin and the left edge of the ink.' },
    rsb: { t: 'Right side bearing', n: 'RSB', s: 's2', d: 'The empty space between the right edge of the ink and the end of the advance.' },
    ink: { t: 'Ink bounds', s: 's2', d: 'The smallest box that fits around the drawn shape.' },
    pt: { t: 'On-curve point', s: 's3', d: 'A point the outline passes through. On round letters these sit at the extremes.' },
    handle: { t: 'Handle', s: 's3', d: 'A control that sets how a curve bends as it leaves a point. About 55% of the radius for a circle-like curve.' },
    over: { t: 'Overshoot', s: 's3', d: 'How far a round shape goes past a flat line so it does not look too small.' }
  };
  var MAP_POS = {
    upm: [10, 12], xh: [38, 12], cap: [62, 12], over: [88, 12],
    origin: [10, 50], baseline: [38, 50], ink: [62, 50], pt: [88, 50],
    lsb: [12, 88], adv: [38, 88], rsb: [62, 88], handle: [88, 88]
  };
  var EDGES = [
    ['upm', 'origin', 'sets the grid of'], ['origin', 'baseline', 'starts on'], ['baseline', 'xh', 'measured up to'],
    ['baseline', 'cap', 'measured up to'], ['xh', 'over', 'round shapes pass'], ['pt', 'over', 'extremes cause'],
    ['pt', 'handle', 'controlled by'], ['upm', 'adv', 'counted in'], ['adv', 'lsb', 'includes'], ['adv', 'rsb', 'includes'],
    ['lsb', 'ink', 'space before'], ['ink', 'rsb', 'space after']
  ];
  var ref = { ready: false, sel: null, dragging: null, justDragged: false };
  function tl(k) { return TERMS[k].n || TERMS[k].t; }
  function mpos(id) { return S.map[id] || MAP_POS[id]; }
  function canDrag() { return window.matchMedia('(min-width:761px) and (hover:hover)').matches; }
  function drawEdges() {
    var st = ref.stage, w = st.clientWidth, h = st.clientHeight, svg = ref.edges;
    if (!w) return;
    clear(svg); svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    EDGES.forEach(function (e) {
      var a = mpos(e[0]), b = mpos(e[1]);
      var x1 = a[0] * w / 100, y1 = a[1] * h / 100, x2 = b[0] * w / 100, y2 = b[1] * h / 100;
      svg.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2 }));
      svg.appendChild(el('text', { x: (x1 + x2) / 2, y: (y1 + y2) / 2 - 5, 'text-anchor': 'middle', class: 'edge' }, e[2]));
    });
  }
  function selectTerm(id) {
    ref.sel = id;
    Object.keys(ref.nodes).forEach(function (k) { ref.nodes[k].setAttribute('aria-pressed', k === id ? 'true' : 'false'); });
    var T = TERMS[id];
    var links = EDGES.filter(function (e) { return e[0] === id || e[1] === id; }).map(function (e) {
      return e[0] === id ? e[2] + ' → ' + tl(e[1]) : tl(e[0]) + ' ' + e[2] + ' → this';
    });
    ref.detail.innerHTML = '<p class="lbl">Term</p><p><strong>' + T.t + '</strong>. ' + T.d + '</p><p class="muted small">Connections: ' + links.join(' · ') + '</p><p><a href="#lesson-1" data-jump="' + T.s + '">Open in the lesson ↗</a></p>';
  }
  function initMap() {
    ref.stage = document.getElementById('mapStage'); ref.edges = document.getElementById('mapEdges'); ref.detail = document.getElementById('mapDetail');
    ref.nodes = {};
    Object.keys(TERMS).forEach(function (id) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'node';
      var m = id === 'upm' || id === 'origin' || id === 'baseline' || id === 'xh' || id === 'cap' ? 0 : id === 'pt' || id === 'handle' || id === 'over' ? 2 : 1;
      b.setAttribute('style', hueStyle(HUES[m === 0 ? 0 : m === 1 ? 1 : 2]));
      b.innerHTML = icon(TERM_ICON[id]) + '<span>' + tl(id) + '</span>'; b.setAttribute('aria-pressed', 'false');
      ref.stage.appendChild(b); ref.nodes[id] = b;
      place(id);
      b.addEventListener('click', function () { if (ref.justDragged) { ref.justDragged = false; return; } selectTerm(id); });
      b.addEventListener('pointerdown', function (e) {
        if (!canDrag()) return;
        var p = mpos(id);
        ref.dragging = { id: id, sx: e.clientX, sy: e.clientY, ox: p[0], oy: p[1], moved: false };
        b.setPointerCapture(e.pointerId);
      });
      b.addEventListener('pointermove', function (e) {
        var d = ref.dragging; if (!d || d.id !== id) return;
        var dx = e.clientX - d.sx, dy = e.clientY - d.sy;
        if (!d.moved && Math.abs(dx) + Math.abs(dy) < 5) return;
        d.moved = true; b.classList.add('dragging');
        var w = ref.stage.clientWidth, h = ref.stage.clientHeight;
        S.map[id] = [Math.max(5, Math.min(95, d.ox + dx / w * 100)), Math.max(7, Math.min(93, d.oy + dy / h * 100))];
        place(id); drawEdges();
      });
      function end() { var d = ref.dragging; if (!d) return; b.classList.remove('dragging'); if (d.moved) { ref.justDragged = true; save(); setTimeout(function () { ref.justDragged = false; }, 50); } ref.dragging = null; }
      b.addEventListener('pointerup', end); b.addEventListener('pointercancel', end);
    });
    ref.detail.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-jump]'); if (a) ref.jump = a.dataset.jump;
    });
    window.addEventListener('resize', function () { if (route() === 'reference') { applyDragMode(); drawEdges(); } });
    selectTerm('baseline');
  }
  function place(id) { var p = mpos(id), n = ref.nodes[id]; n.style.left = p[0] + '%'; n.style.top = p[1] + '%'; }
  function applyDragMode() {
    var d = canDrag(); ref.stage.classList.toggle('drag', d);
    document.getElementById('mapHint').textContent = d ? 'Drag any term to rearrange the map. Click a term to read it. Your layout is saved.' : 'Tap a term to read it. Scroll sideways to see the whole map.';
  }

  /* diagrams */
  function svgBase() { var s = document.createElementNS(svgNS, 'svg'); s.setAttribute('viewBox', '0 0 520 360'); s.setAttribute('role', 'img'); return s; }
  function line(g, x1, y1, x2, y2, stroke, dash, w) { g.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke || '#111', 'stroke-width': w || 1, 'stroke-dasharray': dash || '' })); }
  function txt(g, x, y, s, anchor, cls) { g.appendChild(el('text', { x: x, y: y, class: cls || 'svgt', 'text-anchor': anchor || 'start' }, s)); }
  function glyph(s, key) { s.appendChild(el('path', { d: pathPx(LETTERS[key].d), fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.5, 'fill-rule': 'evenodd' })); }
  function bands(s) { s.appendChild(el('rect', { x: 20, y: py(510), width: 480, height: 10 * SC, fill: '#d4291d', opacity: .18 })); s.appendChild(el('rect', { x: 20, y: py(0), width: 480, height: 10 * SC, fill: '#d4291d', opacity: .18 })); }
  function bezierMarks(s) {
    var L = LETTERS.o;
    L.handles.forEach(function (h) {
      line(s, px(h[0][0]), py(h[0][1]), px(h[1][0]), py(h[1][1]));
      s.appendChild(el('circle', { cx: px(h[1][0]), cy: py(h[1][1]), r: 3.2, fill: '#fff', stroke: '#111', 'stroke-width': 1.2 }));
    });
    L.pts.forEach(function (p) { s.appendChild(el('rect', { x: px(p[0]) - 5, y: py(p[1]) - 5, width: 10, height: 10, fill: '#111' })); });
  }
  function marker(s, n, X, Y) { s.appendChild(el('circle', { cx: px(X), cy: py(Y), r: 10, fill: '#d4291d' })); s.appendChild(el('text', { x: px(X), y: py(Y), class: 'svgm' }, String(n))); }
  function guideLines(s, labeled) {
    [['Ascender', 750], ['Cap height', 700], ['x-height', 500], ['Baseline', 0], ['Descender', -200]].forEach(function (l) {
      var b = l[1] === 0; line(s, 20, py(l[1]), 500, py(l[1]), b ? '#d4291d' : '#bdbdbd', b ? '' : '3 3', b ? 1.5 : 1);
      if (labeled) txt(s, 24, py(l[1]) - 4, l[0]);
    });
  }
  function figAnatomy() {
    var s = svgBase(); s.setAttribute('aria-label', 'The letter n with baseline, x-height, cap height, ascender and descender lines');
    guideLines(s, true); glyph(s, 'n'); line(s, px(0), 40, px(0), 345); txt(s, px(0) + 3, 352, 'Origin'); return s;
  }
  function figAdvance() {
    var s = svgBase(); s.setAttribute('aria-label', 'The letter H with origin, ink bounds, advance and side bearings marked');
    line(s, 20, py(0), 500, py(0), '#d4291d', '', 1.5);
    s.appendChild(el('rect', { x: px(80), y: py(700), width: 580 * SC, height: 700 * SC, fill: 'none', stroke: '#111', 'stroke-dasharray': '4 3' }));
    glyph(s, 'H'); line(s, px(0), 40, px(0), 330); line(s, px(740), 40, px(740), 330, '#111', '2 3');
    txt(s, px(0), 34, 'Origin', 'middle'); txt(s, px(740), 34, 'Advance 740', 'middle');
    var y = py(-70);
    [[0, 80, 'LSB'], [80, 660, 'Ink width'], [660, 740, 'RSB']].forEach(function (b) {
      line(s, px(b[0]), y, px(b[1]), y); line(s, px(b[0]), y - 4, px(b[0]), y + 4); line(s, px(b[1]), y - 4, px(b[1]), y + 4);
      txt(s, (px(b[0]) + px(b[1])) / 2, y + 16, b[2], 'middle');
    });
    txt(s, px(370), py(350) + 4, 'Ink bounds', 'middle'); return s;
  }
  function figBezier() {
    var s = svgBase(); s.setAttribute('aria-label', 'The letter o with on-curve points, handles and overshoot bands');
    bands(s); line(s, 20, py(0), 500, py(0), '#d4291d', '', 1.5); line(s, 20, py(500), 500, py(500), '#bdbdbd', '3 3');
    glyph(s, 'o'); bezierMarks(s);
    line(s, px(300), py(510), 330, 70); txt(s, 334, 68, 'On-curve point');
    line(s, px(443.6), py(510), 400, 100); txt(s, 404, 104, 'Handle');
    line(s, 60, py(505), 60, 60); txt(s, 64, 58, 'Overshoot band'); return s;
  }
  function renderFigs() {
    var host = document.getElementById('figs');
    var defs = [
      [figAnatomy, 'Glyph anatomy', ['baseline', 'xh', 'cap', 'origin']],
      [figAdvance, 'Advance and bearings', ['adv', 'lsb', 'rsb', 'ink']],
      [figBezier, 'Points, handles and overshoot', ['pt', 'handle', 'over']]
    ];
    defs.forEach(function (d) {
      var f = document.createElement('figure'); f.className = 'fig';
      f.appendChild(d[0]());
      var c = document.createElement('figcaption');
      c.innerHTML = '<b>' + d[1] + '</b>' + d[2].map(function (k) { return '<p><strong>' + TERMS[k].t + '.</strong> ' + TERMS[k].d + '</p>'; }).join('');
      f.appendChild(c); host.appendChild(f);
    });
  }

  /* visual review */
  var LABEL_OPTS = ['origin', 'baseline', 'cap', 'xh', 'adv', 'lsb', 'rsb', 'ink', 'pt', 'handle', 'over'];
  var RV_LABELS = [
    { id: 'a1', n: 1, k: 'origin' }, { id: 'a2', n: 2, k: 'lsb' }, { id: 'a3', n: 3, k: 'rsb' }, { id: 'a4', n: 4, k: 'cap' },
    { id: 'b1', n: 1, k: 'pt' }, { id: 'b2', n: 2, k: 'handle' }, { id: 'b3', n: 3, k: 'over' }
  ];
  var RV_DEFS = [
    ['handle', 'A control that sets how a curve bends leaving a point.'],
    ['upm', 'The number of grid units across the glyph square.'],
    ['over', 'How far a round shape goes past a flat line so it does not look too small.'],
    ['adv', 'How far the cursor moves after the glyph.'],
    ['baseline', 'The line letters sit on, at y = 0.']
  ];
  var RV_MATCH = ['upm', 'baseline', 'adv', 'over', 'handle'];
  function letterOf(k) { return String.fromCharCode(65 + RV_DEFS.map(function (d) { return d[0]; }).indexOf(k)); }
  function selHtml(id, opts) {
    return '<select id="rv-' + id + '" aria-label="' + id + '"><option value="">Choose…</option>' + opts.map(function (o) { return '<option value="' + o[0] + '">' + o[1] + '</option>'; }).join('') + '</select>';
  }
  function renderReview() {
    var host = document.getElementById('reviewBody'), termOpts = LABEL_OPTS.map(function (k) { return [k, TERMS[k].t]; });
    var gA = document.createElement('div'); gA.className = 'rv-group';
    var gB = document.createElement('div'); gB.className = 'rv-group';
    function labelGroup(g, title, svg, items) {
      g.innerHTML = '<p class="lbl">' + title + '</p><div class="rv-fig"><div class="svgwrap"></div><ol class="rv-list">' + items.map(function (it) {
        return '<li class="rv-item" id="ri-' + it.id + '"><span class="n">' + it.n + '</span>' + selHtml(it.id, termOpts) + '<p class="fb" id="fb-' + it.id + '"></p></li>';
      }).join('') + '</ol></div>';
      g.querySelector('.svgwrap').appendChild(svg);
    }
    var sA = svgBase(); sA.setAttribute('aria-label', 'Letter H with four numbered markers');
    line(sA, 20, py(0), 500, py(0), '#d4291d', '', 1.5); line(sA, 20, py(700), 500, py(700), '#bdbdbd', '3 3');
    glyph(sA, 'H'); line(sA, px(0), 40, px(0), 330); line(sA, px(740), 40, px(740), 330, '#111', '2 3');
    marker(sA, 1, 0, 0); marker(sA, 2, 40, 350); marker(sA, 3, 700, 350); marker(sA, 4, 370, 700);
    var sB = svgBase(); sB.setAttribute('aria-label', 'Letter o with three numbered markers');
    bands(sB); line(sB, 20, py(0), 500, py(0), '#d4291d', '', 1.5); glyph(sB, 'o'); bezierMarks(sB);
    marker(sB, 1, 300, 510); marker(sB, 2, 443.6, 510); marker(sB, 3, 30, 505);
    labelGroup(gA, 'A · Label the diagram: letter H', sA, RV_LABELS.slice(0, 4));
    labelGroup(gB, 'B · Label the diagram: letter o', sB, RV_LABELS.slice(4));
    var gM = document.createElement('div'); gM.className = 'rv-group';
    var letters = RV_DEFS.map(function (d, i) { var c = String.fromCharCode(65 + i); return [c, c]; });
    gM.innerHTML = '<p class="lbl">C · Match each term to its meaning</p><ul class="rv-defs">' + RV_DEFS.map(function (d, i) { return '<li><b>' + String.fromCharCode(65 + i) + '</b>' + d[1] + '</li>'; }).join('') + '</ul><ol class="rv-list">' +
      RV_MATCH.map(function (k) { return '<li class="rv-item rv-match" id="ri-m_' + k + '"><span class="term">' + TERMS[k].t + '</span>' + selHtml('m_' + k, letters) + '<p class="fb" id="fb-m_' + k + '"></p></li>'; }).join('') + '</ol>';
    host.appendChild(gA); host.appendChild(gB); host.appendChild(gM);
  }
  function reviewItems() {
    return RV_LABELS.map(function (l) { return { id: l.id, ans: l.k, show: TERMS[l.k].t }; })
      .concat(RV_MATCH.map(function (k) { return { id: 'm_' + k, ans: letterOf(k), show: letterOf(k) }; }));
  }
  function initReview() {
    renderReview();
    var items = reviewItems(), msg = document.getElementById('reviewMsg');
    items.forEach(function (it) {
      var sel = document.getElementById('rv-' + it.id);
      if (S.review.answers[it.id]) sel.value = S.review.answers[it.id];
      sel.addEventListener('change', function () { S.review.answers[it.id] = sel.value; save(); });
    });
    function paint() {
      var r = S.review.results; if (!r) return;
      items.forEach(function (it) {
        var li = document.getElementById('ri-' + it.id), fb = document.getElementById('fb-' + it.id);
        li.className = 'rv-item ' + (r[it.id] ? 'ok' : 'bad');
        fb.textContent = r[it.id] ? 'Correct.' : 'Not quite. Answer: ' + it.show + '.';
      });
      var n = items.filter(function (it) { return r[it.id]; }).length;
      msg.textContent = 'Score: ' + n + ' of ' + items.length + ' · attempt ' + S.review.attempts;
    }
    document.getElementById('review').addEventListener('submit', function (e) {
      e.preventDefault();
      if (items.some(function (it) { return !S.review.answers[it.id]; })) { msg.textContent = 'Answer every item, then submit.'; return; }
      var r = {}; items.forEach(function (it) { r[it.id] = S.review.answers[it.id] === it.ans; });
      S.review.results = r; S.review.attempts++; paint(); save();
    });
    document.getElementById('reviewReset').addEventListener('click', function () {
      S.review.answers = {}; S.review.results = null; msg.textContent = '';
      items.forEach(function (it) { document.getElementById('rv-' + it.id).value = ''; var li = document.getElementById('ri-' + it.id); li.className = 'rv-item'; document.getElementById('fb-' + it.id).textContent = ''; });
      save();
    });
    paint();
  }
  function initReference() {
    ref.ready = true; initMap(); renderFigs(); initReview();
  }

  /* ---------- Icons ---------- */
  var ICON = {
    grid: 'M4 4h16v16H4zM4 9.3h16M4 14.7h16M9.3 4v16M14.7 4v16',
    bounds: 'M6 6h12v12H6zM3 6h3M18 6h3M3 18h3M18 18h3M6 3v3M18 3v3M6 18v3M18 18v3',
    pen: 'M4 20l4-1 11-11-3-3L5 16zM14 7l3 3',
    crosshair: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 3v3M12 18v3M3 12h3M18 12h3',
    play: 'M8 5v14l11-7z',
    check: 'M5 12l5 5 9-10',
    note: 'M6 3h9l3 3v15H6zM9 11h6M9 15h6',
    book: 'M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z',
    hand: 'M9 11V5a1.5 1.5 0 0 1 3 0v5M12 9a1.5 1.5 0 0 1 3 0v2M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-3l-2-3.5a1.5 1.5 0 0 1 2.5-1.5L9 14',
    list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    flag: 'M5 21V4M5 4h12l-2 4 2 4H5',
    base: 'M3 19h18M7 19V9M12 19V6M17 19v-8',
    xheight: 'M3 19h18M8 19v-7M8 12a4 4 0 0 1 8 0v7',
    cap: 'M3 19h18M7 19V5M17 19V5M7 12h10',
    stamp: 'M4 19h16M8 19v-5h8v5M10 14V8a2 2 0 1 1 4 0v6',
    lsb: 'M4 5v14M4 12h8M8 8l-4 4 4 4',
    rsb: 'M20 5v14M20 12h-8M16 8l4 4-4 4',
    dot: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
    lever: 'M4 20L14 10M14 8a3 3 0 1 0 0 .01',
    arc: 'M4 16a8 8 0 0 1 16 0M2 20h20'
  };
  var TERM_ICON = { upm: 'grid', origin: 'crosshair', baseline: 'base', xh: 'xheight', cap: 'cap', adv: 'stamp', lsb: 'lsb', rsb: 'rsb', ink: 'bounds', pt: 'dot', handle: 'lever', over: 'arc' };
  function icon(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="' + (ICON[n] || ICON.dot) + '"/></svg>'; }
  var SEC_ICONS = ['grid', 'bounds', 'pen', 'crosshair', 'play', 'check', 'note'];
  function decorateIcons() {
    document.querySelectorAll('[data-sec] > h2 .num').forEach(function (n, i) {
      if (n.nextElementSibling && n.nextElementSibling.classList.contains('ic')) return;
      n.insertAdjacentHTML('afterend', icon(SEC_ICONS[i]));
    });
    var refIcons = ['grid', 'pen', 'check'];
    document.querySelectorAll('#view-reference .sec-h .num').forEach(function (n, i) {
      if (n.nextElementSibling && n.nextElementSibling.classList.contains('ic')) return;
      n.insertAdjacentHTML('afterend', icon(refIcons[i]));
    });
  }

  /* ---------- Animated explainers ---------- */
  var reduceMotion = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  function ease(x) { return x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x); }
  function seg(t, a, b) { return ease((t - a) / (b - a)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function gpath(key, tx, ty, sc, extra) {
    var p = el('path', { d: LETTERS[key].d, transform: 'translate(' + tx + ' ' + ty + ') scale(' + sc + ' ' + (-sc) + ')', 'fill-rule': 'evenodd', 'vector-effect': 'non-scaling-stroke' });
    for (var k in extra) p.setAttribute(k, extra[k]);
    return p;
  }
  function T(svg, x, y, s, o) {
    var t = el('text', { x: x, y: y, class: (o && o.cls) || 'svgt', 'text-anchor': (o && o.a) || 'start' }, s);
    if (o && o.fill) t.setAttribute('fill', o.fill);
    if (o && o.size) t.setAttribute('style', 'font-size:' + o.size + 'px');
    svg.appendChild(t); return t;
  }
  var ANIMS = {
    upm: { dur: 9000, start: 0.2, render: function (svg, t) {
      clear(svg);
      var ox = 40, oy = 30, sz = 240, sc = sz / 1000 * 0.9;
      svg.appendChild(el('rect', { x: ox, y: oy, width: sz, height: sz, fill: '#fff', stroke: '#111', 'stroke-width': 1.5 }));
      var k = seg(t, 0.42, 0.58), a = 1 - k, n1 = 20, n2 = 32;
      function grid(n, op) { var g = el('g', { opacity: op }); for (var i = 1; i < n; i++) { var p = i / n * sz; g.appendChild(el('line', { x1: ox + p, y1: oy, x2: ox + p, y2: oy + sz, stroke: '#cfcfcf', 'stroke-width': .8 })); g.appendChild(el('line', { x1: ox, y1: oy + p, x2: ox + sz, y2: oy + p, stroke: '#cfcfcf', 'stroke-width': .8 })); } svg.appendChild(g); }
      grid(n1, a); grid(n2, k);
      svg.appendChild(gpath('H', ox + 20, oy + sz - 20, sc * 0.85, { fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.2 }));
      var dx = ox + sz * 0.25, dy = oy + sz * 0.5;
      svg.appendChild(el('circle', { cx: dx, cy: dy, r: 7, fill: '#d4291d' }));
      svg.appendChild(el('line', { x1: ox, y1: dy, x2: dx, y2: dy, stroke: '#d4291d', 'stroke-dasharray': '3 3' }));
      svg.appendChild(el('line', { x1: dx, y1: dy, x2: dx, y2: oy + sz, stroke: '#d4291d', 'stroke-dasharray': '3 3' }));
      var x1 = 300;
      T(svg, x1, 50, 'UPM', { cls: 'svgt', size: 12 });
      var big = T(svg, x1, 100, k < 0.5 ? '1,000' : '2,048', { cls: 'svgbig' });
      T(svg, x1, 140, 'Red point, from the origin:', { size: 12 });
      T(svg, x1, 170, k < 0.5 ? 'x = 250,  y = 500' : 'x = 512,  y = 1,024', { cls: 'svgmono' });
      T(svg, x1, 205, 'Same place on the letter.', { size: 13, cls: 'svgt', fill: '#111' });
      T(svg, x1, 225, 'A finer grid needs', { size: 13, cls: 'svgt', fill: '#111' });
      T(svg, x1, 243, 'bigger numbers.', { size: 13, cls: 'svgt', fill: '#111' });
      return k < 0.5 ? 'UPM 1,000: point (250, 500)' : 'UPM 2,048: point (512, 1,024)';
    } },
    advance: { dur: 9000, start: 0.35, render: function (svg, t) {
      clear(svg);
      var keys = ['H', 'o', 'n'], adv = [740, 600, 580], sc = 0.16, x0 = 50, by = 215, cum = [0, 740, 1340, 1920];
      var f = Math.min(3, t * 3.4), i = Math.min(2, Math.floor(f)), cx;
      cx = lerp(cum[i], cum[i + 1], ease(f - i)); if (t * 3.4 >= 3) cx = 1920;
      svg.appendChild(el('line', { x1: 30, y1: by, x2: 500, y2: by, stroke: '#d4291d', 'stroke-width': 1.5 }));
      keys.forEach(function (k, n) {
        var gx = x0 + cum[n] * sc;
        var done = cx >= cum[n + 1] - 0.5, active = cx > cum[n] && !done;
        svg.appendChild(el('rect', { x: gx, y: by - 125, width: adv[n] * sc, height: 160, fill: active ? '#fbe6e4' : '#f5f5f4', stroke: '#d4d4d4' }));
        svg.appendChild(gpath(k, gx, by, sc, { fill: cx >= cum[n] ? '#111' : '#d4d4d4' }));
        T(svg, gx + adv[n] * sc / 2, by + 30, 'advance ' + adv[n], { a: 'middle', size: 11 });
      });
      var lx = x0 + cx * sc;
      svg.appendChild(el('line', { x1: lx, y1: by - 135, x2: lx, y2: by + 40, stroke: '#d4291d', 'stroke-width': 2 }));
      svg.appendChild(el('path', { d: 'M' + (lx - 6) + ' ' + (by - 135) + 'L' + (lx + 6) + ' ' + (by - 135) + 'L' + lx + ' ' + (by - 124) + 'Z', fill: '#d4291d' }));
      T(svg, x0, 28, 'Cursor position: ' + Math.round(cx) + ' units from the first origin', { size: 13, fill: '#111' });
      T(svg, x0, 48, 'Each glyph moves the cursor by its own advance.', { size: 12 });
      var by2 = by + 52;
      svg.appendChild(el('line', { x1: x0, y1: by2, x2: x0 + 80 * sc, y2: by2, stroke: '#111' })); T(svg, x0 + 40 * sc, by2 + 14, 'LSB', { a: 'middle', size: 10 });
      svg.appendChild(el('line', { x1: x0 + 660 * sc, y1: by2, x2: x0 + 740 * sc, y2: by2, stroke: '#111' })); T(svg, x0 + 700 * sc, by2 + 14, 'RSB', { a: 'middle', size: 10 });
      return 'Cursor at ' + Math.round(cx) + ' units';
    } },
    handles: { dur: 10000, start: 0.5, render: function (svg, t) {
      clear(svg);
      var cx = 150, cy = 150, r = 100, f = 0.15 + 0.85 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2)) * 0.9 + 0.0;
      f = 0.18 + 0.72 * (0.5 - 0.5 * Math.cos(t * Math.PI * 2));
      svg.appendChild(el('circle', { cx: cx, cy: cy, r: r, fill: 'none', stroke: '#bdbdbd', 'stroke-dasharray': '4 4' }));
      var kk = 0.5523 * r, d = 'M' + (cx - r) + ' ' + cy + ' C' + (cx - r) + ' ' + (cy - f * r) + ' ' + (cx - f * r) + ' ' + (cy - r) + ' ' + cx + ' ' + (cy - r) +
        ' C' + (cx + kk) + ' ' + (cy - r) + ' ' + (cx + r) + ' ' + (cy - kk) + ' ' + (cx + r) + ' ' + cy +
        ' C' + (cx + r) + ' ' + (cy + kk) + ' ' + (cx + kk) + ' ' + (cy + r) + ' ' + cx + ' ' + (cy + r) +
        ' C' + (cx - kk) + ' ' + (cy + r) + ' ' + (cx - r) + ' ' + (cy + kk) + ' ' + (cx - r) + ' ' + cy + ' Z';
      svg.appendChild(el('path', { d: d, fill: '#e8e8e6', stroke: '#111', 'stroke-width': 2 }));
      var p1 = [cx - r, cy - f * r], p2 = [cx - f * r, cy - r];
      line(svg, cx - r, cy, p1[0], p1[1]); line(svg, cx, cy - r, p2[0], p2[1]);
      [p1, p2].forEach(function (p) { svg.appendChild(el('circle', { cx: p[0], cy: p[1], r: 5, fill: '#fff', stroke: '#d4291d', 'stroke-width': 2 })); });
      [[cx - r, cy], [cx, cy - r]].forEach(function (p) { svg.appendChild(el('rect', { x: p[0] - 5, y: p[1] - 5, width: 10, height: 10, fill: '#111' })); });
      var pct = Math.round(f * 100), lab = f < 0.45 ? 'Too short: the corner pinches in' : f > 0.66 ? 'Too long: the curve bulges out' : 'About right: a round curve';
      T(svg, 285, 80, 'Handle length', { size: 12 });
      T(svg, 285, 120, pct + '% of the radius', { cls: 'svgbig', size: 24 });
      T(svg, 285, 160, lab.split(': ')[0] + ':', { size: 14, fill: '#111' });
      T(svg, 285, 180, lab.split(': ')[1], { size: 14, fill: '#111' });
      T(svg, 285, 220, 'Dashed circle = the target.', { size: 12 });
      T(svg, 285, 238, 'Red dots = handles you pull.', { size: 12 });
      return pct + '% · ' + lab;
    } },
    overshoot: { dur: 8000, start: 0.6, render: function (svg, t) {
      clear(svg);
      var by = 220, r = 70, d = 13 * ease(0.5 - 0.5 * Math.cos(t * Math.PI * 2)), sx = 90, ox2 = 300;
      svg.appendChild(el('line', { x1: 30, y1: by, x2: 500, y2: by, stroke: '#d4291d', 'stroke-width': 1.5 }));
      svg.appendChild(el('line', { x1: 30, y1: by - 2 * r, x2: 500, y2: by - 2 * r, stroke: '#bdbdbd', 'stroke-dasharray': '4 4' }));
      svg.appendChild(el('rect', { x: sx, y: by - 2 * r, width: 2 * r, height: 2 * r, fill: '#e8e8e6', stroke: '#111', 'stroke-width': 2 }));
      svg.appendChild(el('ellipse', { cx: ox2 + r, cy: by - r, rx: r, ry: r + d, fill: '#e8e8e6', stroke: '#111', 'stroke-width': 2 }));
      T(svg, sx + r, by + 22, 'Flat shape', { a: 'middle', size: 13, fill: '#111' });
      T(svg, ox2 + r, by + 22, 'Round shape', { a: 'middle', size: 13, fill: '#111' });
      T(svg, 30, 40, d < 2 ? 'Touching the line only at one point, the circle looks too small.' : 'Passing the line a little, it looks the same size as the square.', { size: 13, fill: '#111' });
      T(svg, 30, 62, 'Overshoot: ' + d.toFixed(0) + ' units past each line (real fonts: about 10 of 1,000).', { size: 12 });
      return 'Overshoot ' + d.toFixed(0);
    } },
    pixel: { dur: 11000, start: 0.95, render: function (svg, t) {
      clear(svg);
      var lx = 30, ly = 40, ls = 190, rx = 290, ry = 40, k = 3.2, rw = 40 * k, rh = 64 * k;
      svg.appendChild(el('rect', { x: lx, y: ly, width: ls, height: ls, fill: '#fff', stroke: '#111', 'stroke-width': 1.5 }));
      T(svg, lx, ly - 10, 'Font grid · 1,000 UPM', { size: 12 });
      svg.appendChild(el('rect', { x: rx, y: ry, width: rw, height: rh, fill: '#fff', stroke: '#111', 'stroke-width': 1.5 }));
      for (var i = 1; i < 40; i += 4) svg.appendChild(el('line', { x1: rx + i * k, y1: ry, x2: rx + i * k, y2: ry + rh, stroke: '#e3e3e3' }));
      for (var j = 1; j < 64; j += 4) svg.appendChild(el('line', { x1: rx, y1: ry + j * k, x2: rx + rw, y2: ry + j * k, stroke: '#e3e3e3' }));
      T(svg, rx, ry - 10, 'Screen · 32 px text (zoomed)', { size: 12 });
      var base = ry + 50 * k; svg.appendChild(el('line', { x1: rx - 8, y1: base, x2: rx + rw + 8, y2: base, stroke: '#d4291d', 'stroke-width': 1.5 }));
      T(svg, rx + rw + 12, base + 4, 'baseline 50 px', { size: 11 });
      svg.appendChild(gpath('H', lx, ly + ls, ls / 1000, { fill: '#f0f0ee', stroke: '#bdbdbd', 'stroke-width': 1 }));
      var p1 = [lx + 75 / 1000 * ls, ly + ls - 700 / 1000 * ls], p2 = [rx + 2.4 * k, ry + 27.6 * k];
      svg.appendChild(el('circle', { cx: p1[0], cy: p1[1], r: 6, fill: '#fff', stroke: '#d4291d', 'stroke-width': 1.5 }));
      var m = seg(t, 0.45, 0.75), px_ = lerp(p1[0], p2[0], m), py_ = lerp(p1[1], p2[1], m);
      svg.appendChild(el('circle', { cx: px_, cy: py_, r: 6, fill: '#d4291d' }));
      T(svg, 30, 262, t < 0.2 ? 'Start: the point is (75, 700) on the font grid.' : t < 0.5 ? 'x = 75 × 32 ÷ 1000 = 2.40 px' : t < 0.8 ? 'Moving onto the screen…' : 'y = 50 − 700 × 32 ÷ 1000 = 27.60 px', { size: 14, fill: '#111' });
      if (t >= 0.8) T(svg, 30, 284, 'Result: (2.40, 27.60) px. y counts down from the top, so we subtract.', { size: 12 });
      return t < 0.5 ? 'Step 1: x' : t < 0.8 ? 'Step 2: move' : 'Step 3: y';
    } }
  };
  var live = [];
  function setupAnim(fig) {
    var key = fig.dataset.anim, A = ANIMS[key], svg = fig.querySelector('svg'), btn = fig.querySelector('.play'), sl = fig.querySelector('.scrub'), cap = fig.querySelector('.anim-cap');
    var st = { t: A.start, playing: false, last: 0 };
    function draw() { var c = A.render(svg, st.t); cap.textContent = c || ''; sl.value = Math.round(st.t * 1000); }
    function frame(ts) {
      if (!st.playing) return;
      if (!fig.offsetParent) { st.playing = false; btn.textContent = 'Play'; btn.setAttribute('aria-pressed', 'false'); return; }
      if (st.last) st.t = (st.t + (ts - st.last) / A.dur) % 1;
      st.last = ts; draw(); requestAnimationFrame(frame);
    }
    function setPlay(on) {
      st.playing = on; st.last = 0; btn.textContent = on ? 'Pause' : 'Play'; btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) requestAnimationFrame(frame);
    }
    btn.addEventListener('click', function () { setPlay(!st.playing); });
    sl.addEventListener('input', function () { setPlay(false); st.t = sl.value / 1000; draw(); });
    if (reduceMotion) { btn.disabled = true; btn.textContent = 'Motion off'; btn.title = 'Motion is turned off in your system settings. Use the slider.'; }
    draw(); live.push({ pause: function () { setPlay(false); } });
  }
  function initAnims() { document.querySelectorAll('.anim').forEach(setupAnim); }
  function pauseAnims() { live.forEach(function (a) { a.pause(); }); }

  /* ---------- Video facade ---------- */
  function initVideo() {
    var box = document.getElementById('videoBox'); if (!box) return;
    var b = box.querySelector('.video-btn');
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube.com/embed/' + box.dataset.yt + '?autoplay=1&rel=0';
      f.title = 'Character to glyph, Unicode Technology Workshop';
      f.allow = 'autoplay; accelerometer; encrypted-media; picture-in-picture; fullscreen';
      f.referrerPolicy = 'strict-origin-when-cross-origin'; f.setAttribute('allowfullscreen', '');
      box.innerHTML = ''; box.appendChild(f);
    });
  }

  /* ---------- Point table ---------- */
  var ptSel = -1;
  function typeOf(letter, i) {
    if (letter === 'H') return 'Corner';
    if (letter === 'o') return i < 4 ? 'Curve extreme (outer)' : 'Curve extreme (inner)';
    return [3, 4, 8, 9].indexOf(i) >= 0 ? 'Curve point' : 'Corner';
  }
  function buildPtTable() {
    var L = LETTERS[S.lab.letter], body = document.querySelector('#ptTable tbody'); if (!body) return;
    body.innerHTML = '';
    L.pts.forEach(function (p, i) {
      var tr = document.createElement('tr'); tr.dataset.i = i;
      tr.innerHTML = '<th scope="row"><button type="button" class="rowbtn" aria-label="Plot point ' + (i + 1) + '">' + (i + 1) + '</button></th><td>' + p[0] + '</td><td>' + p[1] + '</td><td class="px"></td><td class="py"></td><td>' + typeOf(S.lab.letter, i) + '</td>';
      tr.querySelector('button').addEventListener('click', function () { plotPoint(i); });
      body.appendChild(tr);
    });
    document.getElementById('ptTitle').textContent = 'Point table · ' + S.lab.letter;
    ptSel = -1; refreshPtTable();
  }
  function refreshPtTable() {
    var L = LETTERS[S.lab.letter], size = num(S.lab.size), upm = num(S.lab.upm), base = num(S.lab.base), ok = isFinite(size) && isFinite(upm) && isFinite(base) && upm !== 0;
    document.querySelectorAll('#ptTable tbody tr').forEach(function (tr, i) {
      var p = L.pts[i];
      tr.querySelector('.px').textContent = ok ? (p[0] * size / upm).toFixed(2) : '–';
      tr.querySelector('.py').textContent = ok ? (base - p[1] * size / upm).toFixed(2) : '–';
      tr.classList.toggle('sel', i === ptSel);
    });
    var rects = document.querySelectorAll('#gPoints rect');
    rects.forEach(function (r, i) { r.setAttribute('fill', i === ptSel ? '#d4291d' : '#111'); });
  }
  function plotPoint(i) {
    var p = LETTERS[S.lab.letter].pts[i]; ptSel = i;
    S.lab.x = p[0]; S.lab.y = p[1]; S.lessons[1].labTouched = true;
    document.getElementById('fX').value = p[0]; document.getElementById('fY').value = p[1];
    updateMarker(); refreshPtTable(); save(); updateOutlineMini();
  }

  /* ---------- Routing ---------- */
  function route() { return /^#lesson-1/.test(location.hash) ? 'lesson' : /^#reference/.test(location.hash) ? 'reference' : 'dashboard'; }
  var lessonReady = false;
  function show() {
    var r = route();
    document.getElementById('view-dashboard').hidden = r !== 'dashboard';
    document.getElementById('view-lesson').hidden = r !== 'lesson';
    document.getElementById('view-reference').hidden = r !== 'reference';
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.setAttribute('aria-current', a.dataset.nav === r ? 'page' : 'false'); });
    stopObserving(); pauseAnims();
    if (r === 'dashboard') {
      renderDashboard(); document.title = 'Font Development'; window.scrollTo(0, 0);
    } else if (r === 'reference') {
      if (!lessonReady && !ref.ready) { /* lesson init not needed */ }
      if (!ref.ready) { initReference(); decorateIcons(); }
      applyDragMode(); drawEdges(); document.title = 'Reference · Font Development'; window.scrollTo(0, 0);
    } else {
      if (!lessonReady) {
        lessonReady = true;
        document.getElementById('lessonEyebrow').textContent = 'Module 01 · Typographic architecture · Lesson 01';
        buildOutline(); initLab(); initExercise(); initQuiz(); initNotes(); initAnims(); initVideo(); decorateIcons();
      }
      updateOutlineMini(); setCurrent(1);
      document.title = 'Lesson 01 · Font Development';
      window.scrollTo(0, S.scroll[1] || 0);
      startObserving();
      if (ref.jump) { var j = ref.jump; ref.jump = null; setTimeout(function () { var t = document.getElementById(j); if (t) t.scrollIntoView(); }, 30); }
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
