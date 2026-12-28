// Mobile Lighthouse scores for each page of the built site.
import { launch } from 'chrome-launcher';
import lighthouse from 'lighthouse';
import { preview } from 'astro';

const server = await preview({ root: '.', server: { port: 4329 }, logLevel: 'error' });
const chrome = await launch({ chromeFlags: ['--headless=new'] });
let failed = false;
for (const path of ['/', '/research/', '/projects/', '/robotics/']) {
  const { lhr } = await lighthouse(`http://localhost:${server.port}${path}`, { port: chrome.port, logLevel: 'error' });
  const scores = Object.values(lhr.categories).map((c) => [c.title, Math.round(c.score * 100)]);
  if (scores.some(([, s]) => s < 90)) failed = true;
  console.log(path, scores.map(([t, s]) => `${t} ${s}`).join(', '));
  for (const a of Object.values(lhr.audits))
    if (a.score !== null && a.score < 0.9 && a.scoreDisplayMode !== 'informative') console.log('   -', a.id, a.displayValue ?? '');
}
await chrome.kill();
await server.stop();
process.exit(failed ? 1 : 0);
