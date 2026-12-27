// A thin line zigzags between the side margins, with one dot per block marked data-dot.
// data-dot="rows" marks a grid, which gets one dot for each of its visual rows.
// The dot for the block nearest the middle of the screen lights up.
const NS = 'http://www.w3.org/2000/svg';
const svg = document.getElementById('zigzag')!;
let rows: { y: number; dot: SVGElement }[] = [];

function add(tag: string, attrs: Record<string, string | number>) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  svg.append(el);
  return el;
}

function blocks(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>('[data-dot]')].flatMap((el) => {
    if (el.dataset.dot !== 'rows') return [el];
    const firstInRow = new Map<number, HTMLElement>();
    for (const child of el.children as HTMLCollectionOf<HTMLElement>)
      if (!firstInRow.has(child.offsetTop)) firstInRow.set(child.offsetTop, child);
    return [...firstInRow.values()];
  });
}

function draw() {
  svg.replaceChildren();
  rows = [];
  const found = blocks();
  if (!found.length) return;
  const vw = document.documentElement.clientWidth;
  // The margin is the space beside the widest block. Too narrow for a dot: draw nothing.
  const margin = Math.min(...found.map((el) => el.getBoundingClientRect().left));
  if (margin < 50) return;
  const points = found.map((el, i) => {
    const r = el.getBoundingClientRect();
    return { x: i % 2 ? vw - margin / 2 : margin / 2, y: r.top + scrollY + r.height / 2 };
  });
  add('polyline', { points: points.map((p) => `${p.x},${p.y}`).join(' ') });
  rows = points.map((p) => ({ y: p.y, dot: add('circle', { cx: p.x, cy: p.y, r: 8 }) }));
  light();
}

function light() {
  if (!rows.length) return;
  const half = innerHeight / 2;
  const left = document.documentElement.scrollHeight - innerHeight - scrollY;
  // Normally the middle of the screen. The first and last blocks may never reach it,
  // so near either end of the page it shifts just far enough to reach them.
  const shortTop = Math.max(0, half - rows[0].y);
  const shortEnd = Math.max(0, rows[rows.length - 1].y - (scrollY + left + half));
  const focus = scrollY + half - Math.max(0, shortTop - scrollY) + Math.max(0, shortEnd - left);
  const near = rows.reduce((a, b) => (Math.abs(b.y - focus) < Math.abs(a.y - focus) ? b : a));
  for (const row of rows) {
    const on = row === near;
    row.dot.classList.toggle('on', on);
    row.dot.setAttribute('r', on ? '11' : '8');
  }
}

addEventListener('scroll', light, { passive: true });
addEventListener('resize', draw);
// Redraw when the page changes height: fonts, images, an opened demo.
new ResizeObserver(draw).observe(document.querySelector('main')!);

export {};
