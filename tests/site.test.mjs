import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, extname } from 'node:path';
import { preview } from 'astro';
import { chromium } from 'playwright-core';
import AxeBuilder from '@axe-core/playwright';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';

const PAGES = ['/', '/research/', '/projects/', '/robotics/', '/projects/seizurecast/'];
let server, browser, base;

before(async () => {
  server = await preview({ root: '.', server: { port: 4328 }, logLevel: 'error' });
  base = `http://localhost:${server.port}`;
  browser = await chromium.launch({ channel: 'chrome' });
});
after(async () => { await browser?.close(); await server?.stop(); });

async function open(path, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
  await page.goto(base + path, { waitUntil: 'networkidle' });
  return { page, context, errors };
}
const flat = (s) => s.replace(/\s+/g, ' ');

// Copy from SPEC.md section 4, as revised on 2027-01-01.
const COPY = {
  '/': [
    'I build and stress-test AI for brain signals and robots.',
    'First-year student in San Jose, researching seizure prediction with UC San Diego’s Swartz Center and building safety software for a simulated humanoid. Hackathon winner. Seeking a summer 2027 internship in machine learning or robotics software.',
    'Resume', 'Get in touch', 'See the work', 'Experience',
    'I build models that look for the minutes before a seizure in scalp EEG, using pretrained models like REVE.',
    'I work with a robotics team on safety software for a simulated humanoid, so it holds back when it isn’t sure.',
    'Read the case study', 'Try the demo', 'More',
    'Swartz Center, UC San Diego', 'Computational Neuroscience Research Intern, August 2026 to present',
    'World Trade Factory', 'Robotics Humanoid Engineer, October 2026 to present',
    'First place at a hackathon: AI agents debate your startup idea.', 'Testing whether EEG can show the run-up to a seizure.',
    'Finds sleep stages in brain recordings without labels.', 'A small language for describing and simulating neurons.',
    'A browser game that measures planning against habit.', 'Compares how mice and neural networks see images.',
    'Seizure forecasting from raw EEG, and the inflated result I caught.', 'Answers questions using what was true on a given date.',
    'NASA Ames Research Center', 'Astrobiology Student Intern', 'Astrobiology Student Intern Program, Red Bluff, California, August 2024 to May 2025',
    'I collaborated with a NASA research team on a planetary analog study comparing Lassen Volcanic National Park geology to Mars surface conditions, collecting and analyzing field data.',
    'Summer STEM Academic Superstar Award, June 2024', 'Object Detection for Self-Driving Cars, June 2025', 'Introduction to Programming with Python',
    'Evergreen Valley College, computer science, since August 2026', 'San Jose City College, cognitive science, since August 2026',
    'I plan to transfer in fall 2027 for a B.S. in cognitive science and electrical engineering, and to graduate in May 2030.',
    'Python, TypeScript, JavaScript, SQL, Java, C, C++, HTML/CSS, MATLAB',
    'PyTorch, TensorFlow, Hugging Face, NumPy, SciPy, pandas, scikit-learn, PyMC, MNE, YASA, AllenSDK, ROS2, MuJoCo',
    'React, Vite, Node.js, FastAPI, Streamlit', 'Git, GitHub Actions, Docker, pytest, Google Cloud Platform, n8n',
    'Let’s work together', 'Hiring interns?', 'I’m looking for a summer 2027 internship in machine learning or robotics software.',
    'Running a lab or research project?', 'I’d like to contribute to work on EEG, neurotechnology, or robots that handle uncertainty well.',
    'bhargdb@gmail.com', 'Click the email to copy it.', 'LinkedIn', 'GitHub', 'Resume', 'Download PDF', 'Bharg Patel, San Jose, California',
  ],
  '/research/': [
    'Swartz Center, UC San Diego', 'Computational Neuroscience Research Intern, August 2026 to present',
    'At the Swartz Center I work on EEG signal processing for deep learning, focused on seizure prediction.',
    'Seizure Prediction', 'classifying segments of EEG as preictal or interictal',
    'Foundation Models', 'instead of training everything from scratch.',
    'Can a frozen EEG model spot the run-up to a seizure?',
    'Research code', 'A linear head on REVE, a frozen EEG foundation model, separating the 5 minutes before a seizure from recordings without seizures. One patient (CHB-MIT chb01). Train, validation and test are split by recording file.',
    'Raw EEG', 'One patient’s recordings from the public CHB-MIT scalp EEG dataset', 'Resampled to 200 Hz and cut into 10 second pieces',
    'REVE turns each window into features', 'Before a seizure, or a recording without one',
    'No result yet: the code is written but has not scored the test set.',
  ],
  '/projects/': [
    'Brain signals, neuron models, behavior and AI tools.', 'Featured', 'More',
    'Testing whether EEG can show the run-up to a seizure.', 'More on the Research page',
    'Sleep has stages. SleepStates tries to find them from one EEG channel without being told the answers, then compares what it found with expert labels from the public Sleep-EDF dataset.',
    'I wrote the PCA, Gaussian mixture and hidden Markov models from scratch in NumPy.',
    'You write a neuron model as a few equations in a small text format, and NeuronLab turns it into code that runs. The examples include FitzHugh–Nagumo, Hodgkin–Huxley and Izhikevich neurons.',
    'Benchmark: the Numba backend ran 10,000 neurons for 1 second of simulated time in 4.48 s (best of 3, one CPU core, after compiling).',
    'Do you plan ahead, or repeat what paid off last time? TwoMinds is a browser version of the Daw two-step task that separates the two.',
    'Models fitted to each person’s choices estimate how much they plan, to test whether time pressure lowers it.',
    'Recovery check: across 100 simulated participants, the planning weight was recovered with r = 0.72 at 400 trials and r = 0.64 at 200.',
    'When a mouse looks at a picture, how much of its brain response can a neural network predict?',
    'The pipeline is built to compare six visual areas, using public Allen Brain Observatory data, with the layers of ResNet-18.',
    'An end-to-end seizure forecasting prototype I built solo', 'A version that saw no EEG at all scored just as high, so the gain was a shortcut and I threw it out.',
    'VC Gauntlet won first place', 'Six AI agents sit as an investment committee. You submit a startup idea, they debate it live, and they reach a verdict.',
    'The VC asks whether the idea could become a venture-scale company. It looks at market size, business model and how you would reach your first 100 users, then says invest, maybe or pass.',
    'The Customer thinks like the buyer. It weighs how painful the problem is, what people use today, what switching would cost and whether they would pay.',
    'The Competitor plays the CEO of the strongest rival. It plans how to copy, bundle or underprice you, then rates how much of a threat you are.',
    'The Engineer judges whether it can be built. It looks at dependencies, what could break and what to build or test first.',
    'The Red Team attacks the other agents’ reasoning, not your idea. It quotes a weak claim from each one, when it finds one, and looks for contradictions. The code then takes points off for verified flaws, and each agent has to defend its score or lower it.',
    'The Chair makes the final call: go, pivot or kill. It weighs the evidence instead of averaging the scores, then lists three risks that could kill the idea, a test to run within seven days and a small first version to build within 72 hours.',
    'I built this at the Multiplayer Hackathon by Party in October 2026 and won first place.', 'The repository also holds a separate pipeline that collects public startup data.',
    'Websites change, and old pages stay online. Knowledge Engine keeps each dated copy of a site separate, so it can answer with what was current on a given date.',
    'It ranks passages, names its source page, flags pages that disagree and declines some questions the site does not cover.',
    'Try it: how sticky is a sleep stage?', 'Drag the slider to the right. The model starts to expect each stage to last, so the jumpy line settles into blocks.',
    'Made-up signal, decoded in your browser with the same kind of method (Viterbi). Not project results.',
    'Try it: push current into a neuron', 'Drag the slider. With little current the neuron stays quiet. Past a point it starts firing, and more current makes it fire faster.',
    'A simulation of the Izhikevich example, run in your browser.',
    'Try it: travel back in time', 'Drag the date. The same question gets whatever answer was current then.', 'Question: When does the library close?',
    'A made-up website, to show the idea.',
  ],
  '/robotics/': [
    'When should a robot act, and when should it hold back?', 'Teaching robots to say “I’m not sure”',
    'At World Trade Factory I work on safety software for a simulated humanoid robot.', 'Robotics Humanoid Engineer, October 2026 to present',
    'Confidence and Safety', 'I build the confidence and safety layer in Python, using MuJoCo simulation, so a robot knows when not to trust its own predictions. That means calibrating probabilities so stated confidence matches what actually happens, monitoring sensor health and drift, testing grasp success in simulation, and adding gates that fail closed, so the robot holds back instead of guessing.',
    'Simulator to Hardware', 'I also define the software boundary between the robot’s decision and safety code and its body, so one interface can work for both the simulator and a physical humanoid. That covers the core data types, the safety rules that must always hold, the fail-closed checks, and the open questions to settle before anything runs on real hardware.',
    'The code is private under a confidentiality agreement.', 'Try it: how sure should a robot be before it acts?',
    'Drag the slider. Each dot is a possible grasp, placed by the robot’s predicted chance of success. Filled dots would work and hollow dots would fail. Raise the bar and the robot makes fewer wrong calls, but leaves more undecided. Coral dots are wrong calls.',
    'Don’t grasp', 'Hold back', 'Grasp', 'decided', 'held back', 'wrong calls',
    'Made-up example data to show the idea. These are not project results.',
  ],
  '/projects/seizurecast/': [
    'The result I had to throw out', 'Question', 'Method', 'Mistake', 'Result', 'Lesson',
    '0.623', '0.627', '60 minutes, no EEG at all', 'A research prototype, not a medical device. It cannot warn of seizures.',
  ],
};

test('approved copy appears exactly, with no em dashes or excluded projects', async () => {
  for (const path of PAGES) {
    const { page, context } = await open(path);
    const text = flat(await page.evaluate(() => document.body.textContent));
    for (const s of COPY[path]) assert.ok(text.includes(s), `${path} is missing: ${s}`);
    if (path === '/') {
      assert.ok(!text.includes('Right now'), 'home still says Right now');
      assert.ok(
        !text.includes('Research intern at UC San Diego’s Swartz Center. First place at Party’s Multiplayer Hackathon with VC Gauntlet.'),
        'removed hero paragraph is still on the home page',
      );
    }
    const html = await page.content();
    assert.ok(!html.includes('—'), `${path} has an em dash`);
    for (const word of ['CashPilot', 'coMind', 'autodiff', 'DigiBloom'])
      assert.ok(!html.toLowerCase().includes(word.toLowerCase()), `${path} mentions ${word}`);
    await context.close();
  }
});

// Matches anything shaped like a phone number. No real number is stored here.
const PHONE = /(?<![\d.])(\+?1[-. ]?)?(\(\d{3}\) ?|\d{3}[-. ])\d{3}[-. ]\d{4}(?![\d.])|\btel:|(?<![\w.])\d{10}(?![\w.])/;
// 2147483647 is the random-number modulus in the sleep demo.
const strip = (s) => s.replace(/2147483647/g, '').replace(/ d="[^"]*"/g, '').replace(/data:image\/svg\+xml,[^"]*/g, '');
const walk = (dir) => readdirSync(dir).flatMap((n) => {
  const p = join(dir, n);
  return ['node_modules', '.git', '.astro'].includes(n) ? [] : statSync(p).isDirectory() ? walk(p) : [p];
});

test('no phone number in the public resume, pages, source or Git history', async () => {
  const textual = ['.astro', '.ts', '.js', '.mjs', '.json', '.md', '.html', '.css', '.txt', '.xml', '.yml', '.svg'];
  for (const file of walk('.').filter((f) => textual.includes(extname(f)) && !f.endsWith('package-lock.json'))) {
    const hit = strip(readFileSync(file, 'utf8')).match(PHONE);
    // SVG path coordinates are not phone numbers.
    if (file.endsWith('.svg')) continue;
    assert.equal(hit, null, `${file} has something shaped like a phone number`);
  }
  const pdf = await getDocument({ data: new Uint8Array(readFileSync('public/resume.pdf')), verbosity: 0 }).promise;
  let resume = JSON.stringify((await pdf.getMetadata()).info);
  for (let i = 1; i <= pdf.numPages; i++) {
    const p = await pdf.getPage(i);
    resume += (await p.getTextContent()).items.map((t) => t.str).join(' ');
    resume += (await p.getAnnotations()).map((a) => a.url ?? '').join(' ');
  }
  assert.ok(resume.includes('bhargdb@gmail.com'), 'resume text was not read');
  // Owner's decision, 2027-01-01: the public resume has no phone number.
  const numbers = resume.match(new RegExp(PHONE.source, 'g')) ?? [];
  assert.equal(numbers.length, 0, 'the public resume has a phone number');
  if (existsSync('.git')) {
    const log = execFileSync('git', ['log', '--all', '-p', '--', '.', ':!package-lock.json', ':!*.svg'], { encoding: 'utf8', maxBuffer: 1e8 });
    assert.equal(strip(log).match(PHONE), null, 'Git history has something shaped like a phone number');
  }
});

test('titles, one H1, canonical and no console errors', async () => {
  const titles = { '/': 'Bharg Patel', '/research/': 'Research | Bharg Patel', '/projects/': 'Projects | Bharg Patel', '/robotics/': 'Robotics | Bharg Patel', '/projects/seizurecast/': 'SeizureCast case study | Bharg Patel' };
  for (const path of PAGES) {
    const { page, context, errors } = await open(path);
    assert.equal(await page.title(), titles[path]);
    assert.equal(await page.locator('h1').count(), 1);
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), `https://bhargp08.github.io${path}`);
    assert.deepEqual(errors, [], `${path} console errors`);
    await context.close();
  }
});

test('no sideways scrolling at 375, 768 and 1280px, including open demos', async () => {
  for (const width of [375, 768, 1280]) for (const path of PAGES) {
    const { page, context } = await open(path, { viewport: { width, height: 800 } });
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    const over = await page.evaluate(() => [...document.querySelectorAll('main *, nav *')]
      .filter((e) => !e.closest('dialog, svg') && e.getBoundingClientRect().right > innerWidth + 1 && e.id !== 'eeg')
      .map((e) => e.tagName + '.' + e.className));
    assert.deepEqual(over, [], `${path} overflows at ${width}px`);
    await context.close();
  }
});

test('accessibility scan (axe)', async () => {
  for (const path of PAGES) {
    const { page, context } = await open(path, { reducedMotion: 'reduce' });
    await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
    const { violations } = await new AxeBuilder({ page }).analyze();
    assert.deepEqual(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`), [], path);
    await context.close();
  }
});

test('every page has a link preview picture that loads', async () => {
  for (const path of PAGES) {
    const { page, context } = await open(path);
    const src = await page.locator('meta[property="og:image"]').getAttribute('content');
    assert.equal(src, 'https://bhargp08.github.io/og.png', path);
    await context.close();
  }
  assert.equal((await fetch(`${base}/og.png`)).status, 200);
});

test('LinkedIn and GitHub open in a new tab', async () => {
  const { page, context } = await open('/');
  for (const name of ['LinkedIn', 'GitHub'])
    assert.equal(await page.getByRole('link', { name, exact: true }).getAttribute('target'), '_blank', name);
  await context.close();
});

test('one dot per block in the side margins, lit as its block is centred', async () => {
  const expected = { '/': 3, '/research/': 3, '/projects/': 8, '/robotics/': 3, '/projects/seizurecast/': 5 };
  for (const path of PAGES) {
    const { page, context } = await open(path, { viewport: { width: 1728, height: 900 }, reducedMotion: 'reduce' });
    const dots = page.locator('#zigzag circle');
    await dots.first().waitFor({ state: 'attached' });
    assert.equal(await dots.count(), expected[path], `${path} dot count`);
    const lit = () => page.evaluate(() => [...document.querySelectorAll('#zigzag circle')].flatMap((c, i) => (c.classList.contains('on') ? [i] : [])));
    for (let i = 0; i < expected[path]; i++) {
      await page.evaluate((n) => scrollTo(0, +document.querySelectorAll('#zigzag circle')[n].getAttribute('cy') - innerHeight / 2), i);
      await page.waitForTimeout(60);
      const on = await lit();
      assert.equal(on.length, 1);
      if (i > 0 && i < expected[path] - 1) assert.equal(on[0], i, `${path} row ${i}`);
    }
    for (const [y, i] of [[0, 0], [1e6, expected[path] - 1]]) {
      await page.evaluate((v) => scrollTo(0, v), y);
      await page.waitForTimeout(60);
      assert.deepEqual(await lit(), [i], `${path} end of page`);
    }
    await page.setViewportSize({ width: 375, height: 800 });
    await page.waitForTimeout(150);
    assert.equal(await dots.count(), 0, `${path} hides dots on phones`);
    await context.close();
  }
});

test('every internal link and anchor resolves', async () => {
  const seen = new Set();
  for (const path of PAGES) {
    const { page, context } = await open(path);
    for (const href of await page.locator('a[href]').evaluateAll((a) => a.map((x) => x.href)))
      if (href.startsWith(base)) seen.add(href);
    await context.close();
  }
  for (const href of seen) {
    const url = new URL(href);
    const res = await fetch(url);
    assert.equal(res.status, 200, href);
    if (url.hash) assert.match(await res.text(), new RegExp(`id="${url.hash.slice(1)}"`), href);
  }
});

test('keyboard: skip link, dialogs trap and return focus, demos respond', async () => {
  const { page, context } = await open('/');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Skip to content');
  for (const [opener, dialog] of [['#resume-link', '#resume'], ['.zoom >> nth=0', '#lightbox']]) {
    await page.locator(opener).focus();
    await page.keyboard.press('Enter');
    assert.ok(await page.locator(dialog).evaluate((d) => d.open));
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press('Tab');
      // A modal dialog may hand focus to the browser toolbar, but never to the page behind it.
      assert.ok(await page.locator(dialog).evaluate((d) => d.contains(document.activeElement) || document.activeElement === document.body));
    }
    await page.keyboard.press('Escape');
    assert.ok(await page.locator(opener).evaluate((e) => e === document.activeElement), `focus returns to ${opener}`);
  }
  await context.close();

  const p = await open('/projects/');
  await p.page.locator('#sleep summary').press('Enter');
  const before = await p.page.locator('#slpo').textContent();
  await p.page.locator('#stay').press('Home');
  assert.notEqual(await p.page.locator('#slpo').textContent(), before);
  await p.page.locator('#neuron summary').press('Enter');
  await p.page.locator('#cur').press('Home');
  assert.equal(await p.page.locator('#izho').textContent(), 'No spikes.');
  await p.page.locator('#knowledge summary').press('Enter');
  await p.page.locator('#when').press('Home');
  assert.equal(await p.page.locator('#ka').textContent(), '8 p.m.');
  assert.deepEqual(p.errors, []);
  await p.context.close();

  const r = await open('/robotics/');
  const tally = () => r.page.locator('.tally dd').allTextContents();
  assert.deepEqual(await tally(), ['48', '32', '7']);
  await r.page.locator('#bar').press('End');
  assert.notDeepEqual(await tally(), ['48', '32', '7']);
  await r.context.close();
});

test('email copies, and reduced motion starts the drawing paused', async () => {
  const { page, context } = await open('/', { reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'] });
  assert.equal(await page.locator('#pause').textContent(), 'Play');
  await page.locator('.mail').click();
  // The clipboard write is async, so wait for the status line to change.
  await page.waitForFunction(() => document.getElementById('copied').textContent === 'Copied to clipboard.');
  assert.equal(await page.locator('#copied').textContent(), 'Copied to clipboard.');
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'bhargdb@gmail.com');
  await context.close();
  const moving = await open('/', { reducedMotion: 'no-preference' });
  assert.equal(await moving.page.locator('#pause').textContent(), 'Pause');
  await moving.context.close();
});
