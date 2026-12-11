// Whole-app sweep: page errors, dead internal links, and horizontal overflow at phone and desktop widths.
// Usage: NODE_PATH=$(npm root -g) node tools/sweep.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
  const browser = await chromium.launch();
  const problems = [];
  for (const vp of [{ width: 390, height: 844, name: 'phone' }, { width: 1300, height: 900, name: 'desktop' }]) {
    const page = await browser.newPage({ viewport: vp });
    page.on('pageerror', e => problems.push(vp.name + ' pageerror: ' + e));
    const routes = ['', '#lesson-o'].concat(Array.from({ length: 30 }, (_, i) => '#lesson-' + (i + 1)));
    for (const r of routes) {
      await page.goto(url + r); await page.waitForTimeout(250);
      const over = await page.evaluate(() => {
        const W = document.documentElement.clientWidth, bad = [];
        document.querySelectorAll('body *').forEach(el => {
          const b = el.getBoundingClientRect();
          if (b.width && b.right > W + 2 && getComputedStyle(el).position !== 'fixed' && !el.closest('pre, .scroll, code, table')) bad.push(el.tagName + '.' + el.className + ' ' + Math.round(b.right));
        });
        return { scroll: document.documentElement.scrollWidth > W + 2, bad: bad.slice(0, 3) };
      });
      if (over.scroll) problems.push(vp.name + ' ' + (r || 'dashboard') + ' overflows: ' + over.bad.join(' | '));
      const dead = await page.evaluate(() => [...document.querySelectorAll('a[href^="#lesson-"]')]
        .map(a => a.getAttribute('href')).filter(h => !document.querySelector('article.lsn[data-lesson="' + h.slice(8) + '"]')));
      if (dead.length) problems.push((r || 'dashboard') + ' dead links: ' + [...new Set(dead)].join(','));
    }
    await page.close();
  }
  console.log(problems.length ? problems.join('\n') : 'no problems');
  await browser.close();
})();
