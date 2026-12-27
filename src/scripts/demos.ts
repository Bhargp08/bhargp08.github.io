// The three project demos. All run in the browser on made-up data.
const $ = <T extends Element = HTMLElement>(id: string) => document.getElementById(id) as unknown as T;
const width = (el: Element) => el.clientWidth || 600;
const line = (pts: number[][], color: string, w: number) =>
  `<path d="M${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const label = (x: number, y: number, text: string, anchor = 'start') =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" fill="var(--soft)" font-size="14">${text}</text>`;

function wire(inputId: string, targetId: string, fn: () => void) {
  $(inputId).addEventListener('input', fn);
  new ResizeObserver(fn).observe($(targetId));
  fn();
}

// Izhikevich neuron, same parameters as the NeuronLab example
wire('cur', 'izh', () => {
  const I = +$<HTMLInputElement>('cur').value, el = $<SVGElement>('izh'), w = width(el);
  let v = -65, u = -13, n = 0;
  const V: number[] = [];
  for (let i = 0; i < 3000; i++) {
    const dv = .04 * v * v + 5 * v + 140 - u + I, du = .02 * (.2 * v - u);
    v += .1 * dv; u += .1 * du;
    if (v >= 30) { V.push(30); v = -65; u += 8; n++; } else V.push(v);
  }
  el.innerHTML = line(V.map((y, i) => [i / 2999 * w, 220 - (y + 80) / 115 * 200]), 'var(--lav)', 2) + label(0, 238, '0 ms') + label(w, 238, '300 ms', 'end');
  $('curv').textContent = String(I);
  $('izho').textContent = n === 0 ? 'No spikes.' : `${n}${n === 1 ? ' spike' : ' spikes'} in 300 ms.`;
});

// Sleep stages: made-up signal decoded with Viterbi
const stageY = [0, 2, 3, 4, 1], stageN = ['Wake', 'REM', 'N1', 'N2', 'N3'];
const truth = [[0, 8], [1, 5], [2, 12], [3, 14], [2, 7], [4, 9], [2, 8], [3, 10], [2, 6], [4, 14], [0, 5]].flatMap(([s, n]) => Array<number>(n).fill(s));
let seed = 7;
const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const noise = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.2832 * rnd());
const means = [[0, 0], [2, 1], [4, 0], [6, 1], [2, 4]];
const obs = truth.map((s) => means[s].map((m) => m + noise() * 1.25));

function decode(p: number) {
  const stay = Math.log(p), move = Math.log((1 - p) / 4);
  const emit = (o: number[]) => means.map((m) => -((o[0] - m[0]) ** 2 + (o[1] - m[1]) ** 2) / 1.8);
  let d = emit(obs[0]);
  const back: number[][] = [];
  for (let t = 1; t < obs.length; t++) {
    const bp: number[] = [];
    d = emit(obs[t]).map((x, j) => {
      let b = 0, bv = -1e18;
      d.forEach((val, i) => { const c = val + (i === j ? stay : move); if (c > bv) { bv = c; b = i; } });
      bp[j] = b;
      return bv + x;
    });
    back.push(bp);
  }
  let s = d.indexOf(Math.max(...d));
  const path = [s];
  for (let t = back.length - 1; t >= 0; t--) { s = back[t][s]; path.unshift(s); }
  return path;
}

wire('stay', 'slp', () => {
  const p = +$<HTMLInputElement>('stay').value / 100, el = $<SVGElement>('slp'), w = width(el);
  const path = decode(p), x0 = 48, dx = (w - x0) / path.length;
  el.innerHTML = stageN.map((n, i) => label(0, 29 + i * 46, n)).join('') +
    line(path.flatMap((s, i) => [[x0 + i * dx, 24 + stageY[s] * 46], [x0 + (i + 1) * dx, 24 + stageY[s] * 46]]), 'var(--lav)', 2);
  const changes = path.slice(1).filter((s, i) => s !== path[i]).length;
  $('stayv').textContent = `${Math.round(p * 100)}%`;
  $('slpo').textContent = `${changes} stage changes in this made-up night.`;
});

// Which answer was current
const snaps = [['March 2025', '8 p.m.'], ['September 2025', '9 p.m.'], ['February 2026', '6 p.m.'], ['August 2026', '7 p.m.']];
wire('when', 'ka', () => {
  const input = $<HTMLInputElement>('when'), [month, answer] = snaps[+input.value];
  $('whenv').textContent = month;
  $('ka').textContent = answer;
  $('ks').textContent = `From the copy of the hours page saved in ${month}.`;
  input.setAttribute('aria-valuetext', month);
});

export {};
