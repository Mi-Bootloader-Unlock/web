{
const { clock, RM } = window.MU;
const $ = id => document.getElementById(id);
const dev = $('dev'), phone = dev.querySelector('.phone'), itx = $('itx'), nt = $('nt'), ntt = $('ntt'), ntb = $('ntb'), pz = $('pz');
const dots = [...$('sdots').children];
const eio = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const MOD = { Xiaomi: 'Mi 10 Ultra', Redmi: 'Redmi Note 13 Pro 5G', POCO: 'POCO F6' };
const model = () => MOD[$('brand')._t] || 'POCO F6';
const S = [
  { t: 'Bootloader locked', b: () => 'Fastboot mode. Waiting for the unlock.', ms: 2400 },
  { t: 'Checking your model', b: () => model() + ', Global. Supported.', i: 'Checking', ms: 2200 },
  { t: 'Unlocking', b: () => 'Usually 15 to 25 minutes. Keep it charged.', ms: 3600 },
  { t: 'Unlocked', b: () => 'Done in 14 minutes. The phone is yours.', i: 'Unlocked', ms: 3400 }
];
let s = 0, t0 = 0, paused = RM, vis = true, on = false, swT, lastP = -1;
const kEls = [$('iarc'), $('nbar')];
const setK = v => kEls.forEach(el => el.style.setProperty('--k', v));
const prog = k => { const p = Math.round(k * 100); if (p === lastP) return; lastP = p; setK((p / 100).toFixed(2)); itx.textContent = p + '%'; };
function set(n) {
  s = n; t0 = performance.now();
  dev.dataset.s = n;
  dots.forEach((d, i) => d.setAttribute('aria-current', i === n ? 'step' : 'false'));
  if (S[n].i) itx.textContent = S[n].i;
  lastP = -1;
  if (n === 2) prog(on ? 0 : .62);
  if (n === 3) setK(1);
  clearTimeout(swT);
  if (RM) { ntt.textContent = S[n].t; ntb.textContent = S[n].b(); return; }
  nt.classList.add('swp');
  swT = setTimeout(() => { ntt.textContent = S[n].t; ntb.textContent = S[n].b(); nt.classList.remove('swp'); }, 220);
}
const tick = now => {
  const e = now - t0;
  if (s === 2) prog(eio(Math.min(1, e / S[2].ms)));
  if (e >= S[s].ms) set((s + 1) % 4);
};
const sync = () => {
  const go = !paused && vis && !document.hidden;
  if (go === on) return;
  on = go;
  if (go) { t0 = performance.now(); lastP = -1; if (s === 2) prog(0); clock.add(tick); } else clock.del(tick);
};
dots.forEach((d, i) => d.addEventListener('click', () => set(i)));
pz.addEventListener('click', () => {
  paused = !paused;
  pz.setAttribute('aria-pressed', paused);
  pz.setAttribute('aria-label', paused ? 'Play the unlock demo' : 'Pause the unlock demo');
  sync();
});
if (RM) { pz.setAttribute('aria-pressed', 'true'); pz.setAttribute('aria-label', 'Play the unlock demo'); }
new IntersectionObserver(es => { vis = es[0].isIntersecting; document.querySelector('.sky').classList.toggle('pz', !vis); sync(); }).observe(dev);
document.addEventListener('visibilitychange', sync);
set(RM ? 3 : 0);
sync();

const pt = $('pt'), pc = $('pc'), pd = $('pd');
const time = () => {
  const d = new Date(), h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0');
  pt.textContent = h + ':' + m; { const r = document.getElementById('rbt'); if (r) r.textContent = h + ':' + m; } pc.textContent = String(h).padStart(2, '0') + '\n' + m;
  pd.textContent = d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
};
time(); setInterval(time, 15000);

if (!RM && matchMedia('(hover: hover) and (pointer: fine)').matches) {
  dev.addEventListener('pointermove', e => {
    const r = dev.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    phone.style.setProperty('--ry', (x * 12).toFixed(2) + 'deg'); phone.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
  });
  dev.addEventListener('pointerleave', () => { phone.style.setProperty('--ry', '0deg'); phone.style.setProperty('--rx', '0deg'); });
}

const sky = document.querySelector('.sky'), cv = sky.querySelector('canvas');
let lastW = 0;
const stars = () => {
  const hr = sky.getBoundingClientRect(), pr = phone.getBoundingClientRect();
  if (!hr.width || Math.abs(hr.width - lastW) < 2) return;
  lastW = hr.width;
  const cx = pr.left + pr.width / 2 - hr.left, cy = pr.top + pr.height * .32 - hr.top;
  const D = Math.min(3200, Math.ceil(2 * Math.hypot(Math.max(cx, hr.width - cx), Math.max(cy, hr.height - cy))));
  sky.style.setProperty('--cx', cx + 'px'); sky.style.setProperty('--cy', cy + 'px'); sky.style.setProperty('--d', D + 'px');
  cv.width = cv.height = D;
  const x = cv.getContext('2d'), R = D / 2;
  x.translate(R, R); x.lineCap = 'round';
  let sd = 11;
  const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const n = Math.round(Math.min(1100, D * .42));
  for (let i = 0; i < n; i++) {
    const r = 40 + Math.sqrt(rnd()) * (R - 40), a0 = rnd() * 6.283, len = .1 + rnd() * .55, b = .18 + rnd() * .62;
    const g = rnd(), col = g < .16 ? '255,196,118' : g < .55 ? '140,190,255' : '226,236,255';
    x.lineWidth = rnd() < .08 ? 1.7 : .9;
    for (let k = 0; k < 8; k++) {
      x.strokeStyle = `rgba(${col},${(b * (k + 1) / 8).toFixed(3)})`;
      x.beginPath(); x.arc(0, 0, r, a0 + len * k / 8, a0 + len * (k + 1) / 8 + .003); x.stroke();
    }
  }
  sky.classList.add('on');
};
let skT;
new ResizeObserver(() => { clearTimeout(skT); skT = setTimeout(stars, 160); }).observe(sky);
}
