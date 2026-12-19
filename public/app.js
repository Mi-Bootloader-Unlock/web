{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const eio = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
const TG = 'https://t.me/Papi1232';
const FAM = Object.keys(M), FN = { Poco: 'POCO' };
const disp = n => n.replace(/^Poco\b/, 'POCO');
const ALL = FAM.flatMap(f => M[f].map(n => [n, f]));
const CHINA = new Set(M['China models']);
const PHONES = [['peridot', 'Poco F6', 1], ['rodin', 'Poco X7 Pro', 1], ['onyx', 'Poco F7'], ['marble', 'Poco F5', 1], ['garnet', 'Redmi Note 13 Pro 5G'], ['fog', 'Redmi 10C', 1], ['sweet', 'Redmi Note 10 Pro'], ['munch', 'Poco F4'], ['vayu', 'Poco X3 Pro'], ['alioth', 'Poco F3'], ['cas', 'Mi 10 Ultra'], ['miatoll', 'Redmi Note 9S'], ['violet', 'Redmi Note 7 Pro'], ['beryllium', 'Poco F1'], ['nabu', 'Xiaomi Pad 5']];
const PIC = Object.fromEntries(PHONES.map(p => [p[1], p[0]]));
const img = (cn, s) => `assets/p/${cn}${s ? '-s' : ''}.webp`;
const go = el => el.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' });

const clock = (() => {
  const fns = new Set(); let run = false;
  const loop = now => { if (!fns.size) { run = false; return; } fns.forEach(f => f(now)); requestAnimationFrame(loop); };
  return { add(f) { fns.add(f); if (!run) { run = true; requestAnimationFrame(loop); } }, del(f) { fns.delete(f); } };
})();
const tween = (ms, f, done) => {
  if (RM || ms <= 0) { f(1); done && done(); return () => {}; }
  const t0 = performance.now();
  const step = now => { const k = clamp((now - t0) / ms, 0, 1); f(eio(k)); if (k >= 1) { clock.del(step); done && done(); } };
  clock.add(step);
  return () => clock.del(step);
};

const roll = (el, text) => {
  if (el._t === text) return;
  const first = el._t === undefined; el._t = text;
  const mk = s => { const w = document.createElement('span'); w.className = 'rw'; for (const ch of s) { const c = document.createElement('span'); c.className = 'c'; c.textContent = ch === ' ' ? ' ' : ch; w.appendChild(c); } return w; };
  el.querySelectorAll('.rw.old').forEach(x => x.remove());
  if (first || RM) { el.textContent = ''; el.appendChild(mk(text)); return; }
  const old = el.querySelector('.rw'), w0 = el.offsetWidth, nw = mk(text);
  nw.classList.add('new'); [...nw.children].forEach(c => c.classList.add('pre'));
  if (old) { old.classList.add('old'); old.setAttribute('aria-hidden', 'true'); }
  el.appendChild(nw);
  const w1 = nw.offsetWidth; el.style.width = w0 + 'px'; void el.offsetWidth; el.style.width = w1 + 'px';
  requestAnimationFrame(() => {
    [...nw.children].forEach((c, i) => { c.style.transitionDelay = i * 24 + 'ms'; c.classList.remove('pre'); });
    if (old) [...old.children].forEach((c, i) => { c.style.transitionDelay = i * 16 + 'ms'; c.classList.add('go'); });
  });
  clearTimeout(el._tm); el._tm = setTimeout(() => { el.querySelectorAll('.rw.old').forEach(x => x.remove()); el.style.width = ''; }, 950);
};
window.MU = { clock, roll, RM, ALL, disp };

const hd = $('hd'), hero = document.querySelector('.hero');
const navL = [...document.querySelectorAll('#nav a')];
const navIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) navL.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
['order', 'prices', 'phones', 'how', 'refunds', 'faq'].forEach(id => navIO.observe($(id)));
const mb = $('mb');
const menu = on => { hd.classList.toggle('open', on); mb.setAttribute('aria-expanded', on); };
mb.addEventListener('click', () => menu(!hd.classList.contains('open')));
$('nav').addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && hd.classList.contains('open')) { menu(false); mb.focus(); } });

const hours = () => {
  const now = new Date(), p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(now).map(x => [x.type, x.value]));
  const m = +p.hour * 60 + +p.minute, on = m >= 390 && m < 1230, wait = on ? 0 : (m < 390 ? 390 - m : 1830 - m);
  const label = on ? 'Online now' : `Back in ${Math.floor(wait / 60) ? Math.floor(wait / 60) + ' h ' : ''}${wait % 60} min`;
  document.querySelectorAll('[data-live]').forEach(el => { el.classList.toggle('on', on); el.lastElementChild.textContent = label; });
  $('hnow').style.setProperty('--now', (m / 1440 * 100).toFixed(2) + '%');
  const lt = d => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), s = new Date(now - (m - 390) * 60000), e = new Date(now - (m - 1230) * 60000);
  $('loc').textContent = now.getHours() * 60 + now.getMinutes() === m ? 'Central European Time, on Telegram.' : `Central European Time. That's ${lt(s)} to ${lt(e)} where you are.`;
};
hours(); setInterval(hours, 30000);

const brands = ['Xiaomi', 'Redmi', 'POCO']; let bi = 0, heroVis = true;
roll($('brand'), brands[0]);
const heroIO = new IntersectionObserver(es => { heroVis = es[0].isIntersecting; });
heroIO.observe(document.querySelector('.hero'));
if (!RM) setInterval(() => { if (heroVis && !document.hidden) roll($('brand'), brands[bi = (bi + 1) % 3]); }, 2800);

if (!RM) {
  const rvs = [...document.querySelectorAll('.rv')];
  rvs.forEach(el => { if (el.getBoundingClientRect().top > innerHeight * .9) el.classList.add('pre'); });
  const rvIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('pre'); rvIO.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  rvs.forEach(el => rvIO.observe(el));
}

const HT = new WeakMap();
function printPhone(cv, src, o = {}) {
  const ctx = cv.getContext('2d'), im = new Image();
  im.decoding = 'async'; im.src = src;
  const job = { cancel: false }; if (HT.get(cv)) HT.get(cv).cancel = true; HT.set(cv, job);
  im.onload = () => {
    if (job.cancel) return;
    const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1), W = Math.max(1, Math.round(r.width * dpr)), H = Math.max(1, Math.round(r.height * dpr));
    cv.width = W; cv.height = H;
    const k = Math.min(W / im.naturalWidth, H / im.naturalHeight), bw = im.naturalWidth * k, bh = im.naturalHeight * k, bx = (W - bw) / 2, by = (H - bh) / 2;
    const cell = (o.cell || 5) * dpr, cw = Math.ceil(bw / cell), ch = Math.ceil(bh / (cell * .866));
    const oc = document.createElement('canvas'); oc.width = cw; oc.height = ch;
    const ox = oc.getContext('2d'); ox.drawImage(im, 0, 0, cw, ch);
    let px; try { px = ox.getImageData(0, 0, cw, ch).data; } catch (e) { ctx.drawImage(im, bx, by, bw, bh); return; }
    const dots = [];
    for (let j = 0; j < ch; j++) for (let i = 0; i < cw; i++) {
      const q = (j * cw + i) * 4, a = px[q + 3] / 255; if (a < .08) continue;
      const L = (px[q] * .299 + px[q + 1] * .587 + px[q + 2] * .114) / 255;
      const rr = cell * .55 * Math.sqrt(.12 + .88 * L) * a; if (rr < .35 * dpr) continue;
      dots.push(bx + (i + (j & 1) * .5) * cell, by + j * cell * .866, rr, j / ch);
    }
    const t0 = performance.now(), dur = RM ? 0 : (o.dur ?? 700);
    const frame = now => {
      if (job.cancel) { clock.del(frame); return; }
      const kk = dur ? clamp((now - t0) / dur, 0, 1) : 1;
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = o.color || getComputedStyle(cv).color; ctx.beginPath();
      for (let n = 0; n < dots.length; n += 4) { const e = clamp((kk * 1.25 - dots[n + 3]) * 6, 0, 1); if (e <= 0) continue; const rr = dots[n + 2] * e; ctx.moveTo(dots[n] + rr, dots[n + 1]); ctx.arc(dots[n], dots[n + 1], rr, 0, 6.283); }
      ctx.fill();
      if (kk >= 1) { clock.del(frame); o.done && o.done(); }
    };
    clock.add(frame);
  };
  return job;
}

const REG = [['Global', 'r-gl'], ['India', 'r-in'], ['China', 'r-cn'], ['EEA (Europe)', 'r-eu'], ['Indonesia', 'r-id'], ['Russia', 'r-ru'], ['Taiwan', 'r-tw'], ['Other / Not sure', 'r-ot']];
const SV = [['Bootloader Unlock', 's-unlock', 'Instant, at the time we agree', 'lko'], ['Custom ROM', 's-rom', 'Needs an unlocked bootloader', 'lay'], ['Root', 's-root', 'Needs an unlocked bootloader', 'term']];
const unlockPrice = (r, m) => r === 'China' || CHINA.has(m) ? 33 : r === 'India' ? 12 : 22;
const PR = { 'Custom ROM': 16, Root: 12 };
$('regions').insertAdjacentHTML('beforeend', REG.map(([n, id]) => `<input type="radio" name="region" id="${id}" value="${esc(n)}"${n === 'Global' ? ' checked' : ''}><label for="${id}">${esc(n)} <small data-reg="${esc(n)}"></small></label>`).join(''));
$('services').innerHTML = SV.map(([n, id, s, g]) => `<input type="checkbox" id="${id}" value="${esc(n)}"${id === 's-unlock' ? ' checked' : ''}><label for="${id}"><span class="ic" aria-hidden="true"><svg><use href="#${g}"/></svg></span><span class="tx"><b>${esc(n)}</b><small>${esc(s)}</small></span><em data-p="${esc(n)}"></em></label>`).join('');
const QP = ['Poco F6', 'Poco X7 Pro', 'Redmi Note 13 Pro 5G', 'Redmi 10C'];
$('qp').insertAdjacentHTML('beforeend', QP.map(n => `<button type="button" data-v="${esc(n)}" aria-pressed="false"><img src="${img(PIC[n], 1)}" alt="" loading="lazy">${esc(disp(n))}</button>`).join(''));
$('qp').addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.v); });

const mi = $('model'), ls = $('mlist');
let act = -1, opts = [];
const norm = s => s.toLowerCase().replace(/[^a-z0-9+]/g, '');
const region = () => (document.querySelector('input[name=region]:checked') || {}).value || '';
const services = () => [...document.querySelectorAll('#services input:checked')].map(x => x.value);
const matches = q => {
  const n = norm(q);
  if (!n) return [...QP.map(x => [x, 'Popular']), ...FAM.flatMap(f => M[f].slice(0, 2).map(x => [x, f]))];
  const st = [], inc = [];
  for (const it of ALL) { const k = norm(it[0]); if (k.startsWith(n) || k.replace(/^(xiaomi|redmi|poco|mi)/, '').startsWith(n)) st.push(it); else if (k.includes(n)) inc.push(it); }
  st.sort((a, b) => (norm(a[0]) !== n) - (norm(b[0]) !== n) || a[0].length - b[0].length);
  return [...st, ...inc].slice(0, 40);
};
const thumb = n => PIC[n] ? `<img class="pi" src="${img(PIC[n], 1)}" alt="" loading="lazy">` : `<span class="pd"><svg aria-hidden="true"><use href="#ph"/></svg></span>`;
const renderList = () => {
  const q = mi.value.trim(), r = matches(q); opts = r.map(x => x[0]); let h = '', last = '';
  r.forEach(([n, f], i) => { if (f !== last) { h += `<li class="gh" role="presentation">${esc(FN[f] || f)}</li>`; last = f; } h += `<li role="option" id="o${i}" data-v="${esc(n)}" aria-selected="${i === act}">${thumb(n)}${esc(disp(n))}<em>$${unlockPrice(region(), n)}</em></li>`; });
  if (q && !opts.some(o => norm(o) === norm(q))) { opts.push(q); const i = opts.length - 1; h += `<li role="option" id="o${i}" data-v="${esc(q)}" aria-selected="${i === act}"><span class="pd"><svg aria-hidden="true"><use href="#ph"/></svg></span>Use “${esc(q)}”<em>I'll check it</em></li>`; }
  ls.innerHTML = h;
};
const open = () => { act = -1; renderList(); ls.hidden = false; mi.setAttribute('aria-expanded', 'true'); };
const close = () => { ls.hidden = true; mi.setAttribute('aria-expanded', 'false'); mi.removeAttribute('aria-activedescendant'); };
function pick(v) { const hit = ALL.find(([n]) => norm(n) === norm(v)); mi.value = disp(hit ? hit[0] : v); close(); if (CHINA.has(hit && hit[0]) && region() !== 'China') $('r-cn').click(); update(true); }
mi.addEventListener('focus', open);
mi.addEventListener('input', () => { if (document.activeElement === mi) open(); update(true); });
mi.addEventListener('blur', () => setTimeout(close, 140));
mi.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (ls.hidden) open(); act = (act + (e.key === 'ArrowDown' ? 1 : -1) + opts.length) % opts.length; renderList(); const el = $('o' + act); if (el) { el.scrollIntoView({ block: 'nearest' }); mi.setAttribute('aria-activedescendant', el.id); } }
  else if (e.key === 'Enter') { e.preventDefault(); if (!ls.hidden && act >= 0) pick(opts[act]); else close(); }
  else if (e.key === 'Escape') close();
});
ls.addEventListener('pointerdown', e => e.preventDefault());
ls.addEventListener('click', e => { const o = e.target.closest('[role=option]'); if (o) pick(o.dataset.v); });
$('mclr').addEventListener('click', () => { mi.value = ''; update(true); mi.focus(); });

const pill = (wrap, sel) => { const p = wrap.querySelector('.pill'), a = wrap.querySelector(sel); if (!p) return; if (!a) { p.style.opacity = 0; return; } p.style.opacity = 1; p.style.width = a.offsetWidth + 'px'; p.style.height = a.offsetHeight + 'px'; p.style.transform = `translate(${a.offsetLeft}px,${a.offsetTop}px)`; };
const segPill = () => pill($('regions'), 'input:checked + label');
const segRO = new ResizeObserver(segPill); segRO.observe($('regions'));

const tot = $('tot'); let totS = '';
const setTot = s => {
  if (s === totS) return;
  if (s.length !== totS.length) tot.innerHTML = [...s].map(c => /\d/.test(c) ? `<span class="c"><span class="r">${[...'0123456789'].map(d => `<span>${d}</span>`).join('')}</span></span>` : `<span class="c">${c}</span>`).join('');
  totS = s; void tot.offsetWidth;
  [...s].forEach((c, i) => { const r = tot.children[i].firstElementChild; if (r && r.classList.contains('r')) r.style.transform = `translateY(${-c}em)`; });
  tot.setAttribute('aria-label', 'Total ' + s);
};

const tph = $('tph'), tcv = tph.querySelector('canvas'), timg = tph.querySelector('img'), mth = $('mth');
let curPic = null;
const showPic = cn => {
  if (cn === curPic) return; curPic = cn;
  timg.classList.remove('dev'); mth.classList.remove('on');
  tcv.getContext('2d').clearRect(0, 0, tcv.width, tcv.height);
  tph.classList.toggle('has', !!cn);
  if (cn) $('mimg').src = img(cn, 1); else $('mimg').removeAttribute('src');
  if (!cn) { if (HT.get(tcv)) HT.get(tcv).cancel = true; mth.removeAttribute('src'); return; }
  mth.src = img(cn, 1); mth.onload = () => mth.classList.add('on');
  timg.src = img(cn);
  printPhone(tcv, img(cn), { cell: 3.6, dur: 650, done: () => setTimeout(() => { if (curPic === cn) timg.classList.add('dev'); }, 320) });
};

let st = { done: 0 }, dirty = false;
function update(user) {
  if (user) dirty = true;
  const raw = mi.value.trim(), hit = ALL.find(([n]) => norm(n) === norm(raw)), m = hit ? hit[0] : raw, r = region(), s = services(), u = unlockPrice(r, m);
  document.querySelectorAll('#services em').forEach(e => { e.textContent = '$' + (e.dataset.p === 'Bootloader Unlock' ? u : PR[e.dataset.p]); });
  document.querySelectorAll('#regions small').forEach(e => { e.textContent = '$' + unlockPrice(e.dataset.reg, m); });
  const total = s.reduce((a, n) => a + (n === 'Bootloader Unlock' ? u : PR[n]), 0);
  const ok = [!!m, !!r, s.length > 0], done = ok.filter(Boolean).length, miss = ok.indexOf(false);
  ['f1', 'f2', 'f3'].forEach((id, i) => $(id).classList.toggle('ok', ok[i]));
  $('mclr').classList.toggle('on', !!raw);
  $('v1').textContent = hit ? (CHINA.has(m) ? 'China model' : 'On the list') : raw ? "I'll check it" : '407 models';
  setTot('$' + total); $('mtot').textContent = '$' + total; $('totk').textContent = m ? 'Total' : 'Estimate'; $('mph').textContent = m ? disp(m) : 'Your request';
  const dp = $('dPh'); dp.textContent = m ? disp(m) : 'Pick your phone'; dp.classList.toggle('no', !m);
  $('dRg').textContent = r || 'Pick a region';
  $('dSv').textContent = s.length ? s.map(x => x === 'Bootloader Unlock' ? 'Unlock' : x).join(' + ') : 'Pick a service';
  const text = `Hello, I need help with my Xiaomi phone.\nModel: ${m ? disp(m) : ''}\nRegion: ${r}\nServices: ${s.join(', ')}\nTotal on the site: $${total}\nPlease share the details.`;
  $('pre').textContent = text.replace('Model: \n', 'Model: (pick your phone)\n');
  const c = $('rqs'); c.textContent = done === 3 ? 'Ready to send' : ['Pick your phone', 'Pick its region', 'Pick a service'][miss]; c.classList.toggle('ok', done === 3);
  $('sl2').classList.toggle('wait', done < 3);
  $('tgl').href = done === 3 ? TG + '?text=' + encodeURIComponent(text) : TG;
  $('rq').style.setProperty('--gl', done === 3 ? '1' : '0');
  showPic(hit && PIC[m] ? PIC[m] : null);
  document.querySelectorAll('#qp button').forEach(b => b.setAttribute('aria-pressed', norm(b.dataset.v) === norm(m)));
  st = { done, text, total, u, s, need: ['Pick your phone', 'Pick its region', 'Pick a service'][miss], miss };
  if (/ first\.$/.test($('msg').textContent) && done === 3) $('msg').textContent = '';
  syncPrices(); syncAdds(); segPill(); miniUp();
}
$('of').addEventListener('change', () => update(true));
$('of').addEventListener('submit', e => e.preventDefault());
const say = t => { $('msg').textContent = t; };

function slider(root, opt) {
  const kn = root.querySelector('.kn');
  let v = 0, drag = null, max = 0, stop = () => {}, done = false;
  const measure = () => { max = root.clientWidth - kn.offsetWidth - 8; };
  const set = x => { v = clamp(x, 0, 1); kn.style.transform = `translateX(${v * max}px)`; root.style.setProperty('--p', v.toFixed(3)); };
  const to = (x, ms, cb) => { stop(); const s = v; stop = tween(ms, k => set(s + (x - s) * k), cb); };
  const finish = () => { if (opt.can && !opt.can()) { root.classList.remove('shake'); void root.offsetWidth; root.classList.add('shake'); to(0, 420); return; } done = true; root.classList.add('done'); opt.onDone && opt.onDone(); };
  kn.addEventListener('pointerdown', e => { if (done) return; measure(); stop(); drag = { x: e.clientX, v }; kn.setPointerCapture(e.pointerId); });
  kn.addEventListener('pointermove', e => { if (drag) set(drag.v + (e.clientX - drag.x) / max); });
  const up = () => { if (!drag) return; drag = null; if (v > .82) { set(1); finish(); } else to(0, 480); };
  kn.addEventListener('pointerup', up); kn.addEventListener('pointercancel', up);
  kn.addEventListener('keydown', e => { if (done) return; if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); measure(); to(1, 900, finish); } });
  root.addEventListener('click', e => { if (e.target === root || e.target.closest('.lb')) { if (drag || done || v > 0) return; measure(); to(.14, 360, () => to(0, 520)); } });
  const slRO = new ResizeObserver(() => { measure(); set(v); }); slRO.observe(root);
  measure();
  return { reset() { done = false; root.classList.remove('done'); to(0, 650); } };
}
const sllb = $('sllb'); roll(sllb, 'Slide to send on Telegram');
const s2 = slider($('sl2'), {
  can: () => { if (st.done === 3) return true; say(st.need + ' first.'); (st.miss === 0 ? mi : document.querySelector(st.miss === 1 ? '#regions input' : '#services input')).focus({ preventScroll: true }); return false; },
  onDone: () => {
    $('tgl').click(); roll(sllb, 'Opening Telegram'); say('Telegram opens with your request typed in. Press send there.');
    setTimeout(() => roll(sllb, 'Request ready in Telegram'), 1300);
    setTimeout(() => { s2.reset(); roll(sllb, 'Slide to send on Telegram'); }, 4200);
  }
});
$('copy').addEventListener('click', async () => { if (st.done < 3) { say(st.need + ' first.'); return; } try { await navigator.clipboard.writeText(st.text); say('Copied. Paste it to @Papi1232 on Telegram.'); } catch (e) { say('Copying is blocked here. Use the slider or Open Telegram.'); } });
$('tgl').addEventListener('click', e => { if (st.done < 3 && e.isTrusted) { e.preventDefault(); say(st.need + ' first.'); } });

const accHref = document.querySelector('.acc a').href;
const K = [['India unlock', 'India ROM', 12, 'r', 'r-in', 'glb', '#0f9d8a'], ['Global unlock', 'All other regions', 22, 'r', 'r-gl', 'glb', '#2f7cf6'], ['China unlock', 'China models', 33, 'r', 'r-cn', 'glb', '#ec5b3d'], ['Custom ROM', 'After the unlock', 16, 's', 's-rom', 'lay', '#ff9500'], ['Root', 'After the unlock', 12, 's', 's-root', 'term', '#22a95a'], ['Account only', 'Permission-granted account, no help', 12, 'a', '', 'usr', '#6a7896']];
$('plist').innerHTML = K.map(([t, s, p, k, , ic, col], i) => {
  const body = `<span class="ico" style="background:${col}" aria-hidden="true"><svg><use href="#${ic}"/></svg></span><span class="t"><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="p">$${p}</span>`;
  return k === 'a'
    ? `<li style="--i:${i}"><a class="pr" href="${esc(accHref)}" target="_blank" rel="noopener noreferrer">${body}<span class="a" aria-hidden="true"><svg class="c1"><use href="#ar"/></svg></span></a></li>`
    : `<li style="--i:${i}"><button type="button" class="pr" data-i="${i}" aria-pressed="false">${body}<span class="a" aria-hidden="true"><svg class="c1"><use href="#pl"/></svg><svg class="c2"><use href="#ck"/></svg></span></button></li>`;
}).join('');
function syncPrices() {
  document.querySelectorAll('#plist button.pr').forEach(b => { const [, , p, k, id] = K[b.dataset.i]; b.setAttribute('aria-pressed', k === 'r' ? st.s.includes('Bootloader Unlock') && st.u === p : $(id).checked); });
}
$('plist').addEventListener('click', e => {
  const b = e.target.closest('button.pr'); if (!b) return;
  const [, , , k, id] = K[b.dataset.i];
  if (k === 'r') { if (!$(id).checked) $(id).click(); if (!$('s-unlock').checked) $('s-unlock').click(); }
  else $(id).click();
  update(true);
});
const plIO = new IntersectionObserver(es => { if (es[0].isIntersecting) { $('plist').classList.add('lit'); plIO.disconnect(); } }, { threshold: .3 });
if (RM) $('plist').classList.add('lit'); else plIO.observe($('plist'));

const rail = $('rail');
rail.innerHTML = PHONES.map(([cn, n, rv]) => `<article class="pc" data-cn="${cn}"><div class="im">${rv ? `<span class="bd"><i></i>Unlocked here</span>` : ''}<canvas aria-hidden="true"></canvas><img alt="${esc(disp(n))}" loading="lazy" decoding="async"></div><div class="ft"><h3>${esc(disp(n))}</h3><div class="pp"><span><b>$${unlockPrice('Global', n)}</b>Global</span><button type="button" class="add" data-v="${esc(n)}"><svg aria-hidden="true"><use href="#pl"/></svg><span class="t">Add</span><span class="sr"> ${esc(disp(n))} to your request</span></button></div></div></article>`).join('');
const cards = [...rail.children];
const develop = c => { const im = c.querySelector('img'); if (!im.getAttribute('src')) im.src = img(c.dataset.cn); if (im.complete) im.classList.add('dev'); else im.onload = () => im.classList.add('dev'); };
const pcIO = new IntersectionObserver(es => es.forEach(e => {
  const c = e.target;
  if (!e.isIntersecting || c._p) return;
  c._p = 1; pcIO.unobserve(c);
  printPhone(c.querySelector('canvas'), img(c.dataset.cn), { cell: 4.4, dur: 700, done: () => setTimeout(() => develop(c), 200) });
}), { threshold: .35 });
cards.forEach(c => pcIO.observe(c));
function syncAdds() { const cur = norm(mi.value); rail.querySelectorAll('.add').forEach(b => { const on = norm(disp(b.dataset.v)) === cur; b.classList.toggle('on', on); b.querySelector('.t').textContent = on ? 'Added' : 'Add'; }); }
rail.addEventListener('click', e => { const b = e.target.closest('.add'); if (!b) return; pick(b.dataset.v); say(disp(b.dataset.v) + ' is on your request.'); });
const step = k => rail.scrollBy({ left: k * (cards[0].offsetWidth + 16) * 2, behavior: RM ? 'auto' : 'smooth' });
$('rp').addEventListener('click', () => step(-1)); $('rx').addEventListener('click', () => step(1));
rail.addEventListener('keydown', e => { if (e.target !== rail) return; if (e.key === 'ArrowRight') { e.preventDefault(); step(.5); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-.5); } });
const railNav = () => { const m = rail.scrollWidth - rail.clientWidth; $('rp').disabled = rail.scrollLeft < 4; $('rx').disabled = rail.scrollLeft > m - 4; };
rail.addEventListener('scroll', railNav, { passive: true });
const railRO = new ResizeObserver(railNav); railRO.observe(rail);

let fam = 'Poco', allOpen = false; const pf = $('pfind');
$('fam').insertAdjacentHTML('beforeend', FAM.map(f => `<button type="button" data-f="${esc(f)}" aria-pressed="${f === fam}">${esc(FN[f] || f)} <span>${M[f].length}</span></button>`).join(''));
const famPill = () => pill($('fam'), pf.value.trim() ? '#none' : `[data-f="${CSS.escape(fam)}"]`);
const renderPhones = () => {
  const q = norm(pf.value), list = q ? ALL.filter(([n]) => norm(n).includes(q)).map(x => x[0]) : M[fam];
  $('fam').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', !q && b.dataset.f === fam));
  $('ml').innerHTML = list.length ? list.map(n => `<button type="button" data-v="${esc(n)}">${PIC[n] ? `<img src="${img(PIC[n], 1)}" alt="" loading="lazy">` : '<span class="pd"><svg aria-hidden="true"><use href="#ph"/></svg></span>'}${esc(disp(n))}</button>`).join('') : `<p>Not on the list. Send me the model anyway and I'll check it.</p>`;
  const mo = $('more'); mo.hidden = list.length < 17; mo.firstChild.textContent = allOpen ? 'Show fewer' : `Show all ${list.length}`;
  $('ml').classList.toggle('open', allOpen || list.length < 17);
  famPill();
};
$('fam').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fam = b.dataset.f; pf.value = ''; renderPhones(); });
$('more').addEventListener('click', () => { allOpen = !allOpen; $('more').setAttribute('aria-expanded', allOpen); renderPhones(); });
pf.addEventListener('input', renderPhones);
$('ml').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; pick(b.dataset.v); go($('order')); say(disp(b.dataset.v) + ' is on your request.'); });
const famRO = new ResizeObserver(famPill); famRO.observe($('fam'));

$('cells').innerHTML = FAM.map(f => `<button type="button" data-f="${esc(f)}"><span class="nm">${esc(FN[f] || f)}</span><b>${M[f].length}<small>models</small></b><svg aria-hidden="true"><use href="#ar"/></svg></button>`).join('');
$('cells').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; fam = b.dataset.f; pf.value = ''; allOpen = true; $('more').setAttribute('aria-expanded', 'true'); renderPhones(); go($('all')); });

const STP = [['Now', 'Choose your phone', 'Pick the model, region and service above and send the request on Telegram.'], ['After I check it', 'Pay and agree a time', 'I check your model first. After you pay, we agree on an unlock time.'], ['At that time', 'Get unlocked', 'I unlock your bootloader, usually in 15 to 25 minutes. Keep your phone charged.'], ['Afterwards', 'Custom ROM or root', 'With the bootloader open you can install a custom ROM, root or a recovery.']];
const lst = $('lst');
lst.innerHTML = STP.map(([w, h, p], i) => `<li><span class="si" aria-hidden="true"><b>${i + 1}</b><svg><use href="#ck"/></svg></span><h3>${esc(h)}</h3><span class="wh">${esc(w)}</span><p>${esc(p)}</p></li>`).join('');
const lis = [...lst.children];
function logUp() {
  if (RM) { lst.style.setProperty('--pr', 1); lis.forEach(li => li.classList.add('ok')); return; }
  const a = innerHeight * .62, ts = lis.map(li => li.getBoundingClientRect().top + 34);
  lis.forEach((li, i) => { const ok = ts[i] < a - 70; li.classList.toggle('ok', ok); li.classList.toggle('run', !ok && ts[i] < a + 30); });
}
const lclk = $('lclk');
const tickClock = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); lclk.innerHTML = `${p(d.getHours())}:${p(d.getMinutes())}<i>:${p(d.getSeconds())}</i>`; };
tickClock(); setInterval(tickClock, 1000);

const YES = ["I miss the unlock time we agreed", "I can't unlock your phone", "The account I give you doesn't work on a supported phone, and I can't replace it"];
const NO = ["The problem isn't on my side", "You unlock the phone yourself, by any method, after paying", "The unlock worked"];
$('ry').innerHTML = YES.map(t => `<li><i aria-hidden="true"><svg><use href="#ck"/></svg></i><span>${esc(t)}</span></li>`).join('');
$('rn').innerHTML = NO.map(t => `<li><i aria-hidden="true"><svg><use href="#xx"/></svg></i><span>${esc(t)}</span></li>`).join('');

const ORD = [['Poco F6', 'peridot', 'Instant unlock done'], ['Poco X7 Pro', 'rodin', 'Unlock done'], ['Poco F5', 'marble', 'Instant unlock done in 5 minutes'], ['Redmi 10C', 'fog', 'Unlock done over Windows Quick Assist']];
$('done').innerHTML = ORD.map(([n, cn, c]) => `<li><div class="ph"><img src="${img(cn)}" alt="${esc(disp(n))}" loading="lazy"><span class="tg"><i></i>Unlocked</span></div><div class="bd"><b>${esc(disp(n))}</b><p>${esc(c)}</p></div></li>`).join('');

const FQ = [['Can I use my own Mi account?', 'Yes. I can give unlock permission to your own Mi account.'], ['Which phones are supported?', 'Xiaomi, Redmi and POCO phones that support bootloader unlocking. It depends on the model and the region, so send me both before you pay.'], ['Is unlocking safe for my phone?', 'Unlocking a bootloader usually erases the phone and carries some risk, so back up first. I unlock at the time we agree.'], ['How fast is it?', 'Instant unlock usually takes 15 to 25 minutes. I confirm the time for your model before you pay.'], ['Will Xiaomi ban me?', "I can't control Xiaomi's rules, so I can't promise how Xiaomi will treat any account or device."], ['What if the unlock fails?', 'You get a refund within 48 hours. The exact rules are in the refund section above.']];
$('fq').innerHTML = FQ.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}<i aria-hidden="true"></i></summary><div class="a"><p>${esc(a)}</p></div></details>`).join('');
$('fq').querySelectorAll('details').forEach(d => {
  const s = d.querySelector('summary'), a = d.querySelector('.a');
  s.addEventListener('click', e => {
    if (RM) return; e.preventDefault();
    if (d._an) d._an.cancel();
    if (!d.open) { d.classList.remove('cl'); d.open = true; const h = a.scrollHeight; d._an = a.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.16,1,.3,1)' }); }
    else { const h = a.scrollHeight; d.classList.add('cl'); d._an = a.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 360, easing: 'cubic-bezier(.4,0,.2,1)' }); d._an.onfinish = () => { d.open = false; d.classList.remove('cl'); }; }
  });
});

const mini = $('mini');
function miniUp() {
  if (!dirty) return;
  const r = $('order').getBoundingClientRect();
  mini.classList.toggle('on', (r.bottom < 80 || r.top > innerHeight) && scrollY + innerHeight < document.documentElement.scrollHeight - 160);
}

let sPend = false;
let heroH = 0;
const onS = () => { sPend = false; miniUp(); logUp(); const y = scrollY; hd.classList.toggle('sc', y > 8); hd.classList.toggle('ov', y < heroH - 64); };
new ResizeObserver(() => { heroH = hero.offsetHeight; onS(); }).observe(hero);
addEventListener('scroll', () => { if (!sPend) { sPend = true; requestAnimationFrame(onS); } }, { passive: true });
addEventListener('resize', onS);

renderPhones();
update(false);
onS();
if (document.fonts) document.fonts.ready.then(() => { segPill(); famPill(); });
}
