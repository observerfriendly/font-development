// Open one lesson headlessly and check it: breadcrumb, sections, Watch block, quiz grading, page errors.
// Usage: NODE_PATH=$(npm root -g) node tools/check_lesson.cjs 10 [screenshot.png]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const n = process.argv[2], shot = process.argv[3];
  const spec = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'lessons', n + '.json'), 'utf8'));
  const url = 'file://' + path.resolve(__dirname, '..', 'index.html');
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1300, height: 900 } });
  const errors = [];
  page.on('pageerror', e => errors.push(String(e)));

  await page.goto(url + '#lesson-' + n);
  await page.waitForTimeout(700);
  const art = 'article.lsn[data-lesson="' + n + '"]';
  const crumb = (await page.innerText('#crumb')).replace(/\s+/g, ' ');
  const sections = await page.$$eval(art + ' section', s => s.length);
  const watch = await page.$$eval(art + ' .watch figcaption', f => f.map(x => x.innerText).join(' | '));

  const form = await page.$('form[data-quiz="' + n + '"]');
  const inputs = await form.$$('input');
  for (let i = 0; i < inputs.length; i++) await inputs[i].fill(String(spec.quiz[i].a));
  await form.$eval('button[type=submit]', b => b.click());
  await page.waitForTimeout(300);
  const quiz = await form.$eval('.quiz-msg', m => m.innerText);

  if (shot) await page.screenshot({ path: shot, fullPage: true });
  console.log(JSON.stringify({ lesson: n, crumb, sections, watch: watch || '(none)', quiz, errors }));
  await browser.close();
  process.exit(errors.length || !quiz.includes(spec.quiz.length + ' of ' + spec.quiz.length) ? 1 : 0);
})();
