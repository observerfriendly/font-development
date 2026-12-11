#!/usr/bin/env python3
"""Add (or replace) one lesson from a JSON spec: article in index.html, LSN entry, AVAILABLE flag and quiz in app.js.

Usage: python3 tools/add_lesson.py lessons/10.json

Spec shape (see lessons/*.json):
  n, lede, pill [kind, level], readMin, rowIcon,
  sections: [{title, icon, pill [kind, level], blocks: [[type, value], ...]}]  (block types below)
  recap: [str], quiz: [{q, a, why}]
Block types: words [[term, definition]], think, real (html), why, setup, skip (adds a Later pill),
             draw [steps] (adds a paper checkbox), source [[label, url]], html [label, html], place {id, prompt, zones, items}, explode {hint, layers}.
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PILL_NAMES = {'must': ('fp-must', 'Must know'), 'good': ('fp-good', 'Good to know'), 'later': ('fp-later', 'Later')}


def pill(kind, level):
    cls, name = PILL_NAMES[kind]
    dots = '●' * level + '○' * (3 - level)
    return (f'<span class="fpill {cls}" title="Difficulty {level} of 3"><b>{name}</b>'
            f'<i aria-hidden="true">{dots}</i><span class="sr">Difficulty {level} of 3</span></span>')


def blk(label, body, extra=''):
    return f'    <div class="blk{extra}"><p class="lbl">{label}</p><div class="bd">{body}</div></div>'


class Builder:
    """Turns block specs into markup; tracks paper drawings so each gets a unique p1, p2... id."""

    def __init__(self):
        self.paper = []

    def block(self, kind, value):
        if kind == 'words':
            return blk('Words', '<ul class="terms">' + ''.join(f'<li><b>{t}</b><span>{d}</span></li>' for t, d in value) + '</ul>')
        if kind in ('think', 'why', 'setup'):
            label = {'think': 'Think of it as', 'why': 'Why it matters', 'setup': 'Set it up'}[kind]
            return blk(label, f'<p>{value}</p>')
        if kind == 'real':
            return blk('Real output', value)
        if kind == 'skip':
            return blk('Skip for now', f'<p>{pill("later", 3)} {value}</p>')
        if kind == 'draw':
            pid = f'p{len(self.paper) + 1}'
            self.paper.append(pid)
            steps = ''.join(f'<li>{s}</li>' for s in value)
            return blk('Draw it', f'<ol class="do">{steps}</ol><label class="tick"><input type="checkbox" class="paper" data-p="{pid}"> I drew this on paper</label>', ' draw')
        if kind == 'source':
            links = ' · '.join(f'<a href="{u}" target="_blank" rel="noopener">{t} ↗</a>' for t, u in value)
            return blk('Source', f'<p class="small muted">{links}</p>')
        if kind == 'html':
            return blk(value[0], value[1])
        if kind == 'explode':
            # value: {hint, layers: [{label, hue, body, text}]} -> 3D exploded view (app.js initExplode)
            import html as _h
            return blk('Pull it apart', f'<div class="xv" data-xv="{_h.escape(json.dumps(value, ensure_ascii=False), quote=True)}"></div>', ' xvb')
        if kind == 'place':
            # value: {id, prompt, zones: [label], items: [[text, zoneIndex]]} -> drag-and-drop sorter (app.js initDnd)
            import html as _h
            return blk('Place it', f'<div class="dnd" data-dnd="{_h.escape(json.dumps(value, ensure_ascii=False), quote=True)}"></div>', ' place')
        raise ValueError(f'unknown block type {kind}')


def module_of(n, app_js):
    names = re.findall(r"'([^']+)'", re.search(r'var MODULES = \[(.*?)\];', app_js, re.S).group(1))
    groups = json.loads(re.search(r'var MODULE_LESSONS = (\[.*?\]);', app_js, re.S).group(1))
    for i, g in enumerate(groups):
        if n in g:
            return i + 1, names[i]
    raise ValueError(f'lesson {n} not in MODULE_LESSONS')


def lesson_title(n, app_js):
    titles = re.findall(r"'((?:[^'\\]|\\.)*)'", re.search(r'var LESSONS = \[(.*?)\];', app_js, re.S).group(1))
    return titles[n - 1].replace("\\'", "'")


def build_article(spec, app_js, b):
    n = spec['n']
    mnum, mname = module_of(n, app_js)
    nn = f'{n:02d}'
    out = [f'<article class="lsn" data-lesson="{n}" hidden>',
           f'  <p class="eyebrow">Module {mnum:02d} · {mname} · Lesson {nn}</p>',
           f'  <h1>{lesson_title(n, app_js)}</h1>',
           f'  <p class="fp-row">{pill(*spec["pill"])}</p>',
           f'  <p class="lede">{spec["lede"]}</p>',
           '  <div class="meta"><span class="meta-stages"></span></div>', '']
    for i, sec in enumerate(spec['sections'], 1):
        out += [f'  <section id="a{n}s{i}" data-sec="{i}">',
                f'    <h2 class="sec-h"><span class="num">{i:02d}</span> {sec["title"]}</h2>',
                f'    <p class="fp-row">{pill(*sec["pill"])}</p>']
        out += [b.block(k, v) for k, v in sec['blocks']]
        out += ['  </section>', '']
    last = len(spec['sections']) + 1
    count = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'][len(spec['quiz'])]
    recap = ''.join(f'<li>{r}</li>' for r in spec['recap'])
    out += [f'  <section id="a{n}s{last}" data-sec="{last}">',
            f'    <h2 class="sec-h"><span class="num">{last:02d}</span> Check it and recap</h2>',
            f'    <p>{count} short questions. Your answers are saved as you type and graded when you press Submit.</p>',
            f'    <form class="quizf" data-quiz="{n}" novalidate>',
            '      <ol class="qs"></ol>',
            '      <p class="row"><button class="btn btn-p" type="submit">Submit answers</button><button class="btn btn-s quiz-reset" type="button">Clear answers</button><span class="quiz-msg" role="status" aria-live="polite"></span></p>',
            '    </form>',
            blk('You now know', f'<ul class="plain">{recap}</ul>'),
            blk('Finish', f'<p class="row"><button class="btn btn-p lcomplete" data-complete="{n}" type="button" aria-pressed="false">Mark lesson complete</button><span class="muted small">Only you can mark this. It is not automatic.</span></p>'),
            '  </section>', '</article>', '']
    return '\n'.join(out)


def js_str(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"


def update_app(app_js, spec, paper):
    n = spec['n']
    secs = [s['title'] for s in spec['sections']] + ['Check it and recap']
    icons = [s.get('icon', 'note') for s in spec['sections']] + ['check']
    entry = (f"    '{n}': {{ label: 'Lesson {n:02d}', short: 'L{n:02d}', title: LESSONS[{n - 1}], crumb: 'Module 00', "
             f"sections: [{', '.join(js_str(s) for s in secs)}], readMin: {spec.get('readMin', 4)}, "
             f"paper: [{', '.join(js_str(p) for p in paper)}], exReq: false, rowIcon: {js_str(spec['rowIcon'])}, "
             f"icons: [{', '.join(js_str(i) for i in icons)}] }},\n")
    app_js, k = re.subn(rf"    '{n}': \{{ label: 'Lesson {n:02d}'.*?\}},\n", lambda m: entry, app_js, count=1)
    assert k == 1, 'LSN entry not found'
    avail = re.search(r'var AVAILABLE = \{(.*?)\};', app_js)
    keys = sorted({int(x) for x in re.findall(r'(\d+): true', avail.group(1))} | {n})
    app_js = app_js.replace(avail.group(0), 'var AVAILABLE = { ' + ', '.join(f'{x}: true' for x in keys) + ' };')
    quiz = f"    '{n}': [\n" + ',\n'.join(
        f"      {{ q: {js_str(q['q'])}, a: {q['a']}, why: {js_str(q['why'])} }}" for q in spec['quiz']) + '\n    ],\n'
    app_js = re.sub(rf"    '{n}': \[\n.*?\n    \],\n", '', app_js, count=1, flags=re.S)  # replace if present
    return app_js.replace('  var QUIZ_SETS = {\n', '  var QUIZ_SETS = {\n' + quiz, 1)


def main(path):
    spec = json.loads(Path(path).read_text())
    index, app = ROOT / 'index.html', ROOT / 'app.js'
    html, app_js = index.read_text(), app.read_text()
    b = Builder()
    article = build_article(spec, app_js, b)
    n = spec['n']
    html = re.sub(rf'<article class="lsn" data-lesson="{n}" hidden>.*?</article>\n', '', html, count=1, flags=re.S)
    anchor = '<article class="lsn" data-lesson="o" hidden>'
    html = html.replace(anchor, article + anchor, 1)
    index.write_text(html)
    app.write_text(update_app(app_js, spec, b.paper))
    print(f'Lesson {n:02d}: {len(spec["sections"])} sections, {len(b.paper)} drawings, {len(spec["quiz"])} questions')


if __name__ == '__main__':
    main(sys.argv[1])
