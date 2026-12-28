// Rebuilds the link preview picture (public/og.png) from the home page. Run after a build.
import { preview } from 'astro';
import { chromium } from 'playwright-core';

const server = await preview({ root: '.', server: { port: 4330 }, logLevel: 'error' });
const browser = await chromium.launch({ channel: 'chrome' });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' });
await page.goto(`http://localhost:${server.port}/`, { waitUntil: 'networkidle' });
// Only the name, the headline and the drawing.
await page.addStyleTag({
  content: `
    nav { position: absolute; top: 28px; left: 0; }
    nav a { display: none; }
    nav a:first-child { display: inline-flex; font-size: 42px; }
    .hero { height: 630px; padding-block: 0; }
    .hero .txt { width: 50%; }
    .hero h1 { font-size: 66px; line-height: 1.1; }
    .hero p, .hero .acts, .hero .sig, #zigzag, main > :not(.hero), footer { display: none; }
    #eeg { width: 50%; }
  `,
});
await page.waitForTimeout(500);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
await server.stop();
