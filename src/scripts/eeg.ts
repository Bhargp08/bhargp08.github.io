// Head seen from above with 10-20 electrodes, and one moving trace per listed channel.
const E: Record<string, [number, number]> = { Fp1: [-.25, -.77], Fp2: [.25, -.77], F7: [-.66, -.48], F3: [-.35, -.41], Fz: [0, -.39], F4: [.35, -.41], F8: [.66, -.48], T7: [-.81, 0], C3: [-.41, 0], Cz: [0, 0], C4: [.41, 0], T8: [.81, 0], P7: [-.66, .48], P3: [-.35, .41], Pz: [0, .39], P4: [.35, .41], P8: [.66, .48], O1: [-.25, .77], O2: [.25, .77] };
const L = ['Fp2', 'F8', 'F4', 'Fz', 'T8', 'C4', 'Cz', 'P4', 'P8', 'O2'];
const ROWS = [['F7', 'F3', 'Fz', 'F4', 'F8'], ['T7', 'C3', 'Cz', 'C4', 'T8'], ['P7', 'P3', 'Pz', 'P4', 'P8'], ['Fp1', 'F3', 'C3', 'P3', 'O1'], ['Fp2', 'F4', 'C4', 'P4', 'O2'], ['Fz', 'Cz', 'Pz']];

const cv = document.getElementById('eeg') as HTMLCanvasElement;
const g = cv.getContext('2d')!;
const button = document.getElementById('pause') as HTMLButtonElement;
let W = 0, H = 0, sel = 'C4', t = 4, last = 0, on = false, vis = true;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

const geo = () => {
  const small = W < 520, R = Math.min(H * .33, W * (small ? .29 : .27));
  return { R, cx: R * 1.2 + (small ? 6 : 14), cy: H * .5, x0: R * 2.4 + (small ? 30 : 44) };
};
const pos = (k: string): [number, number] => {
  const { R, cx, cy } = geo();
  return [cx + E[k][0] * R * .93, cy + E[k][1] * R * 1.08];
};
const lane = (i: number) => H * (.09 + .82 * i / (L.length - 1));
const wave = (i: number, u: number) => {
  const a = .55 + .45 * Math.sin(u * .31 + i * 1.7);
  return a * Math.sin(u * 5.1 + i * 2.3) + .5 * Math.sin(u * 2.3 + i) + .32 * Math.sin(u * 11.7 + i * 4.1) * Math.sin(u * .9 + i) + .18 * Math.sin(u * 19.3 + i * .7);
};

function draw() {
  const { R, cx, cy, x0 } = geo();
  g.clearRect(0, 0, W, H);
  g.lineJoin = 'round';
  // ears, nose, scalp, shaded side, cap
  g.fillStyle = '#151b35';
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(cx + s * R * 1.02, cy, R * .1, R * .22, 0, 0, 7); g.fill(); }
  g.beginPath(); g.moveTo(cx - R * .17, cy - R * 1.08); g.quadraticCurveTo(cx, cy - R * 1.42, cx + R * .17, cy - R * 1.08); g.fill();
  const head = () => { g.beginPath(); g.ellipse(cx, cy, R, R * 1.15, 0, 0, 7); };
  head(); g.fillStyle = '#1a2140'; g.fill();
  g.save(); head(); g.clip(); g.fillStyle = '#161d39'; g.beginPath(); g.ellipse(cx + R * .75, cy + R * .3, R * 1.05, R * 1.4, 0, 0, 7); g.fill();
  g.strokeStyle = '#3a4676'; g.lineWidth = 1.5;
  for (const row of ROWS) { g.beginPath(); row.forEach((k, i) => g[i ? 'lineTo' : 'moveTo'](...pos(k))); g.stroke(); }
  g.restore();
  // wires and traces, selected channel drawn last
  const amp = H * .034;
  const order = L.map((_, i) => i).sort((a, b) => Number(L[a] === sel) - Number(L[b] === sel));
  for (const i of order) {
    const k = L[i], [x, y] = pos(k), ly = lane(i), s = k === sel;
    g.strokeStyle = s ? '#ff8a6b' : '#a996e8'; g.globalAlpha = s ? 1 : .62; g.lineWidth = s ? 3 : 1.6;
    g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + (x0 - x) * .55, y, x0 - (x0 - x) * .4, ly, x0, ly);
    for (let p = x0; p <= W + 3; p += 2) { const e = Math.min(1, (p - x0) / 36); g.lineTo(p, ly + e * amp * wave(i, t - (p - x0) / 95)); }
    g.stroke();
  }
  g.globalAlpha = 1;
  for (const k in E) {
    const [x, y] = pos(k), s = k === sel, w = L.includes(k);
    g.beginPath(); g.arc(x, y, s ? 8 : w ? 5.5 : 4, 0, 7); g.fillStyle = s ? '#ff8a6b' : w ? '#eef1e8' : '#6673a3'; g.fill();
  }
  const [sx, sy] = pos(sel);
  g.font = '600 15px "Atkinson Hyperlegible Next", sans-serif'; g.fillStyle = '#eef1e8'; g.textAlign = 'right'; g.fillText(sel, sx - 12, sy + 20);
}

function tick(now: number) {
  if (!on) return;
  const d = Math.min(.05, (now - last) / 1000 || 0);
  last = now; t += d * .8; draw();
  requestAnimationFrame(tick);
}
function sync() {
  const go = !paused && vis;
  button.textContent = paused ? 'Play' : 'Pause';
  if (go && !on) { on = true; last = performance.now(); requestAnimationFrame(tick); }
  else if (!go) on = false;
}
function select(k: string) { if (k !== sel) { sel = k; draw(); } }
function pick(e: PointerEvent) {
  const b = cv.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top;
  if (x > geo().x0 - 10) {
    select(L.reduce((a, c, i) => (Math.abs(lane(i) - y) < Math.abs(lane(L.indexOf(a)) - y) ? c : a)));
  } else {
    select(L.reduce((a, c) => { const p = pos(a), q = pos(c); return Math.hypot(q[0] - x, q[1] - y) < Math.hypot(p[0] - x, p[1] - y) ? c : a; }));
  }
}

new ResizeObserver(() => {
  const r = Math.min(2, devicePixelRatio || 1);
  W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r;
  g.setTransform(r, 0, 0, r, 0, 0); draw();
}).observe(cv);
new IntersectionObserver((e) => { vis = e[0].isIntersecting; sync(); }).observe(cv);
button.addEventListener('click', () => { paused = !paused; sync(); });
cv.addEventListener('pointermove', pick);
cv.addEventListener('pointerdown', pick);
cv.addEventListener('keydown', (e) => {
  const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
  if (!step) return;
  e.preventDefault();
  select(L[(L.indexOf(sel) + step + L.length) % L.length]);
});
sync();

export {};
