(function () {
  'use strict';

  /* ---------- Course data (titles from the original course) ---------- */
  var MODULES = [
    'Typographic architecture', 'Font file architecture', 'Unicode and writing systems',
    'Python and FontTools', 'OpenType intelligence', 'Variable typography', 'Font production',
    'Text rendering', 'Web typography infrastructure', 'Creative engineering',
    'Publishing systems and character sets'
  ];
  var LESSONS = [
    'Glyph anatomy and coordinate systems', 'Ink bounds, advance and side bearings', 'Curves and overshoot',
    'TTF, OTF and WOFF2', 'OpenType table architecture', 'Type 1 fonts and how they become OpenType',
    'Inspecting fonts with TTX',
    'Characters, codepoints and glyph IDs', 'Character mapping and script coverage', 'Multiscript typography',
    'Engineering environment', 'Reading and modifying metadata', 'Automated font inspection',
    'GSUB and glyph substitution', 'GPOS and contextual positioning', 'Ligatures and feature development',
    'Axes, masters and interpolation', 'Variation tables and named instances', 'Responsive and kinetic typography',
    'UFO and designspace sources', 'Compiling fonts with Fontmake', 'Quality assurance and validation',
    'HarfBuzz and text shaping', 'Clusters, advances and positioning', 'Rasterization and hinting',
    'Subsetting and unicode-range', 'Performance and font delivery',
    'Generative typography systems', 'Building a font inspection tool', 'Final project: Computational type laboratory',
    'Latin Extended-A and B', 'Latin Extended-C, D and E', 'XPP: history and how it composes',
    'XPP at GPO: what the job involves', 'Capstone: a full font migration'
  ];
  var NLESSONS = LESSONS.length;
  var HUES = [250, 285, 320, 350, 65, 95, 135, 170, 205, 228, 20];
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
    'M12 3v6M12 15v6M3 12h6M15 12h6',
    'M6 9V3h12v6M6 18H4v-7h16v7h-2M8 14h8v7H8z'
  ];
  var AVAILABLE = { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true, 7: true, 8: true, 9: true, 10: true, 11: true, 12: true, 13: true, 14: true, 15: true, 16: true, 17: true, 18: true, 19: true, 20: true, 21: true, 22: true, 23: true, 24: true, 25: true, 26: true, 27: true, 28: true, 29: true, 30: true, 31: true, 32: true, 33: true, 34: true, 35: true };
  /* topics that used to sit at 02 and 03, kept here until you choose where they go */
  /* Which lessons belong to each module (index matches MODULES). Single source of truth for the
     dashboard grid and every lesson's breadcrumb; modules may hold any number of lessons. */
  var MODULE_LESSONS = [
    [1, 2, 3], [4, 5, 6, 7], [8, 9, 10], [11, 12, 13], [14, 15, 16],
    [17, 18, 19], [20, 21, 22], [23, 24, 25], [26, 27], [28, 29, 30], [31, 32, 33, 34, 35]
  ];
  var WAITING = ['The letter template and pixels', 'Spacing, metrics and optical correction'];
  var SECTIONS = ['Glyph position and metrics', 'Ink bounds and advance', 'The letter template', 'Plot a point', 'Character to glyph', 'Quiz', 'Your notes'];
  /* Lesson keys: '0' = Getting started, '1' = rebuilt Lesson 01, 'o' = original draft of Lesson 01 (kept intact) */
  var LSN = {
    '0': { label: 'Get started', short: 'Start', title: 'What you need to get started', crumb: 'Start here', sections: ['What you need', 'Draw the sheet', 'Baseline and origin', 'Height lines', 'Check it', 'Recap'], readMin: 4, paper: ['p2', 'p3', 'p4'], exReq: false, rowIcon: 'grid', icons: ['book', 'grid', 'crosshair', 'pen', 'check', 'note'] },
    '2': { label: 'Lesson 02', short: 'L02', title: 'Ink bounds, advance and side bearings', crumb: 'Module 01', sections: ['Ink bounds', 'Advance', 'Side bearings', 'Check it', 'Recap'], readMin: 3, paper: ['p1', 'p2', 'p3'], exReq: true, rowIcon: 'bounds', icons: ['bounds', 'crosshair', 'pen', 'check', 'note'] },
    '1': { label: 'Lesson 01', short: 'L01', title: 'Glyph anatomy and coordinate systems', crumb: 'Module 01', sections: ['Glyph', 'Em square and UPM', 'Origin and coordinates', 'The five lines', 'Check it', 'Recap'], readMin: 4, paper: ['p2', 'p3', 'p4'], exReq: true, rowIcon: 'crosshair', icons: ['bounds', 'grid', 'crosshair', 'base', 'check', 'note'] },
    '3': { label: 'Lesson 03', short: 'L03', title: LESSONS[2], crumb: 'Module 01', sections: ['Points and handles', 'Quadratic curve', 'Cubic curve', 'Joins, counters and overshoot', 'Check it and recap'], readMin: 4, paper: ['p1', 'p2', 'p3', 'p4'], exReq: false, rowIcon: 'arc', icons: ['dot', 'arc', 'lever', 'pen', 'check'] },
    '4': { label: 'Lesson 04', short: 'L04', title: LESSONS[3], crumb: 'Module 02', sections: ['Inside a font file', 'Two kinds of outline', 'TTF or OTF', 'WOFF2', 'Check it and recap'], readMin: 4, paper: ['p1', 'p2', 'p3', 'p4'], exReq: false, rowIcon: 'note', icons: ['note', 'arc', 'book', 'bounds', 'check'] },
    '5': { label: 'Lesson 05', short: 'L05', title: LESSONS[4], crumb: 'Module 02', sections: ['The required tables', 'From character to shape', 'Measurements', 'Names and style', 'Check it and recap'], readMin: 4, paper: ['p1', 'p2', 'p3', 'p4'], exReq: false, rowIcon: 'list', icons: ['list', 'crosshair', 'rsb', 'book', 'check'] },
    '6': { label: 'Lesson 06', short: 'L06', title: LESSONS[5], crumb: 'Module 02', sections: ['Same letters, new cabinet', 'Inside a Type 1 font', 'What the compiler needs', 'What to check afterwards', 'Check it and recap'], readMin: 4, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'book', icons: ['book', 'note', 'pen', 'list', 'check'] },
    '7': { label: 'Lesson 07', short: 'L07', title: LESSONS[6], crumb: 'Module 02', sections: ['Font to text and back', 'Dumping a font', 'Reading the XML', 'Asking the XML questions', 'Check it and recap'], readMin: 5, paper: [], exReq: false, rowIcon: 'book', icons: ['book', 'list', 'pen', 'crosshair', 'check'] },
    '8': { label: 'Lesson 08', short: 'L08', title: LESSONS[7], crumb: 'Module 03', sections: ['Characters vs glyphs', 'Codepoints', 'Glyph IDs', 'Glyphs without a codepoint', 'Check it and recap'], readMin: 4, paper: [], exReq: false, rowIcon: 'dot', icons: ['dot', 'crosshair', 'list', 'hand', 'check'] },
    '9': { label: 'Lesson 09', short: 'L09', title: LESSONS[8], crumb: 'Module 03', sections: ['The cmap table', 'Subtables and formats', 'Script coverage', 'When a character is missing', 'Check it and recap'], readMin: 5, paper: [], exReq: false, rowIcon: 'list', icons: ['list', 'grid', 'pen', 'hand', 'check'] },
    '10': { label: 'Lesson 10', short: 'L10', title: LESSONS[9], crumb: 'Module 00', sections: ['Many ways to write', 'Joining scripts: Arabic', 'Reordering and conjuncts: Devanagari', 'Setting many scripts together', 'Check it and recap'], readMin: 5, paper: [], exReq: false, rowIcon: 'book', icons: ['book', 'pen', 'lever', 'grid', 'check'] },
    '11': { label: 'Lesson 11', short: 'L11', title: LESSONS[10], crumb: 'Module 00', sections: ['A folder with its own Python', 'Installing FontTools', 'Your first script', 'Keeping it repeatable', 'Check it and recap'], readMin: 4, paper: [], exReq: false, rowIcon: 'grid', icons: ['grid', 'pen', 'book', 'check', 'check'] },
    '12': { label: 'Lesson 12', short: 'L12', title: LESSONS[11], crumb: 'Module 00', sections: ['The name table', 'OS/2 and post', 'Changing metadata with a script', 'Checking every record agrees', 'Check it and recap'], readMin: 5, paper: [], exReq: false, rowIcon: 'pen', icons: ['pen', 'list', 'pen', 'check', 'check'] },
    '13': { label: 'Lesson 13', short: 'L13', title: LESSONS[12], crumb: 'Module 00', sections: ['What to check, and why automate', 'Writing checks as functions', 'Running a folder', 'Comparing two versions', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'check', icons: ['check', 'pen', 'list', 'crosshair', 'check'] },
    '14': { label: 'Lesson 14', short: 'L14', title: LESSONS[13], crumb: 'Module 00', sections: ['What GSUB does', 'Scripts, features and lookups', 'Lookup types', 'Proving a feature works', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'lever', icons: ['lever', 'list', 'grid', 'hand', 'check'] },
    '15': { label: 'Lesson 15', short: 'L15', title: LESSONS[14], crumb: 'Module 00', sections: ['What GPOS does', 'Pair kerning', 'Mark attachment', 'Reading a positioning run', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'crosshair', icons: ['crosshair', 'rsb', 'dot', 'hand', 'check'] },
    '16': { label: 'Lesson 16', short: 'L16', title: LESSONS[15], crumb: 'Module 00', sections: ['A font with ligatures it can’t use', 'Writing feature code', 'Compiling into the font', 'Testing features', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'pen', icons: ['pen', 'book', 'stamp', 'check', 'check'] },
    '17': { label: 'Lesson 17', short: 'L17', title: LESSONS[16], crumb: 'Module 00', sections: ['Variation axes', 'Masters', 'Interpolation', 'Bending the scale: avar', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'arc', icons: ['arc', 'grid', 'pen', 'lever', 'check'] },
    '18': { label: 'Lesson 18', short: 'L18', title: LESSONS[17], crumb: 'Module 00', sections: ['fvar and gvar', 'Named instances', 'The STAT table', 'Checking a variable font', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'list', icons: ['list', 'book', 'grid', 'check', 'check'] },
    '19': { label: 'Lesson 19', short: 'L19', title: LESSONS[18], crumb: 'Module 00', sections: ['Variable fonts in CSS', 'Out of range: clamping', 'Optical size', 'Motion and reflow', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'play', icons: ['play', 'lever', 'crosshair', 'hand', 'check'] },
    '20': { label: 'Lesson 20', short: 'L20', title: LESSONS[19], crumb: 'Module 00', sections: ['The UFO format', 'Reading a .glif', 'Designspace files', 'Managing sources', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'note', icons: ['note', 'pen', 'grid', 'check', 'check'] },
    '21': { label: 'Lesson 21', short: 'L21', title: LESSONS[20], crumb: 'Module 00', sections: ['Fontmake basics', 'The compilation pipeline', 'Build options that matter', 'Checking the build', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2'], exReq: false, rowIcon: 'stamp', icons: ['stamp', 'list', 'pen', 'check', 'check'] },
    '22': { label: 'Lesson 22', short: 'L22', title: LESSONS[21], crumb: 'Module 00', sections: ['Font Bakery', 'Reading the results', 'Triage: what blocks a release', 'A validation workflow', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'check', icons: ['check', 'list', 'pen', 'hand', 'check'] },
    '23': { label: 'Lesson 23', short: 'L23', title: LESSONS[22], crumb: 'Module 00', sections: ['What HarfBuzz is', 'The shaping pipeline', 'Script-specific shaping', 'Shaping as a test tool', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'hand', icons: ['hand', 'list', 'pen', 'check', 'check'] },
    '24': { label: 'Lesson 24', short: 'L24', title: LESSONS[23], crumb: 'Module 00', sections: ['Clusters', 'Advances', 'Offsets', 'Glyph extents', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'crosshair', icons: ['crosshair', 'rsb', 'lsb', 'bounds', 'check'] },
    '25': { label: 'Lesson 25', short: 'L25', title: LESSONS[24], crumb: 'Module 00', sections: ['Rasterization', 'Hinting basics', 'Grid fitting changes widths', 'Print vs screen', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2'], exReq: false, rowIcon: 'grid', icons: ['grid', 'pen', 'rsb', 'check', 'check'] },
    '26': { label: 'Lesson 26', short: 'L26', title: LESSONS[25], crumb: 'Module 00', sections: ['Subsetting', 'unicode-range', 'Subset strategies and their risks', 'Checking a subset', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2', 'p3'], exReq: false, rowIcon: 'lsb', icons: ['lsb', 'list', 'pen', 'check', 'check'] },
    '27': { label: 'Lesson 27', short: 'L27', title: LESSONS[26], crumb: 'Module 00', sections: ['Delivery formats', 'font-display', 'Loading strategies', 'Measuring performance', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2'], exReq: false, rowIcon: 'flag', icons: ['flag', 'play', 'pen', 'check', 'check'] },
    '28': { label: 'Lesson 28', short: 'L28', title: LESSONS[27], crumb: 'Module 00', sections: ['Outlines as data', 'Rules and randomness', 'Data-driven type', 'Keeping it honest', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2'], exReq: false, rowIcon: 'pen', icons: ['pen', 'lever', 'arc', 'check', 'check'] },
    '29': { label: 'Lesson 29', short: 'L29', title: LESSONS[28], crumb: 'Module 00', sections: ['Designing the tool', 'Checks worth including', 'Reports and exit codes', 'Testing the tester', 'Check it and recap'], readMin: 5, paper: ['p1', 'p2'], exReq: false, rowIcon: 'list', icons: ['list', 'check', 'note', 'pen', 'check'] },
    '30': { label: 'Lesson 30', short: 'L30', title: LESSONS[29], crumb: 'Module 00', sections: ['The brief', 'The plan', 'The evidence pack', 'Presenting the result', 'Check it and recap'], readMin: 6, paper: ['p1', 'p2'], exReq: false, rowIcon: 'flag', icons: ['flag', 'list', 'note', 'check', 'check'] },
    '31': { label: 'Lesson 31', short: 'L31', title: LESSONS[30], crumb: 'Module 00', sections: ['Where Latin lives', 'Latin Extended-A', 'Latin Extended-B', 'Traps: lookalikes and title case', 'Check it and recap'], readMin: 4, paper: [], exReq: false, rowIcon: 'book', icons: ['grid', 'book', 'list', 'hand', 'check'] },
    '32': { label: 'Lesson 32', short: 'L32', title: LESSONS[31], crumb: 'Module 00', sections: ['Latin Extended-C', 'Latin Extended-D and E', 'Not every Latin letter is in a Latin block', 'Measuring coverage with a script', 'Check it and recap'], readMin: 5, paper: [], exReq: false, rowIcon: 'grid', icons: ['book', 'list', 'hand', 'pen', 'check'] },
    '33': { label: 'Lesson 33', short: 'L33', title: LESSONS[32], crumb: 'Module 00', sections: ['What XPP is', 'A short history', 'How it composes', 'Practising without a licence', 'Check it and recap'], readMin: 4, paper: [], exReq: false, rowIcon: 'book', icons: ['book', 'flag', 'grid', 'pen', 'check'] },
    '34': { label: 'Lesson 34', short: 'L34', title: LESSONS[33], crumb: 'Module 00', sections: ['From MicroComp to XPub', 'What XPub produces', 'Fonts in XPP: leaving Type 1', 'Where your course fits the job', 'Check it and recap'], readMin: 4, paper: [], exReq: false, rowIcon: 'flag', icons: ['book', 'list', 'pen', 'check', 'check'] },
    '35': { label: 'Lesson 35', short: 'L35', title: LESSONS[34], crumb: 'Module 00', sections: ['The brief', 'Coverage against the sample', 'What a missing glyph does to the PDF', 'Fix it and prove it', 'Check it and recap'], readMin: 5, paper: [], exReq: false, rowIcon: 'flag', icons: ['flag', 'list', 'hand', 'check', 'check'] },
    'o': { label: 'Original draft', short: 'Draft', title: 'Original draft of Lesson 01', crumb: 'Original draft', sections: SECTIONS, readMin: 5, rowIcon: 'pen', icons: ['grid', 'bounds', 'pen', 'crosshair', 'play', 'check', 'note'] }
  };
  MODULE_LESSONS.forEach(function (list, m) {
    list.forEach(function (n) { if (LSN[n]) LSN[n].crumb = 'Module ' + String(m + 1).padStart(2, '0'); });
  });
  var LKEYS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', 'o'];

  function hueStyle(h) { return '--fg-c:oklch(0.4 0.14 ' + h + ');--bg-c:oklch(0.95 0.04 ' + h + ')'; }
  function modOf(n) { return Math.floor((n - 1) / 3); }

  /* ---------- Storage (autosave, safe when blocked) ---------- */
  var KEY = 'fd:v1';
  var memory = null;
  function freshLesson() { return { read: [], paper: [], exOk: false, assessed: false, complete: false }; }
  function freshQuiz() { return { answers: {}, results: null, attempts: 0 }; }
  function defaults() {
    return {
      v: 2, last: '0',
      lessons: (function () { var o = { 'o': { read: [], labTouched: false, exOk: false, assessed: false, complete: false } }; o['0'] = freshLesson(); for (var i = 1; i <= NLESSONS; i++) o[String(i)] = freshLesson(); return o; })(),
      notes: (function () { var o = { 'o': '' }; o['0'] = ''; for (var i = 1; i <= NLESSONS; i++) o[String(i)] = ''; return o; })(),
      scroll: (function () { var o = { 'o': 0 }; o['0'] = 0; for (var i = 1; i <= NLESSONS; i++) o[String(i)] = 0; return o; })(),
      lab: { letter: 'H', layers: { metrics: true, points: true, handles: false, ref: false }, size: 32, upm: 1000, x: 75, y: 700, base: 50 },
      exs: (function () { var o = { 'o': { x: '', y: '' } }; for (var i = 1; i <= NLESSONS; i++) o[String(i)] = { x: '', y: '' }; return o; })(),
      quizzes: (function () { var o = { 'o': freshQuiz() }; o['0'] = freshQuiz(); for (var i = 1; i <= NLESSONS; i++) o[String(i)] = freshQuiz(); return o; })(),
      map: {}, review: { answers: {}, results: null, attempts: 0 }, annot: []
    };
  }
  /* v1 saves belonged to the original Lesson 01 draft: move them under key 'o' so nothing is lost */
  function migrate(s) {
    if (!s || s.v !== 1) return s;
    return {
      v: 2, lab: s.lab, map: s.map, review: s.review,
      annot: (s.annot || []).map(function (a) { a.lesson = a.lesson || 'o'; return a; }),
      lessons: { 'o': s.lessons && s.lessons[1] }, notes: { 'o': (s.notes && s.notes[1]) || '' },
      scroll: { 'o': (s.scroll && s.scroll[1]) || 0 }, quizzes: { 'o': s.quiz }, exs: { 'o': s.ex }
    };
  }
  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    var base = defaults();
    if (!raw) return base;
    try {
      var s = migrate(JSON.parse(raw));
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
    S.savedAt = Date.now();
    if (typeof syncPush === 'function') syncPush();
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

  window.addEventListener('pagehide', function () { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} });
  document.addEventListener('visibilitychange', function () { if (document.hidden) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} } });

  /* ---------- Progress ---------- */
  /* Lessons without paper drawings are practised through their Place it exercises. */
  function placesDone(k) {
    var ids = []; document.querySelectorAll('article.lsn[data-lesson="' + k + '"] .dnd[data-dnd]').forEach(function (d) { ids.push(JSON.parse(d.dataset.dnd).id); });
    return ids.length > 0 && ids.every(function (id) { return S.dnd && S.dnd[id] && S.dnd[id].done; });
  }
  function stages(k) {
    var L = S.lessons[k], C = LSN[k];
    if (!L || !C) return { read: false, practiced: false, assessed: false, complete: false };
    var practiced = k === 'o' ? !!(L.labTouched && L.exOk) : (C.paper.length ? L.paper.length >= C.paper.length : placesDone(k)) && (!C.exReq || !!L.exOk);
    return { read: L.read.length >= C.readMin, practiced: practiced, assessed: !!L.assessed, complete: !!L.complete };
  }
  var STAGE_NAMES = ['Read', 'Practiced', 'Assessed', 'Complete'];
  var STAGE_KEYS = ['read', 'practiced', 'assessed', 'complete'];

  /* ---------- Dashboard ---------- */
  function rowHtml(k, numLabel, title, href, on) {
    var s = stages(k), got = STAGE_KEYS.filter(function (x) { return s[x]; }).length;
    var strip = '<span class="strip" aria-hidden="true">' + STAGE_KEYS.map(function (x) { return '<s class="' + (s[x] ? 'on' : '') + '"></s>'; }).join('') + '</span>';
    var last = ''; STAGE_KEYS.forEach(function (x, i) { if (s[x]) last = STAGE_NAMES[i]; });
    var label = on ? (got ? last : 'Not started') : 'Not yet available';
    var tag = on ? 'a href="' + href + '"' : 'div';
    var ri = LSN[k] && LSN[k].rowIcon ? icon(LSN[k].rowIcon) : '';
    return '<' + tag + ' class="lrow' + (on ? '' : ' off') + '"><span class="n">' + numLabel + '</span>' + ri + '<span class="t">' + title + '</span>' + strip + '<span class="status">' + label + '</span></' + (on ? 'a' : 'div') + '>';
  }
  /* ---------- Video series: one table drives the lesson Watch blocks and the dashboard ---------- */
  var VIDEO_BASE = 'https://b5lmd12katvpolkw.public.blob.vercel-storage.com/videos';
  var EPISODES = [
    { n: '01', title: 'Anatomy of a Font', len: '4:34', lessons: [1, 2, 3, 6] },
    { n: '02', title: 'Inside OpenType', len: '4:30', lessons: [4, 5, 7] },
    { n: '03', title: 'The Language of Glyphs', len: '4:30', lessons: [8, 9, 14] },
    { n: '04', title: 'The Mathematics of Spacing', len: '4:28', lessons: [2, 15, 24] },
    { n: '05', title: 'Building an OpenType Font', len: '4:20', lessons: [6, 16, 21] },
    { n: '06', title: 'Automated Validation', len: '4:36', lessons: [6, 13, 22, 23, 25] },
    { n: '07', title: 'Composition and Publishing', len: '4:21', lessons: [27] },
    { n: '08', title: 'Inside a Variable Font', len: '4:29', lessons: [17, 18], v: 2 },
    { n: '09', title: 'Type That Moves', len: '4:24', lessons: [19], v: 2 },
    { n: '10', title: 'Squeezing the Font', len: '4:23', lessons: [4, 27] },
    { n: '11', title: 'Only the Glyphs You Need', len: '4:23', lessons: [26, 27] }
  ];
  var CUES_L08 = [[0.8, 3.32, "Type one letter, é."], [4.0, 6.04, "Before it reaches the screen,"], [6.04, 7.98, "it passes through six steps,"], [7.98, 10.75, "and each step gives it a different number."], [11.36, 13.16, "Let's pull it apart."], [15.7, 17.7, "Everything rests on one difference."], [17.7, 21.52, "A character is a meaning: capital A."], [21.52, 24.64, "A glyph is a drawing of it."], [24.64, 28.14, "Here are three drawings of that one character,"], [28.14, 29.52, "from three fonts."], [29.52, 33.14, "One character, many glyphs."], [35.53, 39.2, "Unicode gives every character one number."], [39.75, 44.81, "é is U+00E9: 233."], [45.53, 49.31, "Saved as UTF-8, that number becomes bytes."], [49.93, 54.53, "One byte for A, two for é, three for the euro sign."], [57.17, 59.52, "Now the font takes over."], [59.97, 64.26, "Its cmap table looks up the number and finds a glyph."], [64.61, 70.47, "In Lato, é is glyph 2256."], [70.47, 73.59, "That number is a seat in this one font."], [73.95, 79.01, "In Nimbus Roman, the same letter sits in seat 207."], [81.63, 84.5, "And some glyphs have no number at all."], [85.31, 93.2, "Lato holds 3,023 glyphs, but only 2,156 are in its cmap."], [93.87, 96.79, "Hundreds of the rest wait for a feature to call them:"], [96.79, 101.29, "a ligature, an alternate g, an old-style euro."], [101.91, 103.92, "You can't type them."], [104.29, 106.53, "You can only ask for them."], [109.07, 110.9, "One character."], [111.33, 113.64, "One Unicode number."], [113.89, 115.97, "A few bytes."], [116.19, 119.65, "And a glyph ID that belongs to the font."], [120.39, 121.77, "Keep those four apart,"], [121.77, 124.89, "and the rest of this lesson falls into place."]];
  // One short video per lesson (Vox-style explainers). Captions are a real text track built from `cues`, so the
  // player's CC button and the "c" key can switch them; the video itself has no burned-in text.
  var LESSON_VIDEOS = [
    { lesson: 8, slug: 'l08', title: 'One letter, six steps', len: '2:07', cues: CUES_L08 }
  ];
  function lessonVideosFor(lesson) { return LESSON_VIDEOS.filter(function (v) { return v.lesson === lesson; }); }
  function lessonVideoHtml(v) {
    return '<figure class="ep lv"><div class="video"><div class="vbox"><video controls preload="none" playsinline data-cues="' + v.slug + '" poster="' + VIDEO_BASE + '/' + v.slug + '.jpg">' +
      '<source src="' + VIDEO_BASE + '/' + v.slug + '.mp4" type="video/mp4"></video><button type="button" class="vmini-x" aria-label="Close the mini player">Close ×</button></div></div>' +
      '<figcaption><b>Lesson ' + String(v.lesson).padStart(2, '0') + ' video</b> · ' + v.title + ' <span class="muted">· ' + v.len + '</span>' +
      '<button type="button" class="vcc" aria-pressed="true" title="Captions (c)">CC</button></figcaption></figure>';
  }
  function ccOn() { return uiRec().cc !== false; }
  function applyCC() {
    var on = ccOn();
    document.querySelectorAll('video[data-cues]').forEach(function (vid) {
      if (!vid._cc) {
        var v = LESSON_VIDEOS.filter(function (x) { return x.slug === vid.dataset.cues; })[0]; if (!v || !window.VTTCue) return;
        vid._cc = vid.addTextTrack('captions', 'English', 'en');
        v.cues.forEach(function (c) { vid._cc.addCue(new VTTCue(c[0], c[1], c[2])); });
      }
      vid._cc.mode = on ? 'showing' : 'hidden';
    });
    document.querySelectorAll('.vcc').forEach(function (b) { b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
  }
  function toggleCC() { setUi('cc', !ccOn()); applyCC(); }
  function initCC() {
    document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('.vcc')) toggleCC(); });
    applyCC();
  }
  function episodesFor(lesson) { return EPISODES.filter(function (e) { return e.lessons.indexOf(lesson) !== -1; }); }
  // v: bump when a video is re-uploaded to the same Blob path, so cached copies are skipped.
  function videoUrl(e, ext) { return VIDEO_BASE + '/ep' + e.n + '.' + ext + (e.v ? '?v=' + e.v : ''); }
  function videoHtml(e) {
    return '<figure class="ep"><div class="video"><div class="vbox"><video controls preload="none" playsinline poster="' + videoUrl(e, 'jpg') + '">' +
      '<source src="' + videoUrl(e, 'mp4') + '" type="video/mp4"></video><button type="button" class="vmini-x" aria-label="Close the mini player">Close ×</button></div></div>' +
      '<figcaption><b>Episode ' + e.n + '</b> · ' + e.title + ' <span class="muted">· ' + e.len + '</span></figcaption></figure>';
  }
  function lessonLinks(list) {
    return list.map(function (n) { return AVAILABLE[n] ? '<a href="#lesson-' + n + '">L' + String(n).padStart(2, '0') + '</a>' : 'L' + String(n).padStart(2, '0'); }).join(' · ');
  }
  function initLessonVideos() {
    document.querySelectorAll('article.lsn').forEach(function (art) {
      var n = Number(art.dataset.lesson), eps = episodesFor(n), own = lessonVideosFor(n), meta = art.querySelector('.meta');
      if ((!eps.length && !own.length) || !meta) return;
      var blk = document.createElement('div'); blk.className = 'blk watch';
      blk.innerHTML = '<p class="lbl">Watch</p><div class="bd">' + own.map(lessonVideoHtml).join('') + eps.map(videoHtml).join('') + '</div>';
      meta.insertAdjacentElement('afterend', blk);
    });
  }
  function renderSeries() {
    var lv = document.getElementById('lessonVids');
    if (lv) lv.innerHTML = LESSON_VIDEOS.map(function (v) { return '<div class="series-card">' + lessonVideoHtml(v) + '<p class="small muted">Goes with ' + lessonLinks([v.lesson]) + '</p></div>'; }).join('');
    var box = document.getElementById('series'); if (!box) return;
    box.innerHTML = EPISODES.map(function (e) { return '<div class="series-card">' + videoHtml(e) + '<p class="small muted">Goes with ' + lessonLinks(e.lessons) + '</p></div>'; }).join('');
  }
  function modHtml(h, iconPath, small, name, rows) {
    return '<div class="mod" style="' + hueStyle(h) + '"><div class="chip"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + iconPath + '"/></svg></i><span><small>' + small + '</small>' + name + '</span></div><div>' + rows + '</div></div>';
  }
  function renderDashboard() {
    var counts = [0, 0, 0, 0];
    Object.keys(AVAILABLE).forEach(function (lk) { var st = stages(lk); STAGE_KEYS.forEach(function (k, i) { if (st[k]) counts[i]++; }); });
    var desc = ['Finished reading every step', 'Paper or Place it practice done', 'Quiz submitted and graded', 'Marked complete by you'];
    document.getElementById('stages').innerHTML = STAGE_NAMES.map(function (n, i) {
      return '<div class="stage"><b>' + counts[i] + '</b><span>' + icon(['book', 'hand', 'list', 'flag'][i]) + n + '</span><em>of ' + NLESSONS + ' lessons · ' + desc[i] + '</em></div>';
    }).join('');
    var key = S.last || '0', L = S.lessons[key];
    var started = L.read.length > 0 || (L.paper && L.paper.length > 0);
    var btn = document.getElementById('resumeBtn');
    btn.href = '#lesson-' + key;
    btn.textContent = key === '0' ? (started ? 'Continue getting started' : 'Get started') : (started ? 'Continue ' : 'Start ') + LSN[key].label;
    var sp = S.spot && S.spot[key];
    if (started && sp && sp.sec > 1 && LSN[key].sections[sp.sec - 1]) btn.textContent += ' · ' + String(sp.sec).padStart(2, '0') + ' ' + LSN[key].sections[sp.sec - 1];

    document.getElementById('startHere').innerHTML = modHtml(HUES[0], ICONS[0], 'Start here', 'Getting started', rowHtml('0', '00', LSN['0'].title, '#lesson-0', true));
    var html = '';
    for (var m = 0; m < MODULE_LESSONS.length; m++) {
      var rows = '';
      for (var j = 0; j < MODULE_LESSONS[m].length; j++) {
        var n = MODULE_LESSONS[m][j];
        rows += rowHtml(String(n), String(n).padStart(2, '0'), LESSONS[n - 1], '#lesson-' + n, !!AVAILABLE[n]);
      }
      html += modHtml(HUES[m], ICONS[m], 'Module ' + String(m + 1).padStart(2, '0'), MODULES[m], rows);
    }
    document.getElementById('curriculum').innerHTML = html;
    document.getElementById('parked').innerHTML = modHtml(HUES[9], ICONS[2], 'Kept intact', 'Original draft', rowHtml('o', 'D1', 'Lesson 01, first draft: ink bounds, letter template, pixel formula, video', '#lesson-o', true)) +
      '<p class="muted small waiting">Waiting for a slot in the list: ' + WAITING.join(' · ') + '.</p>';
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
      inp.addEventListener('input', function () { S.lab[k] = inp.value === '' ? '' : inp.value; S.lessons.o.labTouched = true; updateMarker(); refreshPtTable(); save(); updateOutlineMini(); });
    });
    document.querySelectorAll('[data-layer]').forEach(function (cb) {
      cb.addEventListener('change', function () { S.lab.layers[cb.dataset.layer] = cb.checked; S.lessons.o.labTouched = true; applyLayers(); save(); updateOutlineMini(); });
    });
    document.querySelectorAll('[data-letter]').forEach(function (b) {
      b.addEventListener('click', function () { S.lab.letter = b.dataset.letter; S.lessons.o.labTouched = true; drawLetter(); save(); updateOutlineMini(); });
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

  /* ---------- Exercises ---------- */
  var EX = {
    'o': { ax: 2.4, ay: 27.6, hx: 'x is right. Check y: remember to subtract from the baseline.', hy: 'y is right. Check x: multiply by size, then divide by UPM.', hn: 'Not yet. Try x = X × size ÷ UPM first.' },
    '2': { ax: 50, ay: 80, hx: 'Left is right. For the right side, subtract where the ink ends from the advance.', hy: 'Right is right. The left side bearing is simply where the ink starts.', hn: 'Not yet. Left = where the ink starts. Right = advance minus where the ink ends.' },
    '1': { ax: 4.5, ay: 5, hx: 'Across is right. For up, divide y by 100.', hy: 'Up is right. For across, divide x by 100.', hn: 'Not yet. One square is 100 units, so divide each number by 100.' }
  };
  function initExercises() {
    document.querySelectorAll('.exf').forEach(function (box) {
      var k = box.dataset.ex, E = EX[k], x = box.querySelector('.ex-x'), y = box.querySelector('.ex-y'), msg = box.querySelector('.ex-msg');
      x.value = S.exs[k].x; y.value = S.exs[k].y; msg.textContent = S.lessons[k].exOk ? 'Correct.' : '';
      if (box.dataset.bound) return; box.dataset.bound = '1';
      function sv() { S.exs[k].x = x.value; S.exs[k].y = y.value; save(); }
      x.addEventListener('input', sv); y.addEventListener('input', sv);
      box.querySelector('.ex-check').addEventListener('click', function () {
        var ax = num(x.value), ay = num(y.value);
        if (isNaN(ax) || isNaN(ay)) { msg.textContent = 'Enter both numbers first.'; return; }
        var okx = Math.abs(ax - E.ax) <= 0.01, oky = Math.abs(ay - E.ay) <= 0.01;
        if (okx && oky) { msg.textContent = 'Correct.'; S.lessons[k].exOk = true; }
        else if (okx) msg.textContent = E.hx;
        else if (oky) msg.textContent = E.hy;
        else msg.textContent = E.hn;
        save(); updateOutlineMini();
      });
    });
  }

  /* ---------- Quizzes ---------- */
  var QUIZ_SETS = {
    '12': [
      { q: 'Which name ID holds the PostScript name?', a: 6, why: 'ID 6, for example Lato-Regular.' },
      { q: 'What usWeightClass does a Bold style normally have?', a: 700, why: 'Regular 400, Bold 700.' },
      { q: 'fsSelection is 0b11000000. Bits are counted from 0 on the right. Which is the lowest bit that is on?', a: 6, why: 'The two 1s are bits 6 and 7; 6 is Regular.' },
      { q: 'Lato’s name table has 30 records. You add 3 new records for a new platform. How many now?', a: 33, why: '30 + 3 = 33.' },
      { q: 'fsType 0 means the font may be embedded. What fsType value does Lato have?', a: 0, why: 'Lato reports fsType 0: installable embedding.' }
    ],
    '11': [
      { q: 'The script reports 3,023 glyphs. What is the highest glyph ID?', a: 3022, why: 'IDs count from 0: 3023 − 1 = 3022.' },
      { q: 'font.keys() returns 17 names, one of which is GlyphOrder (not a real table). How many tables does Lato have?', a: 16, why: '17 − 1 = 16, the same count ttx -l lists.' },
      { q: 'FontTools version 4.69.1: what is the major version number?', a: 4, why: 'The first number is the major version.' },
      { q: 'You run three projects, each with its own virtual environment. How many .venv folders is that?', a: 3, why: 'One per project.' }
    ],
    '10': [
      { q: 'سلام has 4 characters and shapes to 3 glyphs. How many fewer glyphs than characters?', a: 1, why: '4 − 3 = 1: lam and alef became one glyph.' },
      { q: 'How many contextual forms can one Arabic letter have at most?', a: 4, why: 'Isolated, initial, medial and final.' },
      { q: 'क्ष is 3 characters. How many glyphs does Kohinoor Devanagari draw?', a: 1, why: 'The whole conjunct is one glyph.' },
      { q: 'हिन्दी has 6 characters and shapes to 4 glyphs. How many fewer glyphs?', a: 2, why: '6 − 4 = 2.' },
      { q: 'In कि, how many characters are typed before the vowel sign ि?', a: 1, why: 'क is typed first; ि comes second but is drawn first.' }
    ],
    '35': [
      { q: 'How many different fonts did pdffonts find in names.pdf?', a: 2, why: 'NimbusRoman-Regular and the Times-Roman fallback.' },
      { q: 'How many sample characters was Nimbus Roman missing?', a: 2, why: 'ʻ (U+02BB) and ễ (U+1EC5).' },
      { q: 'How many glyphs does NimbusRoman-Regular.otf have?', a: 855, why: '855 glyphs, the same count as the widths in Lesson 30.' },
      { q: 'In a finished, accessible PDF, how many fonts should show emb = no?', a: 0, why: 'Every font must be embedded.' },
      { q: 'How many times does the ʻokina appear in “Hawaiʻi · Lānaʻi · Kahoʻolawe”?', a: 3, why: 'Once in each name.' }
    ],
    '34': [
      { q: 'MicroComp was made of how many programs?', a: 30, why: '30 programs and about 700 related tools.' },
      { q: 'MicroComp had more than how many thousand lines of code?', a: 212, why: 'More than 212,000 lines.' },
      { q: 'The 2018 main edition of the U.S. Code had about how many volumes?', a: 54, why: 'About 60,000 pages in 54 volumes.' },
      { q: 'A main edition of the U.S. Code comes out every how many years?', a: 6, why: 'Every six years.' },
      { q: 'Which XPP version was planned to stop shipping Type 1 fonts?', a: 9.7, why: 'XPP 9.7.0, planned for 2023.' }
    ],
    '33': [
      { q: 'In which year did Xyvision become XyEnterprise?', a: 1995, why: 'Xyvision became the privately owned XyEnterprise in 1995.' },
      { q: 'In which year did RWS complete its takeover of SDL?', a: 2020, why: 'Completed on 4 November 2020.' },
      { q: 'A 400-page code book changes one paragraph on one page. With one file per page, what is the fewest pages that might need recomposing?', a: 1, why: 'Only the changed page, unless the text grows and pushes onto the next one.' },
      { q: 'How many companies have owned XPP: Xyvision/XyEnterprise, SDL and RWS?', a: 3, why: 'Xyvision (renamed XyEnterprise), then SDL, then RWS.' }
    ],
    '32': [
      { q: 'How many code points are in Latin Extended-C (U+2C60–2C7F)?', a: 32, why: '0x2C80 − 0x2C60 = 0x20 = 32.' },
      { q: 'In Unicode 15.0, how many characters are assigned in Latin Extended-D?', a: 193, why: '193 of its 224 slots.' },
      { q: 'Helvetica covers 15 of the 32 Extended-C characters. How many are missing?', a: 17, why: '32 − 15 = 17.' },
      { q: 'How many characters from the sample line was Nimbus Roman missing?', a: 2, why: 'ʻ (U+02BB) and ễ (U+1EC5).' },
      { q: 'Latin Extended Additional runs U+1E00–1EFF. How many code points is that?', a: 256, why: '0x1F00 − 0x1E00 = 0x100 = 256.' }
    ],
    '31': [
      { q: 'How many code points are in Latin Extended-A (U+0100–017F)?', a: 128, why: '0x180 − 0x100 = 0x80 = 128.' },
      { q: 'Latin Extended-B runs U+0180–024F. How many code points is that?', a: 208, why: '0x250 − 0x180 = 0xD0 = 208.' },
      { q: 'Nimbus Roman covers 11 of the 208 Extended-B characters. How many are missing?', a: 197, why: '208 − 11 = 197.' },
      { q: 'Hawaiian uses a macron on five vowels, in capital and small forms. How many Extended-A characters is that?', a: 10, why: '5 vowels × 2 cases = 10.' },
      { q: 'How many case forms does the DŽ digraph have (Ǆ, ǅ, ǆ)?', a: 3, why: 'Capital, title case and small.' }
    ],
    '30': [
      { q: 'The source AFM lists 855 widths. If the converted OTF matched 853 of them, how many must you investigate before sign-off?', a: 2, why: '855 − 853 = 2; every mismatch needs a fix or a written waiver.' },
      { q: '“fifty office” is 12 characters and shapes to 9 glyphs. How many characters did ligatures absorb?', a: 3, why: '12 − 9 = 3.' },
      { q: 'Adding liga grew the file from 107,092 to 107,212 bytes. By how many bytes?', a: 120, why: '107212 − 107092 = 120.' },
      { q: 'How many widths matched between the AFM and the OTF?', a: 855, why: '855 match, 0 differ.' },
      { q: 'Font Bakery reports 5 FAILs. You fix 2 and accept 2 with written reasons. How many are still unresolved, blocking sign-off?', a: 1, why: '5 − 2 − 2 = 1.' }
    ],
    '29': [
      { q: '7 checks run on 5 fonts. How many check results does the JSON report hold?', a: 35, why: '7 × 5 = 35, one per font and check.' },
      { q: 'Of those 35 results, BrokenSans failed 2 and every other check passed. How many passed?', a: 33, why: '35 − 2 = 33.' },
      { q: '5 fonts, one fails. How many passed?', a: 4, why: '5 − 1 = 4.' },
      { q: 'What exit code should the tool return when every required check passes?', a: 0, why: '0 means success.' },
      { q: 'A required check fails on one font and an advisory check warns on another. What exit code should the tool return: 0 or 1?', a: 1, why: 'Any required failure means non-zero; warnings alone wouldn’t.' }
    ],
    '27': [
      { q: 'The .otf is 82,264 bytes and the .woff2 is 53,552. How many bytes smaller is the woff2?', a: 28712, why: '82264 − 53552 = 28712.' },
      { q: 'Text appeared at 2,890 ms with block and 869 ms with swap. How many ms sooner with swap?', a: 2021, why: '2890 − 869 = 2021.' },
      { q: 'Web font visible: 1,634 ms for the subset, 1,235 ms with preload. How many ms did preload save?', a: 399, why: '1634 − 1235 = 399.' },
      { q: 'Full font 2,886 ms vs latin subset 1,634 ms. How many ms did subsetting save?', a: 1252, why: '2886 − 1634 = 1252.' },
      { q: 'Swap shows text at 869 ms but the web font arrives at 2,886 ms. For how many ms do readers see the fallback font?', a: 2017, why: '2886 − 869 = 2017 ms, which is why matching fallback metrics matters.' }
    ],
    '26': [
      { q: 'The latin subset is 18,100 bytes and latin-ext is 9,636. How much did the page with “Łódź” download?', a: 27736, why: '18100 + 9636 = 27736.' },
      { q: 'The full woff2 has 855 glyphs and latin has 236. How many glyphs were dropped?', a: 619, why: '855 − 236 = 619.' },
      { q: 'The latin subset maps 225 codepoints but has 236 glyphs. How many extra glyphs (ligatures and the like) came along?', a: 11, why: '236 − 225 = 11, kept by closure.' },
      { q: 'The page-only subset has 35 glyphs for 29 codepoints. A new word adds 3 characters the subset lacks. How many codepoints would a rebuilt subset need?', a: 32, why: '29 + 3 = 32. Rebuilding is why page-only subsets suit fixed text.' },
      { q: 'A site serves latin (18,100 bytes) and latin-ext (9,636 bytes). A Greek page loads neither. How many bytes does it download from these two files?', a: 0, why: 'unicode-range only downloads files whose ranges the page uses.' }
    ],
    '24': [
      { q: 'In “office”, the ffi glyph has cluster 1 and the next glyph has cluster 4. How many characters does ffi cover?', a: 3, why: '4 − 1 = 3.' },
      { q: 'Add the advances 1112 + 1775 + 937 + 1056.', a: 4880, why: '= 4880 units.' },
      { q: 'fi’s advance is 1145 and its ink starts at 49 and is 945 wide. How much space is left on the right?', a: 151, why: '1145 − 49 − 945 = 151.' },
      { q: '“fifty” is 5 characters and shapes to 3 glyphs. How many fewer?', a: 2, why: 'fi saves 1, ft saves 1.' },
      { q: 'A mark has offset @-99,0 and advance 0. How far does the pen move after it?', a: 0, why: 'Advance 0: the pen stays put.' }
    ],
    '23': [
      { q: '“Wave” totals 4,991 units with kerning and 5,153 without. How many units does kerning save?', a: 162, why: '5153 − 4991 = 162.' },
      { q: 'How many glyphs does “Wave” shape to?', a: 4, why: 'W, a, v, e.' },
      { q: 'Lato’s em is 2000 units. At 20 px, how many pixels wide is “Wave” with kerning? (round to whole pixels)', a: 50, why: '4991 × 20 ÷ 2000 = 49.9, about 50 px.' },
      { q: 'Which glyph ID does e + combining acute become in Lato?', a: 2256, why: 'Normalization composes it to é, glyph 2256 (Lesson 08).' },
      { q: 'In “Wave”, the kerned W advance is 1958 and the unkerned is 2071. How many units of kerning sit between W and a?', a: -113, why: '1958 − 2071 = −113: the pair is pulled together.' }
    ],
    '21': [
      { q: 'A 3 × 3 master grid would become how many masters if you added a width axis with 2 positions?', a: 18, why: '3 × 3 × 2 = 18: masters multiply with every axis.' },
      { q: '“Index of base master: 4”. Counting from 0, which master number is that if you count from 1?', a: 5, why: 'Index 4 is the 5th master: the centre of the 3 × 3 grid.' },
      { q: 'cu2qu split curves into 32 two-piece, 64 three-piece and 1 four-piece splines. How many curves in total?', a: 97, why: '32 + 64 + 1 = 97.' },
      { q: 'x-height runs from 448 to 516 across the masters. What is the difference?', a: 68, why: '516 − 448 = 68.' },
      { q: 'Which exit code means the command finished without error?', a: 0, why: '0. It still doesn’t prove the font is right.' }
    ],
    '28': [
      { q: 'Lato’s o has how many contours?', a: 2, why: 'Two moveTo commands: outside and counter.' },
      { q: 'How many qCurveTo commands does the o use?', a: 8, why: 'qCurveTo × 8.' },
      { q: 'Points move up to ±20 units in x and in y. What is the largest possible diagonal move, rounded to a whole unit?', a: 28, why: '√(20² + 20²) ≈ 28.3.' },
      { q: 'Which letter of “Type” has the most ink: T, y, p or e? Answer with its ink area in thousands (round).', a: 531, why: 'p: 530,717, about 531 thousand.' },
      { q: 'The wave’s heaviest letters reach which wght? (round to whole number)', a: 865, why: '865.3 → 865.' }
    ],
    '25': [
      { q: 'At 12 px, Lato’s unhinted H advance is 9.156 px. What is the hinted advance?', a: 9, why: 'Rounded to 9.0 px.' },
      { q: '100 H’s: 915.6 px unhinted, 900 px hinted. What is the drift in pixels, rounded down to a whole number?', a: 15, why: '915.6 − 900 = 15.6, which rounds down to 15.' },
      { q: 'The 1-bit H at 12 px is how many rows tall?', a: 8, why: '8 rows in the bitmap.' },
      { q: 'How many values does Lato’s cvt table hold?', a: 115, why: 'cvt: 115 values.' },
      { q: 'Lato’s em is 2000 units and the size is 12 ppem. How many font units per pixel? (round)', a: 167, why: '2000 ÷ 12 = 166.7, about 167.' }
    ],
    '22': [
      { q: 'Font Bakery ran 127 checks on Lato. 68 passed and 43 were skipped. How many produced FAIL, WARN or INFO?', a: 16, why: '127 − 68 − 43 = 16 (5 + 7 + 4).' },
      { q: 'How many FAILs did Lato get?', a: 5, why: 'FAIL: 5.' },
      { q: 'Of the checks that actually applied (127 − 43 skipped), how many is that?', a: 84, why: '127 − 43 = 84.' },
      { q: 'How many ERROR or FATAL results were there?', a: 0, why: 'ERROR 0, FATAL 0.' },
      { q: 'A rebuild gives 6 FAILs where the baseline had 5. How many new FAILs to investigate?', a: 1, why: '6 − 5 = 1 regression.' }
    ],
    '20': [
      { q: 'The a.glif has 63 points and 27 are on-curve. How many are handles?', a: 36, why: '63 − 27 = 36.' },
      { q: 'The a’s <unicode hex="0061">: what is that codepoint in decimal?', a: 97, why: '0x61 = 6 × 16 + 1 = 97.' },
      { q: 'The glyphs/ folder holds 11 .glif files plus contents.plist. How many files is that?', a: 12, why: '11 + 1 = 12.' },
      { q: 'In the designspace weight map, which output does input 600 map to?', a: 594, why: '<map input="600" output="594"/>.' },
      { q: 'How many <source> entries does a 3 × 3 master grid need?', a: 9, why: 'One per master: 9.' }
    ],
    '19': [
      { q: 'Source Serif 4’s weight axis ends at 900. You ask for 1000. Which weight do you get?', a: 900, why: 'Values are clamped to the axis end.' },
      { q: '“Handgloves” is 5,188 units at wght 200 and 5,435 at 900. How many units wider?', a: 247, why: '5435 − 5188 = 247.' },
      { q: 'Contrast is 1.73 at opsz 8 and 3.48 at opsz 60. Roughly how many times higher at 60? (round to whole number)', a: 2, why: '3.48 ÷ 1.73 ≈ 2.0.' },
      { q: 'x-height is 508 at opsz 8 and 452 at opsz 60. How many units smaller at 60?', a: 56, why: '508 − 452 = 56.' },
      { q: 'The paragraph sets in how many lines at both wght 400 and 700?', a: 7, why: '7 lines each, but with different breaks.' }
    ],
    '18': [
      { q: 'The a has 70 outline points plus 4 phantom points. How many deltas per delta set?', a: 74, why: '70 + 4 = 74.' },
      { q: '1,453 of 1,463 glyphs vary. How many don’t?', a: 10, why: '1463 − 1453 = 10.' },
      { q: 'Source Serif 4 has how many named instances?', a: 8, why: 'ExtraLight to Black: 8.' },
      { q: 'What usWeightClass does the pinned Bold instance get?', a: 700, why: 'wght 700 becomes usWeightClass 700.' },
      { q: 'STAT has 8 weight values and 15 optical-size values. How many values in total?', a: 23, why: '8 + 15 = 23.' }
    ],
    '17': [
      { q: 'wght runs from a default of 400 to a maximum of 900. What is the normalized value of wght 650, as a percentage?', a: 50, why: '(650 − 400) ÷ (900 − 400) = 0.5, or 50%.' },
      { q: 'A point’s x is 146 and its delta at maximum weight is +70. Ignoring avar, what is x at normalized 0.5?', a: 181, why: '146 + 70 × 0.5 = 181.' },
      { q: 'Source Serif’s masters sit on a 3 × 3 grid. How many masters?', a: 9, why: '3 × 3 = 9.' },
      { q: 'Eight static cuts total 2,616,112 bytes and the variable font is 1,209,508. How many bytes does the variable font save? ', a: 1406604, why: '2616112 − 1209508 = 1406604.' },
      { q: 'In the avar map, which design value does wght 700 map to?', a: 823, why: '700 → 823 in the map.' }
    ],
    '16': [
      { q: 'How many ligature glyphs did NimbusRoman-Regular.otf already contain (fi, fl, ff, ffi)?', a: 4, why: 'fi, fl, ff and ffi.' },
      { q: 'The font grew from 107,092 to 107,212 bytes. How many bytes did GSUB add?', a: 120, why: '107212 − 107092 = 120.' },
      { q: '“fifty office” is 12 characters including the space. It shapes to 9 glyphs. How many fewer?', a: 3, why: '12 − 9 = 3: fi saves 1, ffi saves 2.' },
      { q: 'How many characters go into the rule sub f f i by ffi?', a: 3, why: 'f, f and i.' },
      { q: 'With liga turned off, how many glyphs does “office” shape to?', a: 6, why: 'One per character.' }
    ],
    '15': [
      { q: 'A’s advance is 1354 without kerning and 1246 with it. How many units does kerning remove?', a: 108, why: '1354 − 1246 = 108.' },
      { q: 'T’s advance is 1181 without kerning and 937 with it. How many units are removed?', a: 244, why: '1181 − 937 = 244.' },
      { q: 'Lato has 2000 units per em. At 20 px, how many pixels is a 244-unit kern? (round to nearest whole pixel)', a: 2, why: '244 × 20 ÷ 2000 = 2.44, about 2 px.' },
      { q: 'What advance does the combining acute get?', a: 0, why: '+0: marks take no width.' },
      { q: 'How many units does the mark feature move the accent sideways (ignore the sign)?', a: 99, why: '@-99,0: 99 units to the left.' }
    ],
    '14': [
      { q: 'With liga on, “office” shapes to 4 glyphs. How many glyphs with liga off?', a: 6, why: 'One per character: o f f i c e.' },
      { q: 'How many characters does Lato’s ffi ligature stand for?', a: 3, why: 'f, f and i: cluster 1 to the next cluster at 4.' },
      { q: 'Lato has 23 single, 15 chaining-context and 3 ligature lookups. How many lookups in total?', a: 41, why: '23 + 15 + 3 = 41.' },
      { q: 'Which lookup type number is a ligature substitution?', a: 4, why: 'Type 4 replaces several glyphs with one.' },
      { q: 'With frac on, “1/2” becomes how many glyphs?', a: 3, why: 'Numerator, fraction slash and denominator.' }
    ],
    '13': [
      { q: '5 fonts are each run through 7 checks. How many results is that?', a: 35, why: '5 × 7 = 35.' },
      { q: '35 results, 2 failures. How many passed?', a: 33, why: '35 − 2 = 33.' },
      { q: 'The AFM lists 855 widths and all match. How many differ?', a: 0, why: '855 − 855 = 0.' },
      { q: 'A folder holds 300 fonts and each takes 0.2 seconds to check. How many seconds for the whole folder?', a: 60, why: '300 × 0.2 = 60 seconds.' },
      { q: 'Which codepoint does the “nbsp mapped” check look for, in decimal? (U+00A0)', a: 160, why: '0xA0 = 10 × 16 = 160.' }
    ],
    '3': [
      { q: 'How many off-curve points does one quadratic curve segment use?', a: 1, why: 'Start point, one handle, end point.' },
      { q: 'How many off-curve points does one cubic curve segment use?', a: 2, why: 'Start point, two handles, end point.' },
      { q: 'A quadratic arch starts and ends at y = 0. Its handle is at y = 800. How high is the top of the curve?', a: 400, why: 'The top is halfway to the handle: 800 ÷ 2 = 400.' },
      { q: 'A cubic arch starts and ends at y = 0. Both handles are at y = 800. How high is the top of the curve?', a: 600, why: 'With both handles level, the top is three quarters of the way: 800 × 3 ÷ 4 = 600.' },
      { q: 'Flat letters reach 700. A round letter reaches 714. How many units is the overshoot?', a: 14, why: '714 − 700 = 14.' }
    ],
    '4': [
      { q: 'How many characters long is a table tag?', a: 4, why: 'Tags are four characters, such as glyf or cmap.' },
      { q: 'A table starts at byte 400 and is 100 bytes long. If the next table starts right after it, at which byte is that?', a: 500, why: 'Offset + length = 400 + 100 = 500.' },
      { q: 'A file is 1,000 bytes long. A table starts at byte 900 and is 80 bytes long. How many bytes are left after it?', a: 20, why: '1000 − (900 + 80) = 20.' },
      { q: 'How many handles does one segment of a CFF curve use?', a: 2, why: 'CFF uses cubic curves: two handles.' },
      { q: 'WOFF2 squeezes all the tables into how many compressed streams?', a: 1, why: 'The tables are compressed together as one Brotli stream.' }
    ],
    '6': [
      { q: 'A Type 1 font uses a 1,000-unit em. A glyph is 600 units wide and is set at 20 px. How many pixels wide is its advance?', a: 12, why: '600 × 20 ÷ 1000 = 12 px.' },
      { q: 'A Type 1 font program has a readable part and a sealed (eexec) part. How many parts is that?', a: 2, why: 'The readable part comes first. After it, the sealed part holds the glyph recipes.' },
      { q: 'A glyph card says: width 600, left sidebearing 50. Its ink ends at x = 540. What is the right sidebearing?', a: 60, why: 'RSB = width − ink right edge = 600 − 540 = 60.' },
      { q: 'A glyph is 722 wide in the Type 1 font. After MakeOTF builds the OpenType font, what advance should that glyph have?', a: 722, why: 'The width travels with the outline, so conversion keeps it. You check this rather than assume it.' },
      { q: 'The AFM lists 855 widths and 3 of them differ in the new OpenType font. How many match?', a: 852, why: '855 − 3 = 852.' }
    ],
    '7': [
      { q: 'The cmap line says code="0x41". What is that number in decimal?', a: 65, why: '0x41 = 4 × 16 + 1 = 65, the code for capital A.' },
      { q: 'Lato\u2019s H has width 1527 and xMax 1344. What is its right side bearing?', a: 183, why: 'RSB = advance − xMax = 1527 − 1344 = 183.' },
      { q: 'Lato\u2019s H has 12 points and all of them say on="1". How many are handles (off-curve)?', a: 0, why: 'Straight lines need no handles, so none are off-curve.' },
      { q: 'unitsPerEm is 2000. A glyph is 1000 units wide, set at 24 px. How many pixels wide is it?', a: 12, why: '1000 × 24 ÷ 2000 = 12 px.' },
      { q: 'An XSLT list has 52 rows in the old font and 52 in the new one. 49 rows match exactly. How many widths changed?', a: 3, why: '52 − 49 = 3. Those three are the ones to investigate.' }
    ],
    '8': [
      { q: 'é is U+00E9. What is that codepoint in decimal?', a: 233, why: '0xE9 = 14 × 16 + 9 = 233.' },
      { q: 'How many bytes does é take in UTF-8?', a: 2, why: 'c3 a9: two bytes.' },
      { q: 'How many bytes does € (U+20AC) take in UTF-8?', a: 3, why: 'e2 82 ac: three bytes.' },
      { q: 'A font has 500 glyphs. What is the highest glyph ID?', a: 499, why: 'IDs count from 0, so the last is 500 − 1 = 499.' },
      { q: 'Lato has 3,023 glyphs and 867 have no codepoint. How many can be reached straight from a codepoint?', a: 2156, why: '3023 − 867 = 2156.' }
    ],
    '9': [
      { q: 'Latin Extended-A runs from U+0100 to U+017F. How many codepoints is that?', a: 128, why: '0x17F − 0x100 + 1 = 383 − 256 + 1 = 128.' },
      { q: 'Lato maps 127 of the 135 assigned Greek and Coptic characters. How many are missing?', a: 8, why: '135 − 127 = 8.' },
      { q: 'Lato\u2019s Windows subtable has 2,164 entries and the old Mac one has 223. How many more does Windows have?', a: 1941, why: '2164 − 223 = 1941.' },
      { q: 'A font has no mapping for अ and no fallback is used. Which glyph ID is drawn?', a: 0, why: 'Glyph 0, .notdef, the empty box.' },
      { q: 'What is the highest codepoint a format 4 subtable can hold, in decimal? (U+FFFF)', a: 65535, why: '0xFFFF = 65535. Beyond that needs format 12.' }
    ],
    '5': [
      { q: 'A TrueType-outline font has 250 glyphs. How many offsets are in loca?', a: 251, why: 'One per glyph plus one extra at the end: 250 + 1.' },
      { q: 'loca entry 7 is 900 and entry 8 is 960. How many bytes long is glyph 7?', a: 60, why: '960 − 900 = 60.' },
      { q: 'A space has no outline. Its loca entry 3 is 500. What is entry 4?', a: 500, why: 'With no outline, the two entries are the same, so the length is zero.' },
      { q: 'A font has no glyph for a character. Which glyph ID does cmap give?', a: 0, why: 'Glyph 0, called .notdef.' },
      { q: 'numberOfHMetrics is 3, with advances 500, 600 and 550 for glyphs 0 to 2. What is the advance of glyph 4?', a: 550, why: 'The last advance applies to all the remaining glyphs.' },
      { q: 'What usWeightClass number stands for Bold?', a: 700, why: 'Regular is 400 and Bold is 700.' }
    ],
    'o': [
      { q: 'A font has 1,000 UPM and is shown at 30 px. A point has x = 500. How many pixels from the origin is it?', a: 15, why: '500 × 30 ÷ 1000 = 15 px.' },
      { q: 'A font has 2,048 UPM and is shown at 32 px. How many font units fit in one pixel?', a: 64, why: '2048 ÷ 32 = 64 units per pixel.' },
      { q: 'A glyph has an advance of 600 units in a 1,000 UPM font shown at 40 px. How many pixels does the cursor move?', a: 24, why: '600 × 40 ÷ 1000 = 24 px.' },
      { q: 'A glyph has an advance of 500. Its ink ends at x = 470. What is the right side bearing?', a: 30, why: 'RSB = advance − ink right edge = 500 − 470 = 30.' },
      { q: 'A shape’s ink runs from y = −190 up to y = 810. How tall is the ink, in font units?', a: 1000, why: 'Height = 810 − (−190) = 1000.' }
    ],
    '0': [
      { q: 'How many squares across is your sheet?', a: 10, why: 'The em square is 10 squares across and 10 up.' },
      { q: 'How many squares is the baseline above the bottom edge of the sheet?', a: 2, why: 'You counted 2 squares up from the bottom edge.' },
      { q: 'How many squares above the baseline is the x-height line?', a: 5, why: 'x-height is 5 squares above the baseline.' },
      { q: 'How many squares above the baseline is the cap height line?', a: 7, why: 'Cap height is 7 squares above the baseline.' }
    ],
    '2': [
      { q: 'A glyph’s ink spans x = 120 to x = 560. How wide is its ink box, in units?', a: 440, why: 'Ink width = xMax − xMin = 560 − 120 = 440.' },
      { q: 'A glyph’s ink runs from y = 0 up to y = 700. How tall is its ink box?', a: 700, why: 'Ink height = yMax − yMin = 700 − 0 = 700.' },
      { q: 'A glyph has an advance of 700 and its ink ends at x = 600. What is the right side bearing?', a: 100, why: 'RSB = advance − xMax = 700 − 600 = 100.' },
      { q: 'A glyph has an advance of 500, a left side bearing of 40 and an ink width of 400. What is the right side bearing?', a: 60, why: 'The three parts add to the advance: 500 − 40 − 400 = 60.' },
      { skip: 'Hint: the two gaps sit side by side. Add them.', q: 'Glyph A is followed by glyph B. A has a right side bearing of 60 and B has a left side bearing of 40. How many units of empty space sit between their ink?', a: 100, why: '60 + 40 = 100. Spacing is about getting gaps like this even.' },
      { skip: 'Hint: units × size ÷ UPM.', q: 'A 1,000 UPM font is shown at 40 px. A glyph’s advance is 600 units. How many pixels does the cursor move?', a: 24, why: '600 × 40 ÷ 1000 = 24 px. The next lesson covers this.' }
    ],
    '1': [
      { q: 'On a 1,000 UPM grid, a point has x = 250. What fraction of the way across the em square is it? Give a decimal.', a: 0.25, why: '250 ÷ 1000 = 0.25, a quarter of the way across.' },
      { skip: 'Hint: the spot is a quarter of the way across, so take a quarter of 2,048.', q: 'The same spot on a 2,048 UPM grid has what x value?', a: 512, why: 'A quarter of 2,048 is 512. A finer grid needs bigger numbers for the same spot.' },
      { q: 'A point is 3 squares above the baseline. One square is 100 units. What is y?', a: 300, why: '3 × 100 = 300.' },
      { q: 'A point is 1 square below the baseline. One square is 100 units. What is y?', a: -100, why: 'Below the baseline y is negative: −1 × 100 = −100.' },
      { q: 'The x-height is 500 and the cap height is 700. How many units taller is a capital than a lowercase x?', a: 200, why: '700 − 500 = 200 units.' },
      { skip: 'Hint: half of 2,048.', q: 'A shape is exactly half the height of the em square. On a 2,048 UPM grid, how many units tall is it?', a: 1024, why: 'Half of 2,048 is 1,024.' }
    ]
  };
  function paintQuiz(form) {
    var k = form.dataset.quiz, Q = QUIZ_SETS[k], r = S.quizzes[k].results, msg = form.querySelector('.quiz-msg');
    Q.forEach(function (q, i) {
      var li = document.getElementById('q' + k + '_' + i), fb = document.getElementById('qf' + k + '_' + i);
      if (!r) { li.className = ''; fb.textContent = ''; return; }
      li.className = r[i] ? 'ok' : 'bad';
      fb.textContent = (r[i] ? 'Correct. ' : 'Not quite. ') + q.why;
    });
    msg.textContent = r ? 'Score: ' + r.filter(Boolean).length + ' of ' + Q.length + ' · attempt ' + S.quizzes[k].attempts : '';
  }
  function initQuizzes() {
    document.querySelectorAll('.quizf').forEach(function (form) {
      var k = form.dataset.quiz, Q = QUIZ_SETS[k], ol = form.querySelector('.qs'), msg = form.querySelector('.quiz-msg');
      ol.innerHTML = '';
      if (S.quizzes[k].results && S.quizzes[k].results.length !== Q.length) { S.quizzes[k].results = null; S.lessons[k].assessed = false; }
      Q.forEach(function (q, i) {
        var li = document.createElement('li'); li.id = 'q' + k + '_' + i;
        li.innerHTML = '<label for="qa' + k + '_' + i + '">' + (q.skip ? '<span class="skiptag">Skip ahead</span> ' : '') + q.q + '</label>' + (q.skip ? '<p class="hint">' + q.skip + '</p>' : '') + '<div class="fields"><input id="qa' + k + '_' + i + '" type="number" inputmode="decimal" step="any" aria-describedby="qf' + k + '_' + i + '"></div><p class="fb" id="qf' + k + '_' + i + '"></p>';
        ol.appendChild(li);
        var inp = li.querySelector('input'), a = S.quizzes[k].answers[i];
        inp.value = a !== undefined ? a : '';
        inp.addEventListener('input', function () { S.quizzes[k].answers[i] = inp.value; save(); });
      });
      paintQuiz(form);
      if (form.dataset.bound) return; form.dataset.bound = '1';
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var A = S.quizzes[k].answers;
        if (Q.some(function (q, i) { return A[i] === undefined || A[i] === ''; })) { msg.textContent = 'Answer all ' + Q.length + ' questions, then submit.'; return; }
        S.quizzes[k].results = Q.map(function (q, i) { return Math.abs(num(A[i]) - q.a) < 0.005; });
        S.quizzes[k].attempts++; S.lessons[k].assessed = true;
        paintQuiz(form); save(); updateOutlineMini();
      });
      form.querySelector('.quiz-reset').addEventListener('click', function () {
        S.quizzes[k].answers = {}; S.quizzes[k].results = null;
        Q.forEach(function (q, i) { document.getElementById('qa' + k + '_' + i).value = ''; });
        paintQuiz(form); save();
      });
    });
  }

  /* ---------- Notes, paper ticks, complete ---------- */
  function paintComplete(b) {
    var k = b.dataset.complete, c = S.lessons[k].complete, sec = k === '0';
    b.setAttribute('aria-pressed', c);
    b.textContent = c ? (sec ? 'Section complete. Undo' : 'Lesson complete. Undo') : (sec ? 'Mark this section complete' : 'Mark lesson complete');
  }
  function moveBoxNotes() {
    ['0', '1', '2', '3'].forEach(function (k) {
      var t = (S.notes[k] || '').trim(); if (!t) return;
      S.annot.push({ id: 'm' + k + '-' + Date.now(), lesson: k, sec: 0, quote: '', text: t, tag: 'Idea', at: new Date().toISOString() });
      S.notes[k] = ''; save();
    });
  }
  function initNotes() {
    moveBoxNotes();
    document.querySelectorAll('.lnotes').forEach(function (t) {
      var k = t.dataset.notes; t.value = S.notes[k] || '';
      if (t.dataset.bound) return; t.dataset.bound = '1';
      t.addEventListener('input', function () { S.notes[k] = t.value; save(); });
    });
    document.querySelectorAll('.lcomplete').forEach(function (b) {
      paintComplete(b);
      if (b.dataset.bound) return; b.dataset.bound = '1';
      b.addEventListener('click', function () { var k = b.dataset.complete; S.lessons[k].complete = !S.lessons[k].complete; paintComplete(b); save(); updateOutlineMini(); });
    });
  }
  function initPaper() {
    document.querySelectorAll('input.paper').forEach(function (cb) {
      var k = cb.closest('article.lsn').dataset.lesson, p = cb.dataset.p;
      cb.checked = S.lessons[k].paper.indexOf(p) >= 0;
      if (cb.dataset.bound) return; cb.dataset.bound = '1';
      cb.addEventListener('change', function () {
        var arr = S.lessons[k].paper, i = arr.indexOf(p);
        if (cb.checked && i < 0) arr.push(p); else if (!cb.checked && i >= 0) arr.splice(i, 1);
        save(); updateOutlineMini();
      });
    });
  }

  /* ---------- Outline, breadcrumb, read tracking, scroll memory ---------- */
  var observer = null, curKey = '0';
  function curArticle() { return document.querySelector('article.lsn[data-lesson="' + curKey + '"]'); }
  function buildOutline() {
    var C = LSN[curKey], ol = document.getElementById('outline');
    ol.innerHTML = C.sections.map(function (s, i) { return '<li><a href="#" data-o="' + (i + 1) + '"><b>' + String(i + 1).padStart(2, '0') + '</b>' + s + '</a></li>'; }).join('');
  }
  function initOutlineEvents() {
    var smooth = function () { return matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'; };
    document.getElementById('outline').addEventListener('click', function (e) {
      var a = e.target.closest('a'); if (!a) return;
      e.preventDefault();
      var t = curArticle().querySelector('[data-sec="' + a.dataset.o + '"]'); if (t) t.scrollIntoView({ behavior: smooth() });
    });
    // in-article links (#s3, #s4 ...) in the original draft scroll without changing the route
    document.getElementById('lessonBody').addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="#s"]'); if (!a) return;
      e.preventDefault();
      document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: smooth() });
    });
  }
  function setCurrent(n) {
    curStepN = n; if (typeof updateSide === 'function') updateSide();
    document.querySelectorAll('#outline a').forEach(function (a) { a.setAttribute('aria-current', a.dataset.o === String(n) ? 'true' : 'false'); });
    var C = LSN[curKey], parts = ['<b>' + C.crumb + '</b>'];
    if (/^Lesson /.test(C.label || '')) parts.push('<span>' + C.label + '</span>');
    parts.push('<span class="cur">' + (curKey === 'o' ? 'Section ' : 'Step ') + n + ' of ' + C.sections.length + ' · ' + C.sections[n - 1] + '</span>');
    document.getElementById('crumb').innerHTML = parts.join('<span class="sep">›</span>');
  }
  function updateOutlineMini() {
    var st = stages(curKey);
    document.getElementById('miniProgress').innerHTML = STAGE_KEYS.map(function (k, i) { return '<div class="' + (st[k] ? 'done' : '') + '"><span>' + STAGE_NAMES[i] + '</span><span>' + (st[k] ? 'Yes' : '–') + '</span></div>'; }).join('');
    var got = STAGE_NAMES.filter(function (n, i) { return st[STAGE_KEYS[i]]; });
    var art = curArticle(), m = art && art.querySelector('.meta-stages');
    updateSide();
    if (m) m.textContent = 'Progress: ' + (got.length ? got.join(', ') : 'Not started') + ' · ' + got.length + ' of 4 stages';
  }
  var KNOWN = {
    '2': [
      ['Ink bounds', 'The smallest box around the drawn shape: xMin, xMax, yMin, yMax.', function (L) { return L.paper.indexOf('p1') >= 0; }],
      ['Advance', 'The jump from one origin to the next. Next origin = this origin + advance.', function (L) { return L.paper.indexOf('p2') >= 0; }],
      ['Side bearings', 'LSB + ink width + RSB = advance.', function (L) { return L.paper.indexOf('p3') >= 0; }],
      ['Check it', 'LSB = xMin. RSB = advance \u2212 xMax.', function (L) { return !!L.exOk; }]
    ],
    '0': [
      ['What you need', 'Graph paper, a pencil and a ruler.', function (L) { return L.read.indexOf(1) >= 0; }],
      ['Draw the sheet', 'Em square: 10 squares across, 10 up.', function (L) { return L.paper.indexOf('p2') >= 0; }],
      ['Baseline and origin', 'Baseline 2 squares up. Origin where it meets the left edge.', function (L) { return L.paper.indexOf('p3') >= 0; }],
      ['Height lines', 'x-height 5, cap height 7, ascender 7½, descender 2 below.', function (L) { return L.paper.indexOf('p4') >= 0; }],
      ['Check it', 'Four sheet questions answered.', function (L) { return !!L.assessed; }]
    ],
    '1': [
      ['Glyph', 'A glyph is one drawn shape. A character is the idea.', function (L) { return L.read.indexOf(1) >= 0; }],
      ['Em square and UPM', 'UPM counts the steps across the em square. Finer steps, bigger numbers.', function (L) { return L.paper.indexOf('p2') >= 0; }],
      ['Origin and coordinates', 'Origin is (0, 0). x across, then y up.', function (L) { return L.paper.indexOf('p3') >= 0; }],
      ['The five lines', 'Baseline 0, x-height 500, cap 700, ascender 750, descender −200.', function (L) { return L.paper.indexOf('p4') >= 0; }],
      ['Check it', 'One square is 100 units, so divide by 100.', function (L) { return !!L.exOk; }]
    ]
  };
  function knownHtml(k) {
    var L = S.lessons[k];
    return KNOWN[k].map(function (r, i) {
      var d = r[2](L);
      return '<li class="' + (d ? 'done' : '') + '"><b>' + (d ? '✓' : String(i + 1).padStart(2, '0')) + '</b><span>' + (d ? '<i>' + r[0] + '</i> ' + r[1] : r[0]) + '</span></li>';
    }).join('');
  }
  var sideKey = null, curStepN = 1;
  function partsFor() { return curStepN <= 1 ? 'ink' : (curStepN === 2 ? 'ink adv' : 'all'); }
  /* ---------- What you've learned: each lesson's "You now know" list, shown beside the lesson ---------- */
  function nowKnowItems(k) {
    var art = document.querySelector('article.lsn[data-lesson="' + k + '"]'), out = [];
    if (!art) return out;
    art.querySelectorAll('.blk').forEach(function (b) {
      var l = b.querySelector('.lbl');
      if (l && /^You now know/.test(l.textContent)) b.querySelectorAll('li').forEach(function (li) { out.push(li.innerHTML); });
    });
    return out;
  }
  function prevLessonKey(k) {
    for (var i = Number(k) - 1; i >= 1; i--) if (document.querySelector('article.lsn[data-lesson="' + i + '"]')) return String(i);
    return null;
  }
  function learnedList(items) { return '<ul class="known learned">' + items.map(function (x) { return '<li><b>·</b><span>' + x + '</span></li>'; }).join('') + '</ul>'; }
  function learnedHtml(k) {
    var cur = nowKnowItems(k), p = prevLessonKey(k), prev = p ? nowKnowItems(p) : [], h = '';
    if (cur.length) h += '<p class="small muted">By the end of this lesson</p>' + learnedList(cur);
    if (prev.length) h += '<p class="small muted">From ' + LSN[p].short + '</p>' + learnedList(prev);
    return h;
  }
  var UI_KEY = 'fd:ui';
  function uiRec() { try { return JSON.parse(localStorage.getItem(UI_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function setUi(k, v) { var r = uiRec(); r[k] = v; try { localStorage.setItem(UI_KEY, JSON.stringify(r)); } catch (e) {} }
  var learnedKey = null;
  function updateLearned(has) {
    if (learnedKey === curKey) return;
    learnedKey = curKey;
    var h = learnedHtml(curKey), sk = document.getElementById('sideKnown');
    document.getElementById('sideKnownBody').innerHTML = h;
    document.getElementById('learnedDlg').innerHTML = h ? '<p class="lbl">What you’ve learned</p>' + h : '';
    sk.hidden = !h; sk.open = uiRec().learnedOpen !== false;
    document.getElementById('sheetDlg').classList.toggle('no-sheet', !has);
    document.getElementById('dlgTitle').textContent = has ? 'Your sheet' : 'What you’ve learned';
    var pill = document.getElementById('sheetPill');
    pill.textContent = has ? 'Your sheet' : 'What you’ve learned';
    pill.hidden = !has && !h;
  }
  function updateSide() {
    var has = !!KNOWN[curKey], box = document.getElementById('sideSheet');
    updateLearned(has);
    box.hidden = !has;
    if (!has) return;
    var sk = curKey + (curKey === '2' ? partsFor() : ''); if (sideKey !== sk) { var ms = document.querySelector('#sideFig svg'); if (curKey === '2') { figH(ms, partsFor(), { fs: 15 }); ms.setAttribute('viewBox', '0 0 440 300'); } else { ms.setAttribute('viewBox', '0 0 372 290'); figMini(ms, curKey === '1'); } sideKey = sk; }
    var h = knownHtml(curKey);
    document.getElementById('knownDlg').innerHTML = h;
  }
  function initSide() {
    var dlg = document.getElementById('sheetDlg');
    document.getElementById('sideKnown').addEventListener('toggle', function (e) { setUi('learnedOpen', e.target.open); });
    function open() {
      if (!KNOWN[curKey]) {} else if (curKey === '2') figH(dlg.querySelector('.dlg-fig svg'), partsFor()); else figSheet(dlg.querySelector('.dlg-fig svg'), 3, { units: curKey === '1' });
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    }
    document.getElementById('sideFig').addEventListener('click', open);
    document.getElementById('knownLink').addEventListener('click', open);
    document.getElementById('sheetPill').addEventListener('click', open);
    document.getElementById('dlgClose').addEventListener('click', function () { dlg.close ? dlg.close() : dlg.removeAttribute('open'); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg && dlg.close) dlg.close(); });
  }
  function startObserving() {
    stopObserving();
    var art = curArticle(), C = LSN[curKey], N = C.sections.length, secs = art.querySelectorAll('[data-sec]');
    var vis = {};
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var n = +en.target.dataset.sec, L = S.lessons[curKey];
        vis[n] = en.isIntersecting;
        if (en.isIntersecting && L.read.indexOf(n) < 0 && n <= C.readMin) {
          L.read.push(n); save(); updateOutlineMini();
        }
      });
      var cur = 1;
      for (var n = 1; n <= N; n++) if (vis[n]) { cur = n; break; }
      setCurrent(cur);
    }, { rootMargin: '-110px 0px -45% 0px', threshold: 0 });
    secs.forEach(function (s) { observer.observe(s); });
  }
  function stopObserving() { if (observer) observer.disconnect(); observer = null; }
  var scrollT;
  window.addEventListener('scroll', function () {
    if (route() !== 'lesson') return;
    clearTimeout(scrollT);
    scrollT = setTimeout(function () {
      S.scroll[curKey] = Math.round(window.scrollY);
      var sec = curArticle().querySelector('[data-sec="' + curStepN + '"]');
      S.spot = S.spot || {};
      S.spot[curKey] = { sec: curStepN, dy: sec ? Math.round(window.scrollY - (sec.getBoundingClientRect().top + window.scrollY)) : 0 };
      save();
    }, 400);
  }, { passive: true });

  /* ---------- Go to my spot ---------- */
  function restoreSpot() {
    var sp = S.spot && S.spot[curKey], sec = sp && curArticle().querySelector('[data-sec="' + sp.sec + '"]');
    if (!sec) { window.scrollTo(0, S.scroll[curKey] || 0); return; }
    var go = function () { window.scrollTo(0, Math.max(0, sec.getBoundingClientRect().top + window.scrollY + Math.max(0, sp.dy || 0))); };
    go(); requestAnimationFrame(go);
    if (sp.sec > 1 || sp.dy > 300) spotToast(sp.sec);
  }
  function spotToast(n) {
    var old = document.getElementById('spotToast'); if (old) old.remove();
    var t = document.createElement('div'); t.id = 'spotToast'; t.className = 'spot-toast'; t.setAttribute('role', 'status');
    t.innerHTML = '<span>Back where you left off · ' + String(n).padStart(2, '0') + ' ' + LSN[curKey].sections[n - 1] + '</span><button type="button" class="linkbtn">Start from the top</button>';
    t.querySelector('button').addEventListener('click', function () { window.scrollTo(0, 0); t.remove(); });
    document.body.appendChild(t);
    setTimeout(function () { t.remove(); }, 6000);
  }
  window.addEventListener('hashchange', function () { var t = document.getElementById('spotToast'); if (t) t.remove(); });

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
          if (!d || (d.v !== 1 && d.v !== 2) || !d.lessons) throw new Error('bad');
          S = merge(defaults(), migrate(d)); save(); msg.textContent = 'Backup restored.';
          renderDashboard(); initLabValues();
        } catch (err) { msg.textContent = 'That file is not a valid backup. Nothing was changed.'; }
      };
      r.readAsText(f); e.target.value = '';
    });
  }
  /* ---------- Sync across devices (optional; needs a sync code) ---------- */
  var SYNC_KEY = 'fd:sync';
  var SYNC_API = location.protocol === 'https:' ? '/api/progress' : 'https://font-development.vercel.app/api/progress';
  var syncTimer = null;
  function syncRec() { try { return JSON.parse(localStorage.getItem(SYNC_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function syncCode() { var r = syncRec(); return (r.code && r.on !== false) ? r.code : ''; }
  function setSyncCode(c) { try { localStorage.setItem(SYNC_KEY, JSON.stringify({ code: c || syncRec().code || '', on: !!c })); } catch (e) {} }
  function newSyncCode() {
    var abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = new Uint8Array(16), out = [];
    crypto.getRandomValues(b);
    for (var i = 0; i < 16; i++) { out.push(abc[b[i] % abc.length]); if (i % 4 === 3 && i < 15) out.push('-'); }
    return out.join('');
  }
  function syncStatus(t) { var el = document.getElementById('syncMsg'); if (el) el.textContent = t; }
  function syncPush() {
    var code = syncCode(); if (!code) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () {
      fetch(SYNC_API + '?code=' + code, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ state: S, savedAt: S.savedAt || Date.now() }) })
        .then(function (r) { syncStatus(r.ok ? 'Synced ' + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Sync failed; will retry on the next change.'); })
        .catch(function () { syncStatus('Offline: changes are saved here and will sync later.'); });
    }, 1500);
  }
  /* Newest copy wins. With takeRemote, a device joining a code adopts the online copy. */
  function syncPull(takeRemote) {
    var code = syncCode(); if (!code) return Promise.resolve();
    return fetch(SYNC_API + '?code=' + code, { cache: 'no-store' }).then(function (r) {
      if (r.status === 404) { syncPush(); return; }
      if (!r.ok) throw new Error('http');
      return r.json().then(function (d) {
        if (takeRemote || (d.savedAt || 0) > (S.savedAt || 0)) {
          S = merge(defaults(), migrate(d.state)); S.savedAt = d.savedAt;
          try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
          renderDashboard(); initLabValues();
          syncStatus('Up to date with your other devices.');
        } else if ((S.savedAt || 0) > (d.savedAt || 0)) { syncPush(); }
        else syncStatus('Up to date with your other devices.');
      });
    }).catch(function () { syncStatus('Offline: sync will resume when you are back online.'); });
  }
  function syncLink(code) { return 'https://font-development.vercel.app/#sync=' + code; }
  /* Opening a #sync=CODE link joins this device, then returns to the dashboard. */
  function joinFromLink() {
    var m = /^#sync=([A-Za-z0-9]{4}(?:-[A-Za-z0-9]{4}){3})$/.exec(location.hash);
    if (!m) return false;
    var c = m[1].toUpperCase();
    history.replaceState(null, '', '#dashboard');
    if (syncCode() === c) { syncStatus('This device is already linked.'); return true; }
    try { localStorage.setItem(KEY + ':before-sync', JSON.stringify(S)); } catch (err) {}
    setSyncCode(c); renderSyncUi(); syncStatus('Linking this device…'); syncPull(true);
    setTimeout(function () { var el = document.getElementById('sync'); if (el) el.scrollIntoView({ block: 'center' }); }, 300);
    return true;
  }
  function renderSyncUi() {
    var code = syncCode(), t = document.getElementById('syncToggle');
    t.setAttribute('aria-checked', code ? 'true' : 'false');
    document.getElementById('syncState').textContent = code ? 'On' : 'Off';
    document.getElementById('syncOff').hidden = !!code;
    document.getElementById('syncOn').hidden = !code;
    document.getElementById('syncCodeShow').textContent = code;
    var link = document.getElementById('syncLink'); if (link) link.textContent = code ? syncLink(code) : '';
  }
  function initSync() {
    if (!document.getElementById('syncOn')) return;
    document.getElementById('syncToggle').addEventListener('click', function () {
      if (syncCode()) { setSyncCode(''); renderSyncUi(); syncStatus('Sync is off on this device. Your progress stays here.'); return; }
      var c = syncRec().code || newSyncCode();
      setSyncCode(c); renderSyncUi(); syncStatus('Sync is on. Now send the link to your other devices.'); syncPull(false);
    });
    document.getElementById('syncJoin').addEventListener('submit', function (e) {
      e.preventDefault();
      var c = document.getElementById('syncInput').value.trim().toUpperCase().replace(/\s+/g, '');
      if (!/^[A-Z0-9]{4}(-[A-Z0-9]{4}){3}$/.test(c)) { syncStatus('That code doesn’t look right. It has 4 groups of 4 characters.'); return; }
      try { localStorage.setItem(KEY + ':before-sync', JSON.stringify(S)); } catch (err) {}
      setSyncCode(c); renderSyncUi(); syncStatus('Connecting…'); syncPull(true);
    });
    document.getElementById('syncShare').addEventListener('click', function () {
      var url = syncLink(syncCode());
      if (navigator.share && matchMedia('(pointer: coarse)').matches) { navigator.share({ title: 'Link Font Development', url: url }).catch(function () {}); return; }
      (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(function () { syncStatus('Link copied. Paste it into Messages or Notes, then open it on your other devices.'); },
        function () { syncStatus('Copy this link: ' + url); });
    });
    renderSyncUi();
    if (!joinFromLink() && syncCode()) syncPull(false);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) syncPull(false); });
  }

  function initLabValues() {
    ['size:fSize', 'upm:fUpm', 'x:fX', 'y:fY', 'base:fBase'].forEach(function (p) { var a = p.split(':'); document.getElementById(a[1]).value = S.lab[a[0]]; });
    if (lessonReady) { applyLayers(); drawLetter(); }
    initNotes(); initPaper(); initExercises(); initQuizzes(); updateOutlineMini();
  }

  /* ---------- Reference page ---------- */
  var TERMS = {
    upm: { t: 'UPM', s: 'a1s2', l: '1', d: 'The number of grid units across the glyph square. Common values are 1,000 and 2,048.' },
    origin: { t: 'Origin', s: 'a1s3', l: '1', d: 'The point (0, 0), where the baseline meets the left edge of the glyph.' },
    baseline: { t: 'Baseline', s: 'a1s4', l: '1', d: 'The line letters sit on. It is y = 0; points above are positive, below are negative.' },
    xh: { t: 'x-height', s: 'a1s4', l: '1', d: 'The height of a lowercase letter like “o” or “x”.' },
    cap: { t: 'Cap height', s: 'a1s4', l: '1', d: 'The height of a capital letter like “H”.' },
    adv: { t: 'Advance', s: 's2', l: 'o', d: 'How far the cursor moves forward after the glyph. It is wider than the ink so letters do not touch.' },
    lsb: { t: 'Left side bearing', n: 'LSB', s: 's2', l: 'o', d: 'The empty space between the origin and the left edge of the ink.' },
    rsb: { t: 'Right side bearing', n: 'RSB', s: 's2', l: 'o', d: 'The empty space between the right edge of the ink and the end of the advance.' },
    ink: { t: 'Ink bounds', s: 's2', l: 'o', d: 'The smallest box that fits around the drawn shape.' },
    pt: { t: 'On-curve point', s: 's3', l: 'o', d: 'A point the outline passes through. On round letters these sit at the extremes.' },
    handle: { t: 'Handle', s: 's3', l: 'o', d: 'A control that sets how a curve bends as it leaves a point. About 55% of the radius for a circle-like curve.' },
    over: { t: 'Overshoot', s: 's3', l: 'o', d: 'How far a round shape goes past a flat line so it does not look too small.' }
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
    ref.detail.innerHTML = '<p class="lbl">Term</p><p><strong>' + T.t + '</strong>. ' + T.d + '</p><p class="muted small">Connections: ' + links.join(' · ') + '</p><p><a href="#lesson-' + T.l + '" data-jump="' + T.s + '">Open in the lesson ↗</a></p>';
    if (REF_KEYS[id]) ref.detail.appendChild(termFig(REF_KEYS[id], T.t));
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
  function enlargeFig(make, title) {
    var dlg = document.createElement('dialog'); dlg.className = 'fig-dlg'; dlg.setAttribute('aria-label', title);
    dlg.innerHTML = '<div><b>' + title + '</b><button type="button">Close</button></div>';
    dlg.appendChild(make());
    dlg.querySelector('button').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () { dlg.remove(); });
    document.body.appendChild(dlg); dlg.showModal();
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
      var zb = document.createElement('button'); zb.type = 'button'; zb.className = 'fig-zoom'; zb.setAttribute('aria-label', 'Enlarge diagram: ' + d[1]);
      zb.appendChild(d[0]()); zb.insertAdjacentHTML('beforeend', '<span>Click to enlarge</span>');
      zb.addEventListener('click', function () { enlargeFig(d[0], d[1]); }); f.appendChild(zb);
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
    ref.ready = true; initMap(); renderFigs();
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
    LKEYS.forEach(function (k) {
      document.querySelectorAll('article.lsn[data-lesson="' + k + '"] [data-sec] > h2 .num').forEach(function (n, i) {
        if (n.nextElementSibling && n.nextElementSibling.classList.contains('ic')) return;
        n.insertAdjacentHTML('afterend', icon(LSN[k].icons[i]));
      });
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
    if (o && o.fill) t.style.fill = o.fill;
    if (o && o.size) t.style.fontSize = o.size + 'px';
    svg.appendChild(t); return t;
  }
  /* graph-paper sheet used by Getting started and Lesson 01: 10 x 10 squares, baseline 2 squares up */
  var SHEET = { sz: 240, ox: 30, oy: 30 };
  function fmtN(n) { return n < 0 ? '\u2212' + (-n) : String(n); }
  function gridLines(svg, n, op) {
    if (op <= 0.001) return;
    var g = SHEET, grp = el('g', { opacity: op });
    for (var i = 1; i < n; i++) {
      var p = i / n * g.sz;
      grp.appendChild(el('line', { x1: g.ox + p, y1: g.oy, x2: g.ox + p, y2: g.oy + g.sz, stroke: '#d4d4d4', 'stroke-width': .8 }));
      grp.appendChild(el('line', { x1: g.ox, y1: g.oy + p, x2: g.ox + g.sz, y2: g.oy + p, stroke: '#d4d4d4', 'stroke-width': .8 }));
    }
    svg.appendChild(grp);
  }
  function sheetPage(svg) { var g = SHEET; svg.appendChild(el('rect', { x: g.ox, y: g.oy, width: g.sz, height: g.sz, fill: '#fff' })); }
  function sheetOutline(svg) { var g = SHEET; svg.appendChild(el('rect', { x: g.ox, y: g.oy, width: g.sz, height: g.sz, fill: 'none', stroke: '#111', 'stroke-width': 2.5 })); }
  var COL = { base: '#d4291d', origin: '#111', pt: '#1a56db', xh: '#7a7a7a', cap: '#555', asc: '#2b2b2b', desc: '#a0a0a0', ink: '#0f766e', adv: '#b45309', bear: '#7c3aed' };
  function sheetBaseLine(svg) {
    var g = SHEET, by = g.oy + g.sz * 0.8;
    svg.appendChild(el('line', { x1: g.ox, y1: by, x2: g.ox + g.sz, y2: by, stroke: COL.base, 'stroke-width': 2 }));
  }
  function sheetOrigin(svg) {
    var g = SHEET, by = g.oy + g.sz * 0.8;
    svg.appendChild(el('circle', { cx: g.ox, cy: by, r: 8, fill: '#fff', stroke: COL.origin, 'stroke-width': 1.5 }));
    svg.appendChild(el('circle', { cx: g.ox, cy: by, r: 3.5, fill: COL.origin }));
  }
  function sheetBase(svg) { sheetBaseLine(svg); sheetOrigin(svg); }
  function zone(svg, x, y, w, h, col) {
    svg.appendChild(el('rect', { x: x, y: y, width: w, height: h, fill: col, 'fill-opacity': 0.16, stroke: col, 'stroke-opacity': 0.75, 'stroke-width': 1, 'stroke-dasharray': '3 2' }));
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
  function initAnims() {
    document.querySelectorAll('.anim').forEach(setupAnim);
    document.querySelectorAll('.stepper').forEach(setupStepper);
    document.querySelectorAll('.plot').forEach(setupPlot);
  }

  /* ---------- Step-through figures: nothing plays by itself, and every reveal stays ---------- */
  var STEPS = {
    grid: {
      n: 2, labels: ['Show the dot', 'Cut every square in half'],
      caps: ['Blank em square, 10 squares across', 'Dot at x = 3, y = 5', 'Squares cut in half: the same dot is x = 6, y = 10'],
      render: function (svg, i) {
        clear(svg);
        var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8;
        sheetPage(svg); gridLines(svg, 10, i >= 2 ? 0 : 1); if (i >= 2) gridLines(svg, 20, 1);
        sheetOutline(svg); sheetBaseLine(svg);
        var dx = g.ox + 3 * c, dy = by - 5 * c;
        if (i >= 1) {
          svg.appendChild(el('line', { x1: g.ox, y1: dy, x2: dx, y2: dy, stroke: COL.pt, 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
          svg.appendChild(el('line', { x1: dx, y1: dy, x2: dx, y2: by, stroke: COL.pt, 'stroke-width': 2, 'stroke-dasharray': '4 3' }));
        }
        sheetOrigin(svg);
        if (i >= 1) svg.appendChild(el('circle', { cx: dx, cy: dy, r: 7, fill: COL.pt }));
        T(svg, g.ox, g.oy - 10, 'em square', { size: 13, fill: '#111' });
        T(svg, 300, 56, '10 squares across the sheet', { size: 14, fill: '#111' });
        if (i >= 1) { T(svg, 300, 98, 'Count across, then up:', { size: 13 }); T(svg, 300, 124, 'x = 3,  y = 5', { cls: 'svgmono' }); }
        if (i >= 2) {
          T(svg, 300, 168, 'Cut every square in half:', { size: 13 }); T(svg, 300, 188, '20 squares across', { size: 14, fill: '#111' });
          T(svg, 300, 214, 'x = 6,  y = 10', { cls: 'svgmono' });
          T(svg, 300, 252, 'Same spot. Finer squares,', { size: 13, fill: '#111' }); T(svg, 300, 270, 'bigger numbers.', { size: 13, fill: '#111' });
        }
      }
    }
  };
  function setupStepper(fig) {
    var A = STEPS[fig.dataset.stepper], svg = fig.querySelector('svg'), back = fig.querySelector('.st-back'), next = fig.querySelector('.st-next'), cap = fig.querySelector('.anim-cap'), i = 0;
    function draw() {
      A.render(svg, i); cap.textContent = A.caps[i];
      back.disabled = i === 0; next.disabled = i >= A.n; next.textContent = i < A.n ? A.labels[i] : 'All shown';
    }
    next.addEventListener('click', function () { if (i < A.n) { i++; draw(); } });
    back.addEventListener('click', function () { if (i > 0) { i--; draw(); } });
    draw();
  }

  /* ---------- Click-to-plot: estimate a point, then check it ---------- */
  function setupPlot(fig) {
    var svg = fig.querySelector('svg'), rows = fig.querySelector('.plot-rows'), msg = fig.querySelector('.plot-msg');
    var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8;
    var TG = [[3, 5], [6, 2], [2, -1]], pos = [null, null, null], shown = [false, false, false], act = 0;
    var gPaths, gDots, hit, rowEls = [];
    function sx(x) { return g.ox + x * c; }
    function sy(y) { return by - y * c; }
    function pair(p) { return '(' + p[0] + ', ' + fmtN(p[1]) + ')'; }
    function ansText(p) { return 'Across ' + p[0] + ', then ' + (p[1] >= 0 ? 'up ' + p[1] : 'down ' + (-p[1]) + ', which is y = ' + fmtN(p[1])) + '.'; }
    function build() {
      clear(svg); sheetPage(svg); gridLines(svg, 10, 1); sheetOutline(svg); sheetBaseLine(svg);
      gPaths = el('g'); svg.appendChild(gPaths); sheetOrigin(svg);
      T(svg, g.ox, g.oy - 10, 'em square', { size: 13, fill: '#111' });
      T(svg, 300, 60, 'x: across →', { size: 13, fill: '#111' });
      T(svg, 300, 82, 'y: up ↑', { size: 13, fill: '#111' });
      T(svg, 300, 130, 'Click a corner of a', { size: 12 }); T(svg, 300, 147, 'square to place the', { size: 12 }); T(svg, 300, 164, 'selected dot.', { size: 12 });
      gDots = el('g'); svg.appendChild(gDots);
      hit = el('rect', { x: g.ox - 12, y: g.oy - 12, width: g.sz + 24, height: g.sz + 24, fill: 'transparent', style: 'cursor:crosshair' });
      svg.insertBefore(hit, gDots);
      hit.addEventListener('click', function (e) {
        var p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; p = p.matrixTransform(svg.getScreenCTM().inverse());
        place(act, [Math.max(0, Math.min(10, Math.round((p.x - g.ox) / c))), Math.max(-2, Math.min(8, Math.round((by - p.y) / c)))]);
      });
      svg.addEventListener('keydown', function (e) {
        var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return;
        e.preventDefault(); var p = pos[act] || [0, 0];
        place(act, [Math.max(0, Math.min(10, p[0] + d[0])), Math.max(-2, Math.min(8, p[1] + d[1]))]);
      });
    }
    function place(i, p) {
      pos[i] = p; shown[i] = false;
      var nx = pos.findIndex(function (q) { return q === null; }); if (nx >= 0) act = nx;
      paint();
    }
    function ok(i) { return pos[i] && pos[i][0] === TG[i][0] && pos[i][1] === TG[i][1]; }
    function paint() {
      clear(gPaths); clear(gDots);
      shown.forEach(function (on, i) {
        if (!on) return;
        var t = TG[i];
        gPaths.appendChild(el('polyline', { points: sx(0) + ',' + sy(0) + ' ' + sx(t[0]) + ',' + sy(0) + ' ' + sx(t[0]) + ',' + sy(t[1]), fill: 'none', stroke: COL.pt, 'stroke-width': 2, 'stroke-dasharray': '5 3' }));
      });
      pos.forEach(function (p, i) {
        if (!p) return;
        gDots.appendChild(el('circle', { cx: sx(p[0]), cy: sy(p[1]), r: 11, fill: COL.pt, stroke: '#fff', 'stroke-width': 2 }));
        T(gDots, sx(p[0]), sy(p[1]) + 4.5, String(i + 1), { a: 'middle', size: 13, fill: '#fff' }).setAttribute('font-weight', '700');
      });
      rowEls.forEach(function (r, i) {
        var st;
        if (shown[i]) st = 'Answer shown. ' + ansText(TG[i]);
        else if (!pos[i]) st = i === act ? 'Selected. Click the sheet.' : 'Not placed.';
        else if (ok(i)) st = 'Right place. ' + ansText(TG[i]);
        else st = 'You placed it at ' + pair(pos[i]) + '. Not quite: across first, then up.';
        r.state.textContent = st;
        r.li.className = (i === act ? 'act ' : '') + (ok(i) || shown[i] ? 'good' : '');
        r.pick.setAttribute('aria-pressed', i === act ? 'true' : 'false');
        r.show.disabled = shown[i]; r.show.textContent = shown[i] ? 'Shown' : 'Show answer';
      });
      var done = TG.every(function (t, i) { return ok(i) || shown[i]; });
      msg.textContent = done ? 'All three are placed. Across first, then up.' : '';
    }
    TG.forEach(function (t, i) {
      var li = document.createElement('li');
      li.innerHTML = '<button type="button" class="rowpick"><span class="pchip">' + (i + 1) + '</span>Plot <b>' + pair(t) + '</b></button><button type="button" class="btn btn-s show">Show answer</button><span class="state"></span>';
      rows.appendChild(li);
      var r = { li: li, pick: li.querySelector('.rowpick'), show: li.querySelector('.show'), state: li.querySelector('.state') };
      r.pick.addEventListener('click', function () { act = i; paint(); svg.focus({ preventScroll: true }); });
      r.show.addEventListener('click', function () { pos[i] = TG[i].slice(); shown[i] = true; var nx = pos.findIndex(function (q, j) { return q === null && j !== i; }); if (act === i && nx >= 0) act = nx; paint(); });
      rowEls.push(r);
    });
    fig.querySelector('.plot-reset').addEventListener('click', function () { pos = [null, null, null]; shown = [false, false, false]; act = 0; paint(); });
    build(); paint();
  }
  function pauseAnims() { live.forEach(function (a) { a.pause(); }); }

  /* ---------- Static figures ---------- */
  function figSheet(svg, stage, o) {
    o = o || {};
    var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8, rx = g.ox + g.sz + 14, Z = !!o.zones, fs = Z ? 11 : 13;
    svg.setAttribute('viewBox', '0 0 440 300');
    clear(svg); sheetPage(svg); gridLines(svg, 10, 1);
    if (o.glyph) svg.appendChild(gpath('H', g.ox, by, g.sz / 1000, { fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.2 }));
    sheetOutline(svg);
    if (Z) zone(svg, g.ox, g.oy - 26, 80, 22, '#111');
    T(svg, g.ox, g.oy - 10, 'em square', { size: 13, fill: '#111' });
    if (stage >= 2) {
      if (Z) { zone(svg, rx - 4, by - 6, 62, 12, COL.base); zone(svg, g.ox + 1, by + 1, 2 * c - 2, c - 2, COL.origin); }
      sheetBaseLine(svg); sheetOrigin(svg);
      T(svg, rx, by + 4, o.units ? 'baseline · y = 0' : 'baseline', { size: fs, fill: COL.base });
      if (Z) T(svg, g.ox + 6, by + c * 0.68, 'origin', { size: 11, fill: '#111' });
    }
    if (stage >= 3) {
      var L = o.units ? [['ascender', 7.5, '750', -3, COL.asc], ['cap height', 7, '700', 9, COL.cap], ['x-height', 5, '500', 4, COL.xh]] : [['ascender', 7.5, '750', 4, COL.asc], ['cap height', 7, '700', 4, COL.cap], ['x-height', 5, '500', 4, COL.xh]];
      L.forEach(function (l, n) {
        var y = by - l[1] * c;
        if (Z) zone(svg, rx - 4, y - 6, 74, 12, l[4]);
        svg.appendChild(el('line', { x1: g.ox, y1: y, x2: g.ox + g.sz + 8, y2: y, stroke: l[4], 'stroke-width': 1.4, 'stroke-dasharray': '3 3' }));
        T(svg, rx, y + l[3], l[0] + (o.units ? ' · y = ' + l[2] : ''), { size: fs, fill: '#111' });
      });
      var dy = g.oy + g.sz;
      if (Z) zone(svg, rx - 4, dy - 6, 74, 12, COL.desc);
      svg.appendChild(el('line', { x1: g.ox + g.sz, y1: dy, x2: g.ox + g.sz + 8, y2: dy, stroke: COL.desc, 'stroke-width': 1.4 }));
      T(svg, rx, dy + 4, 'descender' + (o.units ? ' · y = −200' : ''), { size: fs, fill: '#111' });
      if (o.units) T(svg, rx, 160, 'One square = 100 units', { size: 12 });
    }
    if (o.point) {
      var px_ = g.ox + o.point[0] / 100 * c, py_ = by - o.point[1] / 100 * c;
      svg.appendChild(el('line', { x1: g.ox, y1: py_, x2: px_, y2: py_, stroke: COL.pt, 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }));
      svg.appendChild(el('line', { x1: px_, y1: py_, x2: px_, y2: by, stroke: COL.pt, 'stroke-width': 1.8, 'stroke-dasharray': '4 3' }));
      svg.appendChild(el('circle', { cx: px_, cy: py_, r: 7, fill: COL.pt }));
      T(svg, px_ + 12, py_ + 22, '(' + o.point[0] + ', ' + o.point[1] + ')', { cls: 'svgmono', size: 13 });
    }
  }
  /* compact reference sheet for the sidebar */
  function figMini(svg, units) {
    var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8, rx = g.ox + g.sz + 10;
    clear(svg); sheetPage(svg); gridLines(svg, 10, 1); sheetOutline(svg);
    var n = units ? ['asc 750', 'cap 700', 'x-ht 500', 'base 0', 'desc −200'] : ['ascender', 'cap height', 'x-height', 'baseline', 'descender'];
    [[7.5, COL.asc, -4, n[0]], [7, COL.cap, 10, n[1]], [5, COL.xh, 5, n[2]]].forEach(function (l) {
      var y = by - l[0] * c;
      svg.appendChild(el('line', { x1: g.ox, y1: y, x2: g.ox + g.sz + 6, y2: y, stroke: l[1], 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }));
      T(svg, rx, y + l[2], l[3], { size: 14, fill: '#111' });
    });
    sheetBaseLine(svg); sheetOrigin(svg);
    T(svg, rx, by + 5, n[3], { size: 14, fill: COL.base });
    svg.appendChild(el('line', { x1: g.ox + g.sz, y1: g.oy + g.sz, x2: g.ox + g.sz + 6, y2: g.oy + g.sz, stroke: COL.desc, 'stroke-width': 1.6 }));
    T(svg, rx, g.oy + g.sz + 5, n[4], { size: 14, fill: '#111' });
    T(svg, g.ox, g.oy - 10, 'em square', { size: 14, fill: '#111' });
  }

  /* ---------- Lesson 02 figures: block H with ink bounds, advance and side bearings ---------- */
  var BLOCK_H = [[100, 0], [200, 0], [200, 300], [500, 300], [500, 0], [600, 0], [600, 700], [500, 700], [500, 400], [200, 400], [200, 700], [100, 700]];
  function figH(svg, parts, o) {
    o = o || {};
    var P = parts.split(' '), has = function (p) { return P.indexOf(p) >= 0 || P.indexOf('all') >= 0; };
    var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8, rx = g.ox + g.sz + 14, fs = o.fs || 12;
    function X(u) { return g.ox + u / 100 * c; } function Y(u) { return by - u / 100 * c; }
    svg.setAttribute('viewBox', '0 0 440 300'); clear(svg); sheetPage(svg); gridLines(svg, 10, 1);
    if (has('bear')) {
      [[0, 100], [600, 700]].forEach(function (r) { svg.appendChild(el('rect', { x: X(r[0]), y: Y(700), width: X(r[1]) - X(r[0]), height: by - Y(700), fill: COL.bear, 'fill-opacity': 0.2 })); });
    }
    svg.appendChild(el('polygon', { points: BLOCK_H.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '), fill: P.indexOf('inkfill') >= 0 ? COL.ink : '#e8e8e6', 'fill-opacity': P.indexOf('inkfill') >= 0 ? 0.35 : 1, stroke: '#111', 'stroke-width': 1.5 }));
    sheetOutline(svg); sheetBaseLine(svg);
    if (P.indexOf('inkfill') >= 0) {
      svg.appendChild(el('rect', { x: X(100), y: Y(700), width: X(600) - X(100), height: by - Y(700), fill: 'none', stroke: COL.ink, 'stroke-width': 2, 'stroke-dasharray': '5 3' }));
      T(svg, rx, Y(500), 'shaded = ink', { size: 17, fill: '#111' });
      T(svg, rx, Y(300), 'dashed box =', { size: 17, fill: '#111' });
      T(svg, rx, Y(300) + 22, 'ink bounds', { size: 17, fill: '#111' });
    }
    if (has('ink')) {
      svg.appendChild(el('rect', { x: X(100), y: Y(700), width: X(600) - X(100), height: by - Y(700), fill: 'none', stroke: COL.ink, 'stroke-width': 2, 'stroke-dasharray': '5 3' }));
      T(svg, X(100) - 2, by + c * 0.68, 'xMin 100', { a: 'start', size: fs - 1, fill: '#111' });
      T(svg, X(600) + 2, by + c * 0.68, 'xMax 600', { a: 'end', size: fs - 1, fill: '#111' });
      T(svg, rx, Y(700) + 4, 'yMax · 700', { size: 13, fill: '#111' });
      T(svg, rx, by + 4, 'yMin · 0', { size: 13, fill: '#111' });
    }
    if (has('adv')) {
      var ay = by + c * 1.65;
      svg.appendChild(el('line', { x1: X(0), y1: ay, x2: X(700), y2: ay, stroke: COL.adv, 'stroke-width': 2 }));
      [0, 700].forEach(function (u) { svg.appendChild(el('line', { x1: X(u), y1: ay - 5, x2: X(u), y2: ay + 5, stroke: COL.adv, 'stroke-width': 2 })); });
      T(svg, X(350), ay - 6, 'advance 700', { a: 'middle', size: fs + 1, fill: '#111' });
      svg.appendChild(el('circle', { cx: X(700), cy: by, r: 8, fill: '#fff', stroke: COL.origin, 'stroke-width': 1.5 }));
      svg.appendChild(el('circle', { cx: X(700), cy: by, r: 3.5, fill: COL.origin }));
      T(svg, X(700) + 4, by - 11, 'next origin', { size: fs, fill: '#111' });
    }
    sheetOrigin(svg);
    if (has('bear')) {
      T(svg, X(0) + 3, Y(700) - 8, 'LSB 100', { size: fs, fill: '#111' });
      T(svg, X(700) - 3, Y(700) - 8, 'RSB 100', { a: 'end', size: fs, fill: '#111' });
      [['LSB 100', 100], ['+ ink 500', 500], ['+ RSB 100', 100], ['= advance 700', 700]].forEach(function (r, i) { T(svg, rx, 108 + i * 20, r[0], { size: 13, fill: '#111' }); });
    }
  }
  function figCurve(svg) {
    var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8, rx = g.ox + g.sz + 14;
    function X(u) { return g.ox + u / 100 * c; } function Y(u) { return by - u / 100 * c; }
    svg.setAttribute('viewBox', '0 0 440 300'); clear(svg); sheetPage(svg); gridLines(svg, 10, 1); sheetOutline(svg); sheetBaseLine(svg);
    line(svg, X(100), Y(0), X(350), Y(700), COL.pt, '5 3', 1.5); line(svg, X(350), Y(700), X(600), Y(0), COL.pt, '5 3', 1.5);
    svg.appendChild(el('path', { d: 'M' + X(100) + ' ' + Y(0) + 'Q' + X(350) + ' ' + Y(700) + ' ' + X(600) + ' ' + Y(0), fill: 'none', stroke: '#111', 'stroke-width': 3 }));
    [100, 600].forEach(function (u) { svg.appendChild(el('circle', { cx: X(u), cy: Y(0), r: 5, fill: '#111' })); });
    svg.appendChild(el('circle', { cx: X(350), cy: Y(700), r: 6, fill: '#fff', stroke: COL.pt, 'stroke-width': 2.5 }));
    T(svg, X(100), Y(0) + 18, 'A', { a: 'middle', size: 13, fill: '#111' }); T(svg, X(600), Y(0) + 18, 'B', { a: 'middle', size: 13, fill: '#111' });
    T(svg, X(350) + 12, Y(700) + 4, 'C', { size: 13, fill: '#111' });
    T(svg, rx, Y(600), 'filled dot =', { size: 15, fill: '#111' }); T(svg, rx, Y(600) + 20, 'on-curve', { size: 15, fill: '#111' });
    T(svg, rx, Y(300), 'ring =', { size: 15, fill: '#111' }); T(svg, rx, Y(300) + 20, 'off-curve', { size: 15, fill: '#111' });
  }
  function figSteps(svg, P, step) {
    var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8, rx = g.ox + g.sz + 14, cub = P.length === 4;
    function X(u) { return g.ox + u / 100 * c; } function Y(u) { return by - u / 100 * c; }
    function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
    var levels = [P]; while (levels[levels.length - 1].length > 1) { var l = levels[levels.length - 1]; levels.push(l.slice(1).map(function (p, k) { return mid(l[k], p); })); }
    var top = levels[levels.length - 1][0], n = levels.length - 1, last = n + 3;
    if (!step) step = last;
    svg.setAttribute('viewBox', '0 0 440 300'); clear(svg); sheetPage(svg); gridLines(svg, 10, 1); sheetOutline(svg); sheetBaseLine(svg);
    var cols = [COL.pt, COL.bear, COL.adv];
    function add(e, at) { if (at === step && step < last) e.setAttribute('class', 'stp-new'); svg.appendChild(e); }
    for (var i = 0; i < n && step >= i + 2; i++) {
      for (var j = 0; j < levels[i].length - 1; j++) add(el('line', { x1: X(levels[i][j][0]), y1: Y(levels[i][j][1]), x2: X(levels[i][j + 1][0]), y2: Y(levels[i][j + 1][1]), stroke: cols[i], 'stroke-width': 1.8, 'stroke-dasharray': '5 3' }), i + 2);
      if (i > 0) levels[i].forEach(function (p) { add(el('circle', { cx: X(p[0]), cy: Y(p[1]), r: 3.5, fill: cols[i] }), i + 2); });
    }
    if (step === last) { var q = P.map(function (p) { return X(p[0]) + ' ' + Y(p[1]); }); var path = el('path', { d: 'M' + q[0] + (cub ? 'C' : 'Q') + q.slice(1).join(' '), fill: 'none', stroke: '#111', 'stroke-width': 3, pathLength: 1, class: 'stp-draw' }); svg.appendChild(path); }
    P.forEach(function (p, k) { var on = k === 0 || k === P.length - 1; svg.appendChild(el('circle', { cx: X(p[0]), cy: Y(p[1]), r: on ? 5 : 6, fill: on ? '#111' : '#fff', stroke: on ? '#111' : COL.pt, 'stroke-width': 2 })); });
    if (step >= n + 2) {
      add(el('circle', { cx: X(top[0]), cy: Y(top[1]), r: 5, fill: COL.base }), n + 2);
      T(svg, rx, Y(500), 'red dot =', { size: 15, fill: '#111' }); T(svg, rx, Y(500) + 20, 'top of curve', { size: 15, fill: '#111' });
      T(svg, rx, Y(200), 'height ' + top[1], { size: 15, fill: '#111' });
    }
  }
  function figO(svg, step) {
    var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8, rx = g.ox + g.sz + 14;
    if (!step) step = 5;
    function X(u) { return g.ox + u / 100 * c; } function Y(u) { return by - u / 100 * c; }
    function oval(a, b, cw) { var l = X(350 - a), r = X(350 + a), m = Y(350), ex = a / 100 * c, ey = b / 100 * c; return 'M' + l + ' ' + m + 'A' + ex + ' ' + ey + ' 0 0 ' + cw + ' ' + r + ' ' + m + 'A' + ex + ' ' + ey + ' 0 0 ' + cw + ' ' + l + ' ' + m + 'Z'; }
    function add(e, at) { if (at === step && step < 5) e.setAttribute('class', 'stp-new'); svg.appendChild(e); }
    svg.setAttribute('viewBox', '0 0 440 300'); clear(svg); sheetPage(svg); gridLines(svg, 10, 1); sheetOutline(svg); sheetBaseLine(svg);
    add(el('line', { x1: g.ox, y1: Y(700), x2: g.ox + g.sz, y2: Y(700), stroke: COL.cap, 'stroke-width': 1.5, 'stroke-dasharray': '5 3' }), 1);
    T(svg, rx, Y(700) - 4, 'cap height 700', { size: 13, fill: '#111' });
    if (step === 2) add(el('path', { d: oval(250, 364, 1), fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.5 }), 2);
    if (step >= 3) add(el('path', { d: oval(250, 364, 1) + oval(130, 250, 0), fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.5 }), 3);
    if (step >= 4) {
      [[Y(714), 1], [Y(600), -1]].forEach(function (a) { add(el('polygon', { points: [X(350) + 7 * a[1], a[0], X(350) - 6 * a[1], a[0] - 6, X(350) - 6 * a[1], a[0] + 6].join(' '), fill: COL.base }), 4); });
      T(svg, rx, Y(400), 'outer: clockwise', { size: 13, fill: '#111' }); T(svg, rx, Y(400) + 20, 'inner: the other way', { size: 13, fill: '#111' });
    }
    if (step >= 5) {
      [[714, 700], [0, -14]].forEach(function (b) { svg.appendChild(el('rect', { x: g.ox, y: Y(b[0]), width: g.sz, height: Y(b[1]) - Y(b[0]), fill: COL.base, 'fill-opacity': 0.45, class: 'stp-new' })); });
      T(svg, rx, Y(700) + 14, 'o top 714', { size: 13, fill: '#111' }); T(svg, rx, Y(0) + 4, 'o bottom −14', { size: 13, fill: '#111' });
    }
  }
  var FIG_STEPS = {
    lookup: ['Start with the letter A. Its character code is 65.', 'cmap turns the code into a glyph ID. Here, 36.', 'loca entry 36 and the next one give a start and an end.', 'That stretch of glyf is the shape of A. Its length is 1290 − 1200 = 90 bytes.', 'A character the font lacks goes to glyph 0, .notdef.'],
    hmtx: ['Five glyphs, numbered 0 to 4.', 'The first three have a full entry: advance and left side bearing.', 'The last two store only a left side bearing.', 'They reuse the last advance, 550.'],
    file: ['A font file is one long run of bytes.', 'The table directory comes first.', 'Each row gives a tag, a starting byte and a length. These are examples.', 'Jump to byte 400: the glyf table begins there.', 'The shaded run is the whole table: 400 up to 500.'],
    flavor: ['Two arches, each with two on-curve ends.', 'glyf: one handle, a quadratic curve.', 'CFF: two handles, a cubic curve.', 'The curves reach the same height by different recipes.', 'The first four bytes of the file say which kind it is.'],
    woff: ['A font: a directory and its tables.', 'glyf and loca can be rearranged first so they pack smaller.', 'All the tables are squeezed into one Brotli stream.', 'The packed file begins with the signature wOF2.', 'The browser unpacks it. The font works the same, though the bytes may differ.'],
    quad: ['Two on-curve points and one handle.', 'Join them with dashed lines.', 'Halve both lines and join the halves.', 'Halve the new line. That spot is the top, 350.', 'The curve passes through it.'],
    cubic: ['Two on-curve points and two handles.', 'Join them with three dashed lines.', 'Halve all three and join the halves.', 'Halve those two and join again.', 'Halve once more. That spot is the top, 450.', 'The curve passes through it.'],
    cabinet: ['A Type 1 font is a box of recipe cards, one card per letter.', 'Each card holds the shape of one letter: its outline.', 'An OpenType font is a filing cabinet. It holds the same cards, plus an index and labels.', 'MakeOTF, the compiler, moves the cards across.', 'The labels are not on the cards. You supply them: names, glyph order and features.'],
    card: ['One card in the box: the recipe for the letter A. These numbers are examples.', 'First line: how wide the letter is, and the gap before it.', 'Next: move to where the drawing starts.', 'Then lines and curves draw the outline.', 'Close the shape, and the card ends.'],
    compare: ['Two lists of widths: the old AFM, and the new OpenType font.', 'Compare them row by row.', 'One row differs. That glyph changed width, so it needs a look.'],
    oshape: ['Start with the cap height line.', 'The outer loop passes slightly above and below the flat lines.', 'The inner loop cuts out the counter.', 'The two loops run in opposite directions.', 'The shaded slivers are the overshoot.']
  };
  var STEP_PTS = { quad: [[100, 0], [350, 700], [600, 0]], cubic: [[100, 0], [100, 600], [600, 600], [600, 0]] };
  function figBox(svg, x, y, w, h, label, o, at, step) {
    var e = el('rect', { x: x, y: y, width: w, height: h, fill: (o && o.fill) || '#fff', stroke: '#111', 'stroke-width': 1.8 });
    if (at === step) e.setAttribute('class', 'stp-new');
    svg.appendChild(e); if (label) T(svg, x + w / 2, y + h / 2 + 5, label, { a: 'middle', size: (o && o.size) || 14, fill: '#111' });
  }
  function figArrow(svg, x1, y1, x2, y2) {
    var a = Math.atan2(y2 - y1, x2 - x1);
    svg.appendChild(el('line', { x1: x1, y1: y1, x2: x2, y2: y2, stroke: COL.base, 'stroke-width': 2 }));
    svg.appendChild(el('polygon', { points: [x2, y2, x2 - 10 * Math.cos(a - .4), y2 - 10 * Math.sin(a - .4), x2 - 10 * Math.cos(a + .4), y2 - 10 * Math.sin(a + .4)].join(' '), fill: COL.base, class: 'stp-new' }));
  }
  var FIG_DRAW = {
    cabinet: function (svg, step) {
      T(svg, 80, 22, 'Type 1', { a: 'middle', size: 16, fill: '#111' });
      figBox(svg, 20, 34, 120, 200, '', { fill: '#efefec' });
      ['A', 'B', 'C'].forEach(function (c, i) { figBox(svg, 32, 50 + i * 54, 96, 44, c, { fill: step >= 2 ? '#f6c9c6' : '#fff' }, 2, step); });
      if (step >= 3) {
        T(svg, 345, 22, 'OpenType', { a: 'middle', size: 16, fill: '#111' });
        [['CFF cards', '#f6c9c6'], ['cmap', step >= 5 ? '#d6e4fb' : '#fff'], ['name', step >= 5 ? '#d6e4fb' : '#fff'], ['hmtx', '#fff']].forEach(function (d, i) { figBox(svg, 255, 34 + i * 50, 175, 46, d[0], { fill: d[1] }, step >= 5 && i > 0 && i < 3 ? 5 : 3, step); });
      }
      if (step >= 4) { figArrow(svg, 146, 120, 249, 84); T(svg, 198, 146, 'MakeOTF', { a: 'middle', size: 11, fill: COL.base }); }
      if (step >= 5) T(svg, 345, 252, 'you supply these labels', { a: 'middle', size: 14, fill: '#111' });
    },
    card: function (svg, step) {
      figBox(svg, 60, 14, 320, 276, '', { fill: '#fff' });
      T(svg, 80, 48, 'A', { size: 24, fill: '#111' });
      var rows = [['width 722, left gap 15', 2], ['move to the start', 3], ['line, line, curve, line ...', 4], ['close the shape', 5]];
      rows.forEach(function (r, i) {
        if (step >= r[1]) { var y = 76 + i * 48; figBox(svg, 76, y, 288, 38, r[0], { fill: step === r[1] ? '#f6c9c6' : '#fff', size: 14 }, r[1], step); }
      });
      if (step >= 5) T(svg, 220, 280, 'end of card', { a: 'middle', size: 13, fill: '#595959' });
    },
    compare: function (svg, step) {
      var rows = [['A', 722, 722], ['B', 667, 667], ['C', 722, 700]];
      T(svg, 50, 32, 'glyph', { a: 'middle', size: 14, fill: '#111' }); T(svg, 145, 32, 'AFM', { a: 'middle', size: 14, fill: '#111' }); T(svg, 255, 32, 'OpenType', { a: 'middle', size: 14, fill: '#111' });
      rows.forEach(function (r, i) {
        var y = 46 + i * 54, bad = i === 2 && step >= 3;
        figBox(svg, 10, y, 80, 48, r[0], { fill: '#efefec' });
        figBox(svg, 90, y, 110, 48, String(r[1]), {});
        figBox(svg, 200, y, 110, 48, String(r[2]), { fill: bad ? '#f6c9c6' : '#fff' }, 3, step);
        if (step >= 2) T(svg, 322, y + 30, i === 2 ? (step >= 3 ? 'differs' : '') : 'same', { size: 13, fill: i === 2 ? COL.base : '#0f766e' });
      });
    },
    lookup: function (svg, step) {
      figBox(svg, 20, 30, 80, 56, 'A  (65)', { fill: '#efefec' }, 1, step);
      if (step >= 2) { figArrow(svg, 104, 58, 142, 58); figBox(svg, 146, 30, 110, 56, 'cmap', {}, 2, step); T(svg, 201, 106, 'glyph ID 36', { a: 'middle', fill: '#111', size: 14 }); }
      if (step >= 3) { figArrow(svg, 260, 58, 298, 58); figBox(svg, 302, 30, 118, 56, 'loca', {}, 3, step); T(svg, 361, 106, '[36] 1200', { a: 'middle', fill: '#111', size: 14 }); T(svg, 361, 126, '[37] 1290', { a: 'middle', fill: '#111', size: 14 }); }
      if (step >= 4) { figBox(svg, 20, 170, 400, 44, '', {}, 4, step); figBox(svg, 170, 170, 100, 44, 'A', { fill: '#f6c9c6' }, 4, step); T(svg, 20, 160, 'glyf', { fill: '#111', size: 14 }); T(svg, 170, 234, '1200', { a: 'middle', fill: '#111', size: 14 }); T(svg, 270, 234, '1290', { a: 'middle', fill: '#111', size: 14 }); figArrow(svg, 320, 134, 262, 166); }
      if (step >= 5) figBox(svg, 20, 252, 400, 36, 'no glyph for it?  glyph 0 = .notdef', { fill: '#efefec', size: 14 }, 5, step);
    },
    hmtx: function (svg, step) {
      ['glyph ID', 'advance', 'left bearing'].forEach(function (t, i) { T(svg, 90 + i * 130, 36, t, { a: 'middle', fill: '#111', size: 14 }); });
      var adv = [500, 600, 550], lsb = [50, 40, 30, 35, 20];
      for (var i = 0; i < 5; i++) {
        var y = 52 + i * 44, full = i < 3;
        figBox(svg, 25, y, 130, 44, String(i), { fill: '#efefec' });
        figBox(svg, 155, y, 130, 44, full ? (step >= 2 ? String(adv[i]) : '') : (step >= 4 ? '550' : ''), { fill: (!full && step >= 4) || (i === 2 && step >= 4) ? '#f6c9c6' : '#fff' });
        figBox(svg, 285, y, 130, 44, (full && step >= 2) || (!full && step >= 3) ? String(lsb[i]) : '', {});
      }
      if (step >= 4) figArrow(svg, 168, 164, 168, 250);
    },
    file: function (svg, step) {
      figBox(svg, 30, 20, 170, 260, step === 1 ? 'font file' : '');
      if (step < 2) return;
      figBox(svg, 30, 20, 170, 84, step === 2 ? 'table directory' : '', { fill: '#efefec' }, 2, step);
      if (step < 3) return;
      ['cmap', 'glyf', 'loca'].forEach(function (t, i) { T(svg, 115, 44 + i * 24, t, { a: 'middle', size: 15, fill: i === 1 && step > 2 ? COL.base : '#111' }); });
      [['cmap', 104, 66], ['glyf', 170, 66], ['loca', 236, 44]].forEach(function (b) { figBox(svg, 30, b[1], 170, b[2], b[0], { fill: b[0] === 'glyf' && step >= 5 ? '#f6c9c6' : '#fff' }, 3, step); });
      T(svg, 225, 48, 'glyf row:', { size: 15, fill: '#111' }); T(svg, 225, 70, 'offset 400', { size: 15, fill: '#111' }); T(svg, 225, 92, 'length 100', { size: 15, fill: '#111' });
      if (step >= 4) { figArrow(svg, 290, 172, 204, 172); T(svg, 298, 177, 'byte 400', { size: 14, fill: '#111' }); }
      if (step >= 5) T(svg, 298, 240, 'byte 500', { size: 14, fill: '#111' });
    },
    flavor: function (svg, step) {
      [[40, 'glyf'], [250, 'CFF']].forEach(function (p, i) {
        var x = p[0], w = 150, y = 210, H = i ? 320 / 3 : 160;
        var hs = i ? [[x, y - H], [x + w, y - H]] : [[x + w / 2, y - H]];
        T(svg, x + w / 2, 24, p[1], { a: 'middle', size: 17, fill: '#111' });
        if (step >= (i ? 3 : 2)) {
          var pts = [[x, y]].concat(hs, [[x + w, y]]);
          svg.appendChild(el('polyline', { points: pts.join(' '), fill: 'none', stroke: i ? COL.bear : COL.pt, 'stroke-width': 1.8, 'stroke-dasharray': '5 3', class: step === (i ? 3 : 2) ? 'stp-new' : '' }));
          hs.forEach(function (q) { svg.appendChild(el('circle', { cx: q[0], cy: q[1], r: 6, fill: '#fff', stroke: i ? COL.bear : COL.pt, 'stroke-width': 2 })); });
        }
        if (step >= 4) svg.appendChild(el('path', { d: 'M' + x + ' ' + y + (i ? 'C' : 'Q') + hs.join(' ') + ' ' + (x + w) + ' ' + y, fill: 'none', stroke: '#111', 'stroke-width': 3, pathLength: 1, class: step === 4 ? 'stp-draw' : '' }));
        [x, x + w].forEach(function (cx) { svg.appendChild(el('circle', { cx: cx, cy: y, r: 5, fill: '#111' })); });
        if (step >= 5) figBox(svg, x, 238, w, 36, i ? 'OTTO' : '0x00010000', { fill: '#f6c9c6' }, 5, step);
      });
    },
    woff: function (svg, step) {
      var rows = ['directory', 'cmap', 'glyf', 'loca'];
      function font(x) { rows.forEach(function (t, i) { figBox(svg, x, 60 + i * 44, 110, 44, t, { fill: step === 2 && i > 1 && x < 100 ? '#f6c9c6' : '#fff' }); }); }
      font(20); T(svg, 75, 44, 'font', { a: 'middle', fill: '#111' });
      if (step >= 3) { figArrow(svg, 136, 148, 172, 148); figBox(svg, 178, 116, 86, 64, 'one stream', { fill: '#efefec', size: 13 }, 3, step); T(svg, 221, 76, 'WOFF2', { a: 'middle', fill: '#111' }); }
      if (step >= 4) figBox(svg, 178, 88, 86, 28, 'wOF2', { fill: '#f6c9c6', size: 13 }, 4, step);
      if (step >= 5) { figArrow(svg, 270, 148, 304, 148); font(310); T(svg, 365, 44, 'unpacked', { a: 'middle', fill: '#111' }); }
    }
  };
  function initFigSteps() {
    document.querySelectorAll('figure[data-sfig]').forEach(function (f) {
      var k = f.dataset.sfig; if (!FIG_STEPS[k] || f.dataset.stepped) return; f.dataset.stepped = '1';
      var svg = f.querySelector('svg'), cap = f.querySelector('figcaption'), n = FIG_STEPS[k].length, i = 1;
      var stage = document.createElement('div'); stage.className = 'stp-stage'; f.insertBefore(stage, svg); stage.appendChild(svg);
      var bar = document.createElement('div'); bar.className = 'stp-ctl';
      bar.innerHTML = '<button type="button" class="btn btn-s">Back</button><button type="button" class="btn btn-s btn-p">Next</button><span aria-live="polite"></span><button type="button" class="btn btn-s" aria-pressed="false">Angled view</button>';
      f.appendChild(bar);
      var b = bar.querySelectorAll('button'), count = bar.querySelector('span');
      function paint() {
        if (FIG_DRAW[k]) { clear(svg); FIG_DRAW[k](svg, i); } else if (k === 'oshape') figO(svg, i); else figSteps(svg, STEP_PTS[k], i);
        cap.textContent = FIG_STEPS[k][i - 1]; count.textContent = 'Step ' + i + ' of ' + n; b[0].disabled = i === 1; b[1].textContent = i === n ? 'Start again' : 'Next';
      }
      b[0].addEventListener('click', function () { i = Math.max(1, i - 1); paint(); });
      b[1].addEventListener('click', function () { i = i === n ? 1 : i + 1; paint(); });
      b[2].addEventListener('click', function () { var on = !f.classList.contains('angled'); f.classList.toggle('angled', on); b[2].setAttribute('aria-pressed', on); b[2].textContent = on ? 'Flat view' : 'Angled view'; });
      paint();
    });
  }
  function figBar(svg, adv, l, ink, r) {
    clear(svg);
    var x0 = 38, s = 444 / adv, y1 = 56, y2 = 106;
    svg.appendChild(el('rect', { x: x0, y: y1, width: l * s, height: y2 - y1, fill: COL.bear, 'fill-opacity': 0.22 }));
    svg.appendChild(el('rect', { x: x0 + l * s, y: y1, width: ink * s, height: y2 - y1, fill: COL.ink, 'fill-opacity': 0.18, stroke: COL.ink, 'stroke-dasharray': '5 3' }));
    svg.appendChild(el('rect', { x: x0 + (l + ink) * s, y: y1, width: r * s, height: y2 - y1, fill: COL.bear, 'fill-opacity': 0.22 }));
    svg.appendChild(el('line', { x1: 24, y1: y2, x2: 500, y2: y2, stroke: COL.base, 'stroke-width': 2 }));
    T(svg, x0 + l * s / 2, 36, 'LSB ' + l, { a: 'middle', size: 13, fill: '#111' });
    T(svg, x0 + (l + ink / 2) * s, 36, 'ink ' + ink, { a: 'middle', size: 13, fill: '#111' });
    T(svg, x0 + (l + ink + r / 2) * s, 36, 'RSB ' + r, { a: 'middle', size: 13, fill: '#111' });
    [0, adv].forEach(function (u) {
      svg.appendChild(el('circle', { cx: x0 + u * s, cy: y2, r: 8, fill: '#fff', stroke: COL.origin, 'stroke-width': 1.5 }));
      svg.appendChild(el('circle', { cx: x0 + u * s, cy: y2, r: 3.5, fill: COL.origin }));
    });
    [[0, '0'], [l, String(l)], [l + ink, String(l + ink)], [adv, String(adv)]].forEach(function (p) { T(svg, x0 + p[0] * s, 128, p[1], { a: 'middle', cls: 'svgmono', size: 13 }); });
    var ay = 152;
    svg.appendChild(el('line', { x1: x0, y1: ay, x2: x0 + adv * s, y2: ay, stroke: COL.adv, 'stroke-width': 2 }));
    [0, adv].forEach(function (u) { svg.appendChild(el('line', { x1: x0 + u * s, y1: ay - 5, x2: x0 + u * s, y2: ay + 5, stroke: COL.adv, 'stroke-width': 2 })); });
    T(svg, x0 + adv * s / 2, 176, 'advance ' + adv, { a: 'middle', size: 13, fill: '#111' });
  }
  STEPS.chain = {
    n: 2, labels: ['Add the next glyph', 'Add the last glyph'],
    caps: ['First glyph and its advance', 'Second glyph starts at the next origin', 'Third glyph starts where the second advance ended'],
    render: function (svg, i) {
      clear(svg);
      var sc = 0.22, x0 = 30, by = 172, G = [{ k: 'H', adv: 700, p: BLOCK_H }, { k: 'I', adv: 400, p: [[100, 0], [300, 0], [300, 700], [100, 700]] }, { k: 'H', adv: 700, p: BLOCK_H }];
      var org = [0, 700, 1100, 1800];
      function X(u) { return x0 + u * sc; }
      svg.appendChild(el('line', { x1: 20, y1: by, x2: 500, y2: by, stroke: COL.base, 'stroke-width': 2 }));
      for (var n = 0; n <= i; n++) {
        var gl = G[n], o = org[n];
        svg.appendChild(el('polygon', { points: gl.p.map(function (p) { return X(o + p[0]) + ',' + (by - p[1] * sc); }).join(' '), fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.3 }));
        var ay = 196;
        svg.appendChild(el('line', { x1: X(o), y1: ay, x2: X(org[n + 1]), y2: ay, stroke: COL.adv, 'stroke-width': 2 }));
        [o, org[n + 1]].forEach(function (u) { svg.appendChild(el('line', { x1: X(u), y1: ay - 5, x2: X(u), y2: ay + 5, stroke: COL.adv, 'stroke-width': 2 })); });
        T(svg, (X(o) + X(org[n + 1])) / 2, ay + 18, 'advance ' + gl.adv, { a: 'middle', size: 12, fill: '#111' });
      }
      for (var m = 0; m <= i + 1; m++) {
        svg.appendChild(el('circle', { cx: X(org[m]), cy: by, r: 7, fill: '#fff', stroke: COL.origin, 'stroke-width': 1.5 }));
        svg.appendChild(el('circle', { cx: X(org[m]), cy: by, r: 3, fill: COL.origin }));
      }
      var L = ['Origin 1 = 0', 'Origin 2 = 0 + 700 = 700', 'Origin 3 = 700 + 400 = 1,100', 'Origin 4 = 1,100 + 700 = 1,800'];
      for (var q = 0; q <= i + 1; q++) T(svg, 30, 240 + q * 15, L[q], { cls: 'svgmono', size: 12 });
    }
  };
  function figGlyphs(svg) {
    clear(svg);
    var by = 225, sc = 0.22, keys = ['H', 'o', 'n'], x = 30;
    svg.appendChild(el('line', { x1: 20, y1: by, x2: 500, y2: by, stroke: '#d4291d', 'stroke-width': 1.5 }));
    keys.forEach(function (k) {
      svg.appendChild(gpath(k, x, by, sc, { fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.5 }));
      T(svg, x + LETTERS[k].adv * sc / 2, by + 32, 'glyph “' + k + '”', { a: 'middle', size: 13, fill: '#111' });
      x += LETTERS[k].adv * sc + 28;
    });
  }
  function initStatic() {
    document.querySelectorAll('[data-sfig]').forEach(function (f) {
      var svg = f.querySelector('svg');
      if (f.dataset.sfig === 'glyphs') figGlyphs(svg);
      else if (f.dataset.sfig === 'hsheet') figH(svg, f.dataset.parts);
      else if (f.dataset.sfig === 'bar') figBar(svg, +f.dataset.adv, +f.dataset.l, +f.dataset.i, +f.dataset.r);
      else if (f.dataset.sfig === 'curve') figCurve(svg);
      else if (f.dataset.sfig === 'quad') figSteps(svg, [[100, 0], [350, 700], [600, 0]]);
      else if (f.dataset.sfig === 'cubic') figSteps(svg, [[100, 0], [100, 600], [600, 600], [600, 0]]);
      else if (f.dataset.sfig === 'oshape') figO(svg);
      else figSheet(svg, +f.dataset.stage, { zones: f.dataset.zones === '1', units: f.dataset.units === '1', glyph: f.dataset.glyph === '1', point: f.dataset.point ? f.dataset.point.split(',').map(Number) : null });
    });
  }

  /* ---------- Exploded view: layers stacked in 3D at an angle. Drag to turn, slider to pull apart. ---------- */
  function initExplode(root) {
    (root || document).querySelectorAll('.xv[data-xv]').forEach(function (box) {
      if (box.dataset.bound) return; box.dataset.bound = '1';
      var spec = JSON.parse(box.dataset.xv), n = spec.layers.length, turn = -32, tilt = 56, gap = 0, sel = -1;
      box.innerHTML = '<div class="xv-stage"><div class="xv-rig">' + spec.layers.map(function (L, i) {
        return '<button type="button" class="xv-layer" data-i="' + i + '" style="--h:' + (L.hue || 230) + '"><span class="xv-tag">' + L.label + '</span><span class="xv-body">' + (L.body || '') + '</span></button>';
      }).join('') + '</div></div>' +
        '<div class="xv-ctl"><label>Pull apart <input type="range" min="0" max="100" value="0" class="xv-gap" aria-label="Pull the layers apart"></label>' +
        '<button type="button" class="btn btn-s xv-back">Put it back together</button><span class="small muted">Drag to turn. Tap a layer to read it.</span></div>' +
        '<p class="xv-info" aria-live="polite">' + (spec.hint || '') + '</p>';
      var rig = box.querySelector('.xv-rig'), layers = box.querySelectorAll('.xv-layer'), range = box.querySelector('.xv-gap'), info = box.querySelector('.xv-info');
      // Each layer carries its own full 3D transform (no preserve-3d), so WebKit/Safari draws it the same as Chrome.
      function paint() {
        layers.forEach(function (el, i) {
          var lift = (n - 1 - i) * (4 + gap * 0.55) + (i === sel ? 14 : 0);
          el.style.transform = 'perspective(1400px) rotateX(' + tilt + 'deg) rotateZ(' + turn + 'deg) translateZ(' + lift + 'px)';
          el.style.zIndex = String(n - i);
          el.classList.toggle('on', i === sel);
        });
      }
      function animateGap(to) {
        var from = gap, t0 = performance.now();
        (function step(t) { var k = Math.min(1, (t - t0) / 450); k = 1 - Math.pow(1 - k, 3); gap = from + (to - from) * k; range.value = Math.round(gap); paint(); if (k < 1) requestAnimationFrame(step); })(t0);
      }
      range.addEventListener('input', function () { gap = +range.value; paint(); });
      box.querySelector('.xv-back').addEventListener('click', function () { sel = -1; info.textContent = spec.hint || ''; animateGap(0); });
      layers.forEach(function (el, i) {
        el.addEventListener('click', function () {
          if (box.dataset.moved) return;
          sel = sel === i ? -1 : i; info.innerHTML = sel < 0 ? (spec.hint || '') : '<b>' + spec.layers[i].label + ':</b> ' + spec.layers[i].text;
          if (gap < 40) animateGap(70); else paint();
        });
      });
      var stage = box.querySelector('.xv-stage');
      stage.addEventListener('pointerdown', function (e) {
        var sx = e.clientX, sy = e.clientY, t0 = turn, k0 = tilt, moved = false;
        function mv(ev) {
          var dx = ev.clientX - sx, dy = ev.clientY - sy;
          if (!moved && Math.hypot(dx, dy) < 5) return;
          moved = true; box.dataset.moved = '1';
          turn = t0 + dx * 0.4; tilt = Math.max(20, Math.min(75, k0 - dy * 0.25)); paint();
        }
        function up() { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); setTimeout(function () { delete box.dataset.moved; }, 0); }
        document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);
      });
      paint();
      // first time it scrolls into view, pull it apart once so the idea is obvious
      if ('IntersectionObserver' in window && !reduceMotion) {
        var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); setTimeout(function () { if (gap === 0) animateGap(60); }, 300); } }, { threshold: 0.6 });
        io.observe(box);
      }
    });
  }

  /* ---------- Place it: drag-and-drop sorting (pointer events, so touch works; tap-to-place as a fallback) ---------- */
  function dndState(id) { S.dnd = S.dnd || {}; return S.dnd[id] = S.dnd[id] || { at: {}, done: false }; }
  function initDnd(root) {
    (root || document).querySelectorAll('.dnd[data-dnd]').forEach(function (box) {
      if (box.dataset.bound) return; box.dataset.bound = '1';
      var spec = JSON.parse(box.dataset.dnd), st = dndState(spec.id), picked = null;
      box.innerHTML = '<p class="dnd-prompt">' + spec.prompt + '</p><div class="dnd-tray" data-zone="-1"></div><div class="dnd-zones">' +
        spec.zones.map(function (z, i) { return '<div class="dnd-zone" data-zone="' + i + '"><p class="dnd-zl">' + z + '</p><div class="dnd-drop"></div></div>'; }).join('') +
        '</div><p class="row"><button type="button" class="btn btn-p dnd-check">Check</button><button type="button" class="btn btn-s dnd-reset">Start again</button><span class="dnd-msg" role="status" aria-live="polite"></span></p>';
      var tray = box.querySelector('.dnd-tray'), msg = box.querySelector('.dnd-msg');
      function dropOf(z) { return z < 0 ? tray : box.querySelector('.dnd-zone[data-zone="' + z + '"] .dnd-drop'); }
      // stable shuffle so the order isn't the answer order
      var order = spec.items.map(function (_, i) { return i; }).sort(function (a, b) { return ((a * 7919 + 13) % 31) - ((b * 7919 + 13) % 31); });
      var chips = spec.items.map(function (it, i) {
        var c = document.createElement('button'); c.type = 'button'; c.className = 'dnd-chip'; c.dataset.i = i; c.innerHTML = it[0];
        c.addEventListener('pointerdown', startDrag);
        c.addEventListener('click', function (e) { if (c.dataset.dragged) { delete c.dataset.dragged; return; } e.stopPropagation(); pick(picked === c ? null : c); });
        return c;
      });
      function place(c, z) { dropOf(z).appendChild(c); st.at[c.dataset.i] = z; c.classList.remove('ok', 'bad'); st.done = false; msg.textContent = ''; save(); }
      function pick(c) { if (picked) picked.classList.remove('picked'); picked = c; if (c) c.classList.add('picked'); box.classList.toggle('picking', !!c); }
      order.forEach(function (i) { var z = st.at[i]; dropOf(z === undefined ? -1 : z).appendChild(chips[i]); });
      box.querySelectorAll('.dnd-zone, .dnd-tray').forEach(function (zone) {
        zone.addEventListener('click', function () { if (picked) { place(picked, +zone.dataset.zone); pick(null); } });
      });
      function zoneAt(x, y) { var el = document.elementFromPoint(x, y); el = el && el.closest('.dnd-zone, .dnd-tray'); return el && box.contains(el) ? el : null; }
      function startDrag(e) {
        if (e.button > 0) return;
        var c = e.currentTarget, sx = e.clientX, sy = e.clientY, ghost = null, over = null;
        function move(ev) {
          if (!ghost && Math.hypot(ev.clientX - sx, ev.clientY - sy) < 6) return;
          ev.preventDefault();
          if (!ghost) { ghost = c.cloneNode(true); ghost.classList.add('dnd-ghost'); document.body.appendChild(ghost); c.classList.add('dragging'); pick(null); }
          ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
          var z = zoneAt(ev.clientX, ev.clientY); if (over !== z) { if (over) over.classList.remove('over'); over = z; if (z) z.classList.add('over'); }
        }
        function up(ev) {
          document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
          if (!ghost) return;
          ghost.remove(); c.classList.remove('dragging'); if (over) over.classList.remove('over');
          c.dataset.dragged = '1'; setTimeout(function () { delete c.dataset.dragged; }, 0);
          var z = zoneAt(ev.clientX, ev.clientY); if (z) place(c, +z.dataset.zone);
        }
        document.addEventListener('pointermove', move, { passive: false }); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
      }
      function check() {
        var right = 0, placed = 0;
        chips.forEach(function (c, i) {
          var z = st.at[i]; c.classList.remove('ok', 'bad');
          if (z === undefined || z < 0) return; placed++;
          var good = z === spec.items[i][1]; c.classList.add(good ? 'ok' : 'bad'); if (good) right++;
        });
        st.done = right === chips.length; save(); if (typeof updateOutlineMini === 'function' && curKey) updateOutlineMini();
        msg.textContent = st.done ? 'All ' + right + ' in the right place.' : right + ' of ' + chips.length + ' right' + (placed < chips.length ? ', ' + (chips.length - placed) + ' still to place.' : '. Move the red ones.');
      }
      box.querySelector('.dnd-check').addEventListener('click', check);
      box.querySelector('.dnd-reset').addEventListener('click', function () { st.at = {}; st.done = false; chips.forEach(function (c) { tray.appendChild(c); c.classList.remove('ok', 'bad'); }); msg.textContent = ''; save(); });
      if (st.done) check();
    });
  }

  /* ---------- Search every lesson ---------- */
  var searchJump = null;
  function snippet(text, at, len) {
    var a = Math.max(0, at - 60), b = Math.min(text.length, at + len + 80);
    var esc = function (x) { return x.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    return (a ? '…' : '') + esc(text.slice(a, at)) + '<mark>' + esc(text.slice(at, at + len)) + '</mark>' + esc(text.slice(at + len, b)) + (b < text.length ? '…' : '');
  }
  function runSearch(q) {
    var res = document.getElementById('searchRes'), msg = document.getElementById('searchMsg'); res.innerHTML = '';
    q = q.trim(); if (q.length < 2) { msg.textContent = 'Type at least two characters.'; return; }
    var lq = q.toLowerCase(), hits = [];
    lessonKeys().forEach(function (k) {
      document.querySelectorAll('article.lsn[data-lesson="' + k + '"] [data-sec]').forEach(function (sec) {
        var text = sec.textContent.replace(/[☆★]/g, '').replace(/\s+/g, ' '), low = text.toLowerCase(), at = low.indexOf(lq); if (at < 0) return;
        var n = 0, i = at; while (i >= 0) { n++; i = low.indexOf(lq, i + lq.length); }
        hits.push({ k: k, n: +sec.dataset.sec, count: n, html: snippet(text, at, q.length) });
      });
    });
    msg.textContent = hits.length ? hits.length + ' section' + (hits.length === 1 ? '' : 's') + ' mention “' + q + '”' : 'Nothing mentions “' + q + '” yet.';
    hits.slice(0, 60).forEach(function (h) {
      var C = LSN[h.k], li = document.createElement('li'), b = document.createElement('button'); b.type = 'button'; b.className = 'sres';
      b.innerHTML = '<span class="sres-where"><b>' + C.short + '</b> · ' + String(h.n).padStart(2, '0') + ' ' + C.sections[h.n - 1] + (h.count > 1 ? ' <span class="muted">(' + h.count + ')</span>' : '') + '</span><span class="sres-snip">' + h.html + '</span>';
      b.addEventListener('click', function () {
        document.getElementById('searchDlg').close();
        searchJump = { k: h.k, n: h.n, q: q };
        if (curLesson() === h.k) doSearchJump(); else location.hash = '#lesson-' + h.k;
      });
      li.appendChild(b); res.appendChild(li);
    });
  }
  function doSearchJump() {
    var j = searchJump; searchJump = null; if (!j) return;
    var sec = document.querySelector('article.lsn[data-lesson="' + j.k + '"] [data-sec="' + j.n + '"]'); if (!sec) return;
    sec.scrollIntoView();
    if (!window.CSS || !CSS.highlights || typeof Highlight === 'undefined') return;
    var ranges = [], lq = j.q.toLowerCase(), w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      var low = n.nodeValue.toLowerCase(), i = low.indexOf(lq);
      while (i >= 0) { var r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + lq.length); ranges.push(r); i = low.indexOf(lq, i + lq.length); }
    }
    CSS.highlights.set('fd-search', new Highlight(...ranges));
    var first = ranges[0] && ranges[0].getBoundingClientRect();
    if (first && (first.top < 80 || first.bottom > window.innerHeight)) window.scrollBy(0, first.top - window.innerHeight / 3);
    setTimeout(function () { CSS.highlights.delete('fd-search'); }, 8000);
  }
  function initSearch() {
    var dlg = document.getElementById('searchDlg'), inp = document.getElementById('searchIn'), t;
    function open() { if (dlg.open) return; dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''); inp.select(); if (inp.value) runSearch(inp.value); }
    document.getElementById('searchBtn').addEventListener('click', open);
    document.getElementById('searchClose').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    inp.addEventListener('input', function () { clearTimeout(t); t = setTimeout(function () { runSearch(inp.value); }, 120); });
    document.addEventListener('keydown', function (e) {
      var tag = e.target && e.target.tagName;
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(tag) && !(e.target && e.target.isContentEditable))) { e.preventDefault(); open(); }
    });
  }

  /* ---------- Mini player: a playing video follows you down the page ---------- */
  function initMiniPlayer() {
    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var box = en.target, v = box.querySelector('video');
        if (en.isIntersecting) box.classList.remove('mini');
        else if (v && !v.paused && !box.closest('[hidden]')) {
          document.querySelectorAll('.video.mini').forEach(function (x) { if (x !== box) { x.classList.remove('mini'); var o = x.querySelector('video'); if (o) o.pause(); } });
          box.classList.add('mini');
        }
      });
    }, { threshold: 0 });
    document.querySelectorAll('.video').forEach(function (box) {
      if (!box.querySelector('video')) return;
      io.observe(box);
      box.querySelector('.vmini-x').addEventListener('click', function () { box.querySelector('video').pause(); box.classList.remove('mini'); });
    });
  }
  function stopHiddenVideos() {
    document.querySelectorAll('video').forEach(function (v) { if (!v.paused && v.closest('[hidden]')) v.pause(); });
    document.querySelectorAll('.video.mini').forEach(function (x) { if (x.closest('[hidden]')) x.classList.remove('mini'); });
  }

  /* ---------- Video keys: space or k play/pause, ←/→ skip 15 s ---------- */
  var lastVideo = null;
  function onScreen(v) { var b = v.getBoundingClientRect(); return b.bottom > 0 && b.top < window.innerHeight; }
  function initVideoKeys() {
    document.addEventListener('play', function (e) { if (e.target.tagName === 'VIDEO') lastVideo = e.target; }, true);
    document.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var t = e.target, tag = t && t.tagName;
      if (/INPUT|TEXTAREA|SELECT|BUTTON/.test(tag) || (t && t.isContentEditable)) return;
      var v = lastVideo && document.contains(lastVideo) ? lastVideo : null;
      if (!v || v.closest('[hidden]') || (v.paused && !onScreen(v))) return;
      if (e.key === ' ' || e.key === 'k') { e.preventDefault(); if (v.paused) v.play(); else v.pause(); }
      else if (e.key === 'c' && v.dataset.cues) { e.preventDefault(); toggleCC(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        var d = e.key === 'ArrowRight' ? 15 : -15;
        v.currentTime = Math.max(0, Math.min((v.duration || Infinity) - 0.1, v.currentTime + d));
      }
    });
  }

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
    S.lab.x = p[0]; S.lab.y = p[1]; S.lessons.o.labTouched = true;
    document.getElementById('fX').value = p[0]; document.getElementById('fY').value = p[1];
    updateMarker(); refreshPtTable(); save(); updateOutlineMini();
  }


  /* ---------- Practice notes (annotations) ---------- */
  var annot = { open: false, pendingQuote: '', pendingSec: 0, pendingLesson: null };
  function secOf(node) { var e = node && (node.nodeType === 1 ? node : node.parentElement); var s = e && e.closest && e.closest('[data-sec]'); return s ? +s.dataset.sec : 0; }
  function lessonOf(node) { var e = node && (node.nodeType === 1 ? node : node.parentElement); var a = e && e.closest && e.closest('article.lsn'); return a ? a.dataset.lesson : null; }
  function secName(a) {
    var C = LSN[a.lesson || 'o'];
    return C.short + ' · ' + (a.sec ? String(a.sec).padStart(2, '0') + ' ' + C.sections[a.sec - 1] : 'General');
  }
  function allNotes() { return S.annot.filter(function (a) { return (a.text || '').trim() || a.quote; }); }
  function annotCount() { var n = allNotes().length; document.getElementById('notesCount').textContent = n; var nn = document.getElementById('navNotesCount'); if (nn) nn.textContent = n; }
  function noteBubble(a) {
    var li = document.createElement('li'); li.className = 'yb ynote'; li.dataset.id = a.id;
    li.innerHTML = '<div class="yn-top"><button type="button" class="yn-sec"></button><button type="button" class="yn-del" aria-label="Delete note" title="Delete note">\u00d7</button></div>' +
      (a.quote ? '<blockquote class="yn-quote"></blockquote>' : '') + '<div class="yn-text" role="textbox" aria-label="Your note" contenteditable="plaintext-only"></div>';
    var jump = li.querySelector('.yn-sec'); jump.textContent = secName(a);
    if (a.quote) li.querySelector('.yn-quote').textContent = a.quote;
    var t = li.querySelector('.yn-text'); t.textContent = a.text || '';
    t.addEventListener('input', function () { a.text = t.innerText.replace(/\n$/, ''); save(); });
    li.querySelector('.yn-del').addEventListener('click', function () { S.annot = S.annot.filter(function (x) { return x.id !== a.id; }); save(); renderAnnot(); });
    jump.addEventListener('click', function () {
      var k = a.lesson || 'o';
      function go() { var art = document.querySelector('article.lsn[data-lesson="' + k + '"]'), el = art && (a.sec ? art.querySelector('[data-sec="' + a.sec + '"]') : art); if (el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); }
      setPanel(false);
      if (curKey !== k) { location.hash = '#lesson-' + k; setTimeout(go, 80); } else go();
    });
    return li;
  }
  /* Quoted notes stay highlighted in the lesson (CSS Custom Highlight API: no DOM changes). */
  function quoteRange(root, quote) {
    var q = quote.replace(/\u2026$/, '').replace(/\s+/g, ''); if (q.length < 2) return null;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), s = '', map = [], n;
    while ((n = w.nextNode())) {
      if (n.parentElement.closest('svg,script,style,.tshow,.star')) continue;
      for (var i = 0; i < n.nodeValue.length; i++) if (!/\s/.test(n.nodeValue[i])) { s += n.nodeValue[i]; map.push([n, i]); }
    }
    var at = s.indexOf(q); if (at < 0) return null;
    var r = document.createRange(), a = map[at], b = map[at + q.length - 1];
    r.setStart(a[0], a[1]); r.setEnd(b[0], b[1] + 1); return r;
  }
  function markNotes() {
    if (!window.CSS || !CSS.highlights || typeof Highlight === 'undefined') return;
    var ranges = [];
    S.annot.forEach(function (a) {
      if (!a.quote || (a.lesson || 'o') !== curKey) return;
      var art = document.querySelector('article.lsn[data-lesson="' + curKey + '"]'); if (!art) return;
      var r = quoteRange((a.sec && art.querySelector('[data-sec="' + a.sec + '"]')) || art, a.quote) || quoteRange(art, a.quote);
      if (r) ranges.push(r);
    });
    CSS.highlights.set('fd-note', new Highlight(...ranges));
  }
  function renderAnnot() {
    var ol = document.getElementById('npList'), rows = allNotes(), n = rows.length; ol.innerHTML = '';
    rows.forEach(function (a, i) { var li = noteBubble(a), up = n - 1 - i; li.style.setProperty('--step', up % 3); li.style.animationDelay = Math.min(up, 10) * 55 + 'ms'; ol.appendChild(li); });
    ol.scrollTop = ol.scrollHeight;
    annotCount(); if (curKey) markNotes();
  }
  function setPanel(open) {
    annot.open = open;
    document.getElementById('notesPanel').hidden = !open;
    document.getElementById('notesBtn').setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!open) document.getElementById('npMsg').textContent = '';
  }
  function openStack() { closeHighlight(); setPanel(true); renderAnnot(); }
  function pushNote(text, quote, sec, lesson) {
    S.annot.push({ id: 'n' + Date.now(), lesson: lesson || curKey, sec: sec || 0, quote: quote || '', text: text, tag: quote ? 'Idea' : 'Question', at: new Date().toISOString() });
    save(); renderAnnot();
  }
  var hbox = null;
  function closeHighlight() { if (hbox) { hbox.remove(); hbox = null; } }
  function addNote(quote, sec, lesson) {
    var btn = document.getElementById('selBtn'), left = parseFloat(btn.style.left) || 16, top = parseFloat(btn.style.top) || 80;
    closeHighlight(); setPanel(false); btn.hidden = true;
    var sel = window.getSelection(); if (sel) sel.removeAllRanges();
    hbox = document.createElement('form'); hbox.className = 'yb yb-hl';
    hbox.innerHTML = '<input type="text" placeholder="Add a note" aria-label="Add a note" autocomplete="off"><button type="submit" aria-label="Save note">\u2191</button>';
    document.body.appendChild(hbox);
    hbox.style.left = Math.max(8, Math.min(window.innerWidth - hbox.offsetWidth - 8, left - 60)) + 'px';
    hbox.style.top = top + window.scrollY + 'px';
    var input = hbox.querySelector('input'); input.focus({ preventScroll: true });
    hbox.addEventListener('submit', function (e) { e.preventDefault(); var text = input.value.trim(); if (!text) return; pushNote(text, quote, sec, lesson); closeHighlight(); });
  }
  function sendNote(e) {
    e.preventDefault();
    var input = document.getElementById('npText'), text = input.value.trim(); if (!text) return;
    input.value = ''; pushNote(text, '', 0, curKey);
  }
  function copyNotes() {
    var msg = document.getElementById('npMsg'), rows = allNotes();
    if (!rows.length) { msg.textContent = 'No notes to copy.'; return; }
    var txt = 'Font Development, practice notes\n\n' + rows.map(function (a, i) {
      return (i + 1) + '. ' + secName(a) + (a.quote ? '\n   Quote: “' + a.quote + '”' : '') + '\n   ' + (a.text || '(no text)');
    }).join('\n\n');
    function ok() { msg.textContent = 'Copied ' + rows.length + ' notes. Paste them into the chat.'; }
    function fallback() {
      var t = document.createElement('textarea'); t.value = txt; t.style.position = 'fixed'; t.style.opacity = 0; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); ok(); } catch (e) { msg.textContent = 'Copy blocked. Use Export backup on the dashboard instead.'; } t.remove();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, fallback); else fallback();
  }
  function initAnnot() {
    var btn = document.getElementById('notesBtn'), selBtn = document.getElementById('selBtn'), body = document.getElementById('lessonBody'), timer;
    btn.addEventListener('click', function () { if (annot.open) setPanel(false); else openStack(); });
    document.getElementById('npCopy').addEventListener('click', copyNotes);
    document.getElementById('npNew').addEventListener('submit', sendNote);
    document.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; closeHighlight(); if (annot.open) { setPanel(false); btn.focus(); } });
    document.addEventListener('mousedown', function (e) { if (hbox && !hbox.contains(e.target)) closeHighlight(); });
    window.addEventListener('hashchange', closeHighlight);
    document.addEventListener('selectionchange', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        if (route() !== 'lesson') { selBtn.hidden = true; return; }
        var sel = window.getSelection();
        if (!sel || sel.isCollapsed || !sel.rangeCount) { if (document.activeElement !== selBtn) selBtn.hidden = true; return; }
        var r = sel.getRangeAt(0);
        if (!body.contains(r.commonAncestorContainer) || /INPUT|TEXTAREA|SELECT/.test((r.commonAncestorContainer.nodeType === 1 ? r.commonAncestorContainer : r.commonAncestorContainer.parentElement).tagName)) { selBtn.hidden = true; return; }
        var q = sel.toString().replace(/\s+/g, ' ').trim();
        if (q.length < 2) { selBtn.hidden = true; return; }
        annot.pendingQuote = q.length > 280 ? q.slice(0, 277) + '…' : q; annot.pendingSec = secOf(r.commonAncestorContainer); annot.pendingLesson = lessonOf(r.commonAncestorContainer);
        var b = r.getBoundingClientRect();
        selBtn.hidden = false;
        var w = selBtn.offsetWidth || 90;
        selBtn.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, b.left + b.width / 2 - w / 2)) + 'px';
        selBtn.style.top = Math.max(64, b.top - 52) + 'px';
      }, 150);
    });
    selBtn.addEventListener('mousedown', function (e) { e.preventDefault(); });
    selBtn.addEventListener('click', function () { addNote(annot.pendingQuote, annot.pendingSec, annot.pendingLesson); });
    renderAnnot();
  }


  /* ---------- Term fill visuals ---------- */
  var FILLS = {
    em: [[0, 1000, -200, 800, 'u']], baseline: [[0, 1000, -12, 12, 'r']], origin: [[-30, 30, -30, 30, 'r']],
    xh: [[0, 1000, 0, 500, 'u']], cap: [[0, 1000, 0, 700, 'u']], asc: [[0, 1000, 0, 750, 'u']], desc: [[0, 1000, -200, 0, 'd']],
    ink: [], bounds: [[100, 600, 0, 700, 'r']], adv: [[0, 700, 0, 700, 'r']], lsb: [[0, 100, 0, 700, 'r']], rsb: [[600, 700, 0, 700, 'r']],
    spacing: [[0, 100, 0, 700, 'r'], [600, 700, 0, 700, 'r']]
  };
  var TERM_KEYS = { 'Em square': 'em', 'Baseline': 'baseline', 'Origin': 'origin', 'x-height': 'xh', 'Cap height': 'cap', 'Ascender': 'asc', 'Descender': 'desc',
    'Ink': 'ink', 'Ink bounds': 'bounds', 'xMin, xMax, yMin, yMax': 'bounds', 'Advance': 'adv', 'Next origin': 'adv',
    'Left side bearing (LSB)': 'lsb', 'Right side bearing (RSB)': 'rsb', 'Spacing': 'spacing' };
  var REF_KEYS = { upm: 'em', origin: 'origin', baseline: 'baseline', xh: 'xh', cap: 'cap', adv: 'adv', lsb: 'lsb', rsb: 'rsb', ink: 'bounds' };
  function termFig(key, label) {
    var f = document.createElement('figure'); f.className = 'sfig tfig';
    var svg = el('svg', { viewBox: '0 0 440 300', role: 'img', 'aria-label': 'The H with the space for ' + label + ' filled in' });
    f.appendChild(svg);
    var g = SHEET, c = g.sz / 10, by = g.oy + g.sz * 0.8;
    function X(u) { return g.ox + u / 100 * c; } function Y(u) { return by - u / 100 * c; }
    sheetPage(svg); gridLines(svg, 10, 1);
    svg.appendChild(el('polygon', { points: BLOCK_H.map(function (p) { return X(p[0]) + ',' + Y(p[1]); }).join(' '), fill: '#e8e8e6', stroke: '#111', 'stroke-width': 1.5, class: key === 'ink' ? 'tfill tfill-r tfill-ink' : '' }));
    FILLS[key].forEach(function (r) {
      svg.appendChild(el('rect', { x: X(r[0]), y: Y(r[3]), width: X(r[1]) - X(r[0]), height: Y(r[2]) - Y(r[3]), fill: COL.ink, 'fill-opacity': 0.35, class: 'tfill tfill-' + r[4] }));
    });
    sheetOutline(svg); sheetBaseLine(svg); sheetOrigin(svg);
    var cap = document.createElement('figcaption'); cap.textContent = 'Filled = ' + label; f.appendChild(cap);
    return f;
  }
  function initTermFigs() {
    document.querySelectorAll('#lessonBody ul.terms li > b').forEach(function (b) {
      var name = b.textContent.trim(), key = TERM_KEYS[name]; if (!key) return;
      var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'tshow';
      btn.setAttribute('aria-label', 'Show ' + name); btn.setAttribute('aria-pressed', 'false'); b.appendChild(btn);
      btn.addEventListener('click', function () {
        var ul = b.closest('ul'), on = btn.getAttribute('aria-pressed') !== 'true';
        ul.querySelectorAll('.tshow').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
        if (ul.nextElementSibling && ul.nextElementSibling.classList.contains('tfig')) ul.nextElementSibling.remove();
        if (on) { btn.setAttribute('aria-pressed', 'true'); ul.after(termFig(key, name)); }
      });
    });
  }


  /* ---------- Reference: gathered terms ---------- */
  function renderGathered() {
    var host = document.getElementById('gathered'); if (!host) return;
    host.innerHTML = '';
    var seen = {}, must = S.must || {}, f = (document.getElementById('termFilter').value || '').trim().toLowerCase(), only = document.getElementById('mustOnly').checked;
    var nMust = Object.keys(must).length;
    document.getElementById('mustCount').textContent = nMust ? '(' + nMust + ')' : '';
    lessonKeys().forEach(function (k) {
      var rows = [];
      document.querySelectorAll('article.lsn[data-lesson="' + k + '"] [data-sec]').forEach(function (sec) {
        if (S.lessons[k].read.indexOf(+sec.dataset.sec) < 0) return;
        sec.querySelectorAll('ul.terms li').forEach(function (li) {
          var b = li.querySelector('b'), d = li.querySelector('span'); if (!b || !d) return;
          var name = termName(b), def = d.textContent.trim(); if (seen[name]) return; seen[name] = 1;
          if (only && !must[name]) return;
          if (f && (name + ' ' + def).toLowerCase().indexOf(f) < 0) return;
          rows.push([name, def]);
        });
      });
      if (!rows.length) return;
      var h = document.createElement('h3'); h.textContent = LSN[k].label + ' · ' + LSN[k].title; host.appendChild(h);
      var grid = document.createElement('div'); grid.className = 'gath';
      rows.forEach(function (r) {
        var c = document.createElement('div'); c.className = 'gcard';
        var t = document.createElement('b'); t.textContent = r[0]; t.insertBefore(starBtn(r[0]), t.firstChild); var p = document.createElement('p'); p.textContent = r[1]; c.appendChild(t); c.appendChild(p);
        if (TERM_KEYS[r[0]]) c.appendChild(termFig(TERM_KEYS[r[0]], r[0]));
        grid.appendChild(c);
      });
      host.appendChild(grid);
    });
    if (!host.children.length) host.innerHTML = '<p class="muted">' + (only ? 'No Must know terms yet. Star ☆ a term to add it.' : f ? 'No terms match “' + f.replace(/[<&]/g, '') + '”.' : 'Nothing yet. Terms appear here as you read each lesson section.') + '</p>';
  }
  /* ---------- Must know: starred terms ---------- */
  function lessonKeys() { var o = ['0']; for (var i = 1; i <= NLESSONS; i++) if (document.querySelector('article.lsn[data-lesson="' + i + '"]')) o.push(String(i)); return o; }
  function termName(b) { var c = b.cloneNode(true); c.querySelectorAll('button').forEach(function (x) { x.remove(); }); return c.textContent.trim(); }
  function starBtn(name) {
    var on = !!(S.must && S.must[name]), btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'star'; btn.dataset.term = name;
    paintStar(btn, on);
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      S.must = S.must || {};
      if (S.must[name]) delete S.must[name]; else S.must[name] = Date.now();
      save();
      document.querySelectorAll('.star').forEach(function (x) { if (x.dataset.term === name) paintStar(x, !!S.must[name]); });
      var c = document.getElementById('mustCount'), n = Object.keys(S.must).length; if (c) c.textContent = n ? '(' + n + ')' : '';
    });
    return btn;
  }
  function paintStar(btn, on) {
    btn.textContent = on ? '★' : '☆';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.setAttribute('aria-label', (on ? 'Remove ' : 'Add ') + btn.dataset.term + (on ? ' from' : ' to') + ' Must know');
    btn.title = on ? 'In Must know' : 'Add to Must know';
  }
  function initStars() {
    document.querySelectorAll('#lessonBody ul.terms li > b').forEach(function (b) { if (!b.querySelector('.star')) b.insertBefore(starBtn(termName(b)), b.firstChild); });

  }

  function renderNotesView() {
    var rows = allNotes(), box = document.getElementById('nvList'), lede = document.getElementById('nvLede'); box.innerHTML = '';
    var groups = {}; rows.forEach(function (a) { var k = a.lesson || 'o'; (groups[k] = groups[k] || []).push(a); });
    var keys = Object.keys(groups).sort(function (x, y) { return (x === 'o' ? 99 : +x) - (y === 'o' ? 99 : +y); });
    lede.textContent = rows.length ? rows.length + (rows.length === 1 ? ' note' : ' notes') + ' across ' + keys.length + (keys.length === 1 ? ' lesson' : ' lessons') + '. Select a note\u2019s label to jump to that spot.' : 'No notes yet. Highlight text in any lesson and choose Add note.';
    keys.forEach(function (k) {
      var g = groups[k].slice().sort(function (p, q) { return String(q.at).localeCompare(String(p.at)); });
      var sec = document.createElement('section'); sec.className = 'nv-group';
      var h = document.createElement('h2'); h.textContent = LSN[k].label + ' (' + g.length + ')'; sec.appendChild(h);
      g.forEach(function (a) {
        var d = document.createElement('article'); d.className = 'nv-note';
        var top = document.createElement('div'); top.className = 'nv-top';
        var jump = document.createElement('a'); jump.className = 'nv-jump'; jump.href = '#lesson-' + k; jump.textContent = secName(a);
        jump.addEventListener('click', function () { setTimeout(function () { var art = document.querySelector('article.lsn[data-lesson="' + k + '"]'), el = art && (a.sec ? art.querySelector('[data-sec="' + a.sec + '"]') : null); if (el) el.scrollIntoView(); }, 150); });
        var meta = document.createElement('span'); meta.className = 'nv-meta';
        var dt = a.at ? new Date(a.at) : null; meta.textContent = (a.tag || 'Note') + (dt && !isNaN(dt) ? ' \u00b7 ' + dt.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : '');
        top.appendChild(jump); top.appendChild(meta); d.appendChild(top);
        if (a.quote) { var q = document.createElement('blockquote'); q.textContent = a.quote; d.appendChild(q); }
        var p = document.createElement('p'); p.textContent = a.text || ''; d.appendChild(p);
        sec.appendChild(d);
      });
      box.appendChild(sec);
    });
    annotCount();
  }

  /* ---------- Routing ---------- */
  function curLesson() {
    var h = location.hash, m = /^#lesson-([1-9]\d?|0|o)(?![A-Za-z0-9])/.exec(h);
    var key = m ? m[1] : /^#start/.test(h) ? '0' : null;
    /* Unwritten lessons have no article yet: treat their links as the dashboard. */
    return key !== null && document.querySelector('article.lsn[data-lesson="' + key + '"]') ? key : null;
  }
  function route() { return curLesson() !== null ? 'lesson' : /^#reference/.test(location.hash) ? 'reference' : /^#notes/.test(location.hash) ? 'notes' : 'dashboard'; }
  var lessonReady = false;
  function show() {
    var r = route();
    document.getElementById('view-dashboard').hidden = r !== 'dashboard';
    document.getElementById('view-lesson').hidden = r !== 'lesson';
    document.getElementById('view-reference').hidden = r !== 'reference';
    document.getElementById('view-notes').hidden = r !== 'notes';
    var nl = document.getElementById('navLesson'); nl.href = '#lesson-' + S.last; nl.textContent = LSN[S.last].label;
    var navKey = /^#videos/.test(location.hash) ? 'videos' : r;
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.setAttribute('aria-current', a.dataset.nav === navKey ? 'page' : 'false'); });
    stopObserving(); pauseAnims(); stopHiddenVideos();
    document.getElementById('notesBtn').hidden = r !== 'lesson';
    if (r !== 'lesson') { setPanel(false); document.getElementById('selBtn').hidden = true; }
    if (r === 'notes') {
      renderNotesView(); document.title = 'All notes \u00b7 Font Development'; window.scrollTo(0, 0);
    } else if (r === 'dashboard') {
      renderDashboard(); document.title = 'Font Development'; window.scrollTo(0, 0);
      // #videos is a shareable link straight to the video series
      if (/^#videos/.test(location.hash)) setTimeout(function () { var v = document.getElementById('series'); if (v) v.previousElementSibling.previousElementSibling.scrollIntoView(); }, 30);
    } else if (r === 'reference') {
      if (!ref.ready) { initReference(); decorateIcons(); }
      renderGathered(); applyDragMode(); drawEdges(); document.title = 'Reference · Font Development'; window.scrollTo(0, 0);
    } else {
      curKey = curLesson();
      if (curKey !== 'o' && S.last !== curKey) { S.last = curKey; save(); nl.href = '#lesson-' + S.last; nl.textContent = LSN[S.last].label; }
      document.querySelectorAll('article.lsn').forEach(function (a) { a.hidden = a.dataset.lesson !== curKey; });
      if (!lessonReady) {
        lessonReady = true;
        initOutlineEvents(); initSide(); initLab(); initPaper(); initExercises(); initQuizzes(); initNotes(); initStatic(); initAnims(); initVideo(); decorateIcons(); initAnnot(); initTermFigs(); initFigSteps(); initStars(); initDnd(); initExplode();
      }
      buildOutline(); updateOutlineMini(); setCurrent(1); renderAnnot(null);
      document.title = LSN[curKey].label + ' · Font Development';
      if (searchJump && searchJump.k === curKey) doSearchJump(); else restoreSpot();
      startObserving();
      if (ref.jump) { var j = ref.jump; ref.jump = null; setTimeout(function () { var t = document.getElementById(j); if (t) t.scrollIntoView(); }, 30); }
    }
  }

  // Installable on phones: register the offline helper on the live site only (the Mac app loads file:// and updates itself).
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () {});
  document.addEventListener('DOMContentLoaded', function () {
    saveEl = document.getElementById('saveState');
    initBackup();
    initSync();
    initLessonVideos(); renderSeries(); initCC(); initVideoKeys(); initMiniPlayer(); initSearch();
    ['termFilter', 'mustOnly'].forEach(function (id) { document.getElementById(id).addEventListener('input', renderGathered); });
    window.addEventListener('hashchange', show);
    if (!location.hash) history.replaceState(null, '', '#dashboard');
    show();
  });
})();
