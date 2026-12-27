// Abstention demo: 20 bins of 4 grasps, with successes proportional to the predicted chance.
const $ = (id: string) => document.getElementById(id)!;
const svg = $('dots');
const bar = $('bar') as HTMLInputElement;

function gate() {
  const T = +bar.value, w = svg.clientWidth;
  if (!w) return;
  const h = 176, base = 146, r = Math.min(8, w / 20 * .38), step = Math.min(34, r * 2 + 14), lo = 100 - T;
  let out = `<rect x="${w * lo / 100}" y="0" width="${w * (T - lo) / 100}" height="${base + 12}" fill="var(--mid)"/>`;
  let decided = 0, held = 0, wrongCalls = 0;
  for (let k = 0; k < 20; k++) {
    const c = 2.5 + 5 * k, good = Math.round(c / 100 * 4), act = c > T, no = c < lo;
    for (let j = 0; j < 4; j++) {
      const ok = j < good, wrong = (act && !ok) || (no && ok);
      if (act || no) decided++; else held++;
      if (wrong) wrongCalls++;
      const col = wrong ? 'var(--coral)' : act || no ? 'var(--lav)' : '#7b86b0';
      out += `<circle cx="${w * c / 100}" cy="${base - r - j * step}" r="${r - 1}" fill="${ok ? col : 'none'}" stroke="${col}" stroke-width="2"/>`;
    }
  }
  out += `<path d="M0 ${base + 12}H${w}" stroke="var(--line)" stroke-width="2"/>`;
  for (const [p, a] of [[0, 'start'], [50, 'middle'], [100, 'end']] as const)
    out += `<text x="${w * p / 100}" y="${h - 1}" text-anchor="${a}" fill="var(--soft)" font-size="14">${p}%</text>`;
  svg.innerHTML = out;
  $('barv').textContent = `${T}%`;
  $('nd').textContent = String(decided);
  $('nh').textContent = String(held);
  $('nw').textContent = String(wrongCalls);
  $('zn').style.flex = $('zy').style.flex = `0 0 ${Math.min(40, Math.max(lo, 18))}%`;
  $('za').style.flex = '1 1 0';
  $('za').style.visibility = T > 50 ? 'visible' : 'hidden';
}

new ResizeObserver(gate).observe(svg);
bar.addEventListener('input', gate);

export {};
