// One shared WebGL canvas for every 3D view on the page.
// Each view is a normal <div>; every frame its scene is drawn into that div's
// rectangle, clipped below the fixed header. Client only (never runs in prerender).
import * as THREE from "three";

export { THREE };
export const TAU = Math.PI * 2;
export const reduce = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const isLight = () => document.documentElement.classList.contains("light");
export const ease = (a, b, k) => a + (b - a) * k;

let R = null;
let canvas = null;
let raf = 0;
let last = 0;
let W0 = 0;
let H0 = 0;
const views = new Set();
const ray = new THREE.Raycaster();

function ensure() {
  if (R) return R;
  canvas = document.createElement("canvas");
  canvas.className = "gl-stage";
  canvas.setAttribute("aria-hidden", "true");
  document.body.appendChild(canvas);
  R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  R.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
  R.setClearColor(0, 0);
  return R;
}

function loop(now) {
  raf = requestAnimationFrame(loop);
  const dt = Math.min(0.05, (now - (last || now)) / 1000);
  last = now;
  const t = now / 1000;
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (w !== W0 || h !== H0) {
    W0 = w;
    H0 = h;
    R.setSize(w, h, false);
  }
  R.setScissorTest(false);
  R.clear();
  R.setScissorTest(true);
  const hdr = document.querySelector("header");
  const hb = Math.max(0, hdr ? hdr.getBoundingClientRect().bottom : 0);
  for (const v of views) {
    const r = v.el.getBoundingClientRect();
    if (r.bottom <= hb || r.top >= h || r.width < 2 || r.height < 2) continue;
    v.upd && v.upd(t, dt);
    const a = r.width / r.height;
    v.cam.aspect = a;
    const k = v.minA ? Math.max(1, v.minA / a) : 1;
    v.cam.position.copy(v.base).sub(v.look).multiplyScalar(k).add(v.look);
    v.cam.lookAt(v.look);
    v.cam.updateProjectionMatrix();
    const top = Math.max(r.top, hb);
    R.setViewport(r.left, h - r.bottom, r.width, r.height);
    R.setScissor(r.left, h - r.bottom, r.width, r.bottom - top);
    R.render(v.s, v.cam);
  }
}

function lights(s) {
  s.add(new THREE.HemisphereLight(0xe3e7ff, 0x0b0b12, 2.2));
  const k = new THREE.DirectionalLight(0xffffff, 2.6);
  k.position.set(3, 4, 5);
  s.add(k);
  const r = new THREE.DirectionalLight(0x8ea2ff, 2.8);
  r.position.set(-4, 1, -4);
  s.add(r);
}

// Register a 3D view on an element. Returns the view object; call removeView(v) to drop it.
export function addView(el, o = {}) {
  ensure();
  const s = new THREE.Scene();
  lights(s);
  const cam = new THREE.PerspectiveCamera(o.fov || 35, 1, 0.1, 100);
  const v = {
    el, s, cam,
    base: new THREE.Vector3(...(o.cam || [0, 0, 6])),
    look: new THREE.Vector3(...(o.look || [0, 0, 0])),
    minA: o.minA || 0,
    ptr: new THREE.Vector2(9, 9),
    inn: false, dn: false, mv: 0, lx: 0, ly: 0, rx: 0, ry: 0, vx: 0, vy: 0, touched: 0,
    off: [],
  };
  const setP = (e) => {
    const r = el.getBoundingClientRect();
    v.ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    v.inn = true;
  };
  const on = (type, fn) => {
    el.addEventListener(type, fn);
    v.off.push(() => el.removeEventListener(type, fn));
  };
  on("pointermove", (e) => {
    setP(e);
    if (!v.dn) return;
    const dx = e.clientX - v.lx;
    const dy = e.clientY - v.ly;
    v.mv += Math.abs(dx) + Math.abs(dy);
    v.lx = e.clientX;
    v.ly = e.clientY;
    v.vy = dx * 0.009;
    v.vx = dy * 0.005;
    v.ry += v.vy;
    v.rx = Math.max(-0.8, Math.min(0.8, v.rx + v.vx));
    v.touched = performance.now();
    v.drag && v.drag(dx, dy);
  });
  on("pointerdown", (e) => {
    v.dn = true;
    v.mv = 0;
    v.lx = e.clientX;
    v.ly = e.clientY;
    setP(e);
    try { el.setPointerCapture(e.pointerId); } catch { /* not supported */ }
  });
  on("pointerup", (e) => {
    if (!v.dn) return;
    v.dn = false;
    v.drop && v.drop();
    if (v.mv < 8 && v.click) v.click();
    if (e.pointerType !== "mouse") { v.inn = false; v.ptr.set(9, 9); }
  });
  on("pointercancel", () => { v.dn = false; v.drop && v.drop(); v.inn = false; v.ptr.set(9, 9); });
  on("pointerleave", () => { if (!v.dn) { v.inn = false; v.ptr.set(9, 9); } });
  views.add(v);
  if (!raf) raf = requestAnimationFrame(loop);
  return v;
}

export function removeView(v) {
  views.delete(v);
  v.off.forEach((f) => f());
  v.s.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    const m = o.material;
    if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { if (x.map) x.map.dispose(); x.dispose(); });
  });
  if (!views.size && raf) { cancelAnimationFrame(raf); raf = 0; last = 0; }
}

export const pick = (v, objs) => {
  if (!v.inn) return null;
  ray.setFromCamera(v.ptr, v.cam);
  return ray.intersectObjects(objs, true)[0] || null;
};
export const pickPlane = (v, plane, out) => {
  ray.setFromCamera(v.ptr, v.cam);
  return ray.ray.intersectPlane(plane, out);
};
export const inertia = (v, dt) => {
  if (v.dn) return;
  const k = Math.pow(0.04, dt);
  v.vy *= k;
  v.vx *= k;
  v.ry += v.vy;
  v.rx += (0 - v.rx) * Math.min(1, dt * 1.2);
};

/* ---------- shared helpers ---------- */
export const AC = "#8ea2ff";
export const AC2 = "#c7d0ff";
export const std = (c, o = {}) =>
  new THREE.MeshStandardMaterial({
    color: c, metalness: o.m ?? 0.3, roughness: o.r ?? 0.38, flatShading: !!o.flat,
    emissive: o.e || 0, emissiveIntensity: o.ei || 0,
  });
export const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
export const tex = (c) => {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = Math.min(8, ensure().capabilities.getMaxAnisotropy());
  return t;
};
export const rr = (x, a, b, w, h, r) => {
  x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r);
  x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath();
};
export const rrS = (w, h, r) => {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
};
export const poly = (p) => { const s = new THREE.Shape(); p.forEach((q, i) => (i ? s.lineTo(q[0], q[1]) : s.moveTo(q[0], q[1]))); s.closePath(); return s; };
let dot = null;
export const dotT = () => {
  if (dot) return dot;
  const c = mk(64, 64), x = c.getContext("2d"), g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "#fff"); g.addColorStop(0.5, "#ffffffcc"); g.addColorStop(1, "#fff0");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  dot = new THREE.CanvasTexture(c);
  return dot;
};
export const FONT = '"Manrope Variable", Manrope, system-ui, sans-serif';
export const MONO = '"IBM Plex Mono", ui-monospace, monospace';
export const T = (x, s, px, X, Y, o = {}) => {
  x.fillStyle = o.c || "#fff"; x.font = `${o.w || 600} ${px}px ${o.f || FONT}`; x.textAlign = o.a || "left"; x.fillText(s, X, Y);
};

// A phone with a canvas screen. Screen canvas should be 480 x 1030.
// A flagship-style phone modelled on the Xiaomi 18 Pro Max's shape:
// 163.4 x 77.6 x 8.4 mm body, flat 6.9" screen with ~1 mm bezels. On the back,
// a wide camera island with a raised frame sits across the top: two big lenses
// on one side and a glowing rear screen beside them. Under it, a dark capsule
// holds the ultrawide lens, with the flash next to it.
// The rear screen fills the whole camera island. On it: two lenses on the left,
// then a glowing glass "18" (a tall rounded "1", and an "8" of two stacked lobes
// whose round left ends overlap the "1"). Positions follow a close-up photo of
// the phone. The red finish also shows clock hands on the "8".
export function rearScreen(glow, core, clock) {
  const Wc = 664, Hc = 400, c = mk(Wc, Hc), x = c.getContext("2d");
  const q = new THREE.Color(glow), col = (a) => `rgba(${q.r * 255 | 0},${q.g * 255 | 0},${q.b * 255 | 0},${a})`;
  // dark screen lit from behind the glass, brightest behind the "1"
  x.fillStyle = "#040203"; x.fillRect(0, 0, Wc, Hc);
  let gr = x.createRadialGradient(320, 150, 20, 360, 200, 430);
  gr.addColorStop(0, col(0.85)); gr.addColorStop(0.5, col(0.42)); gr.addColorStop(1, col(0.12));
  x.fillStyle = gr; x.fillRect(0, 0, Wc, Hc);
  gr = x.createLinearGradient(0, 0, 0, Hc); // darker toward the bottom
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,.45)");
  x.fillStyle = gr; x.fillRect(0, 0, Wc, Hc);
  gr = x.createLinearGradient(0, 0, 230, 0); // the lens side stays dark
  gr.addColorStop(0, "rgba(0,0,0,.85)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  x.fillStyle = gr; x.fillRect(0, 0, 230, Hc);
  x.fillStyle = "#000";
  for (const y of [102, 299]) { x.beginPath(); x.arc(108, y, 90, 0, 7); x.fill(); }
  // shapes, in canvas pixels
  const pill = (ctx) => { ctx.beginPath(); rr(ctx, 233, 18, 138, 362, 69); };
  const lobe = (y0, h) => (ctx) => {
    const l = 329, r = 612, k = 86;
    ctx.beginPath();
    ctx.moveTo(l + h / 2, y0);
    ctx.lineTo(r - k, y0); ctx.arcTo(r, y0, r, y0 + k, k);
    ctx.lineTo(r, y0 + h - k); ctx.arcTo(r, y0 + h, r - k, y0 + h, k);
    ctx.lineTo(l + h / 2, y0 + h);
    ctx.arc(l + h / 2, y0 + h / 2, h / 2, Math.PI / 2, Math.PI * 1.5);
    ctx.closePath();
  };
  const top = lobe(24, 191), bot = lobe(186, 194);
  const glass = (sh, lx, ly) => {
    x.save(); sh(x); x.clip();
    // tinted glass body, a little darker than what is behind it
    x.fillStyle = "rgba(8,0,0,.55)"; x.fillRect(0, 0, Wc, Hc);
    x.globalCompositeOperation = "lighter";
    gr = x.createLinearGradient(0, 0, 0, Hc);
    gr.addColorStop(0, col(0.2)); gr.addColorStop(1, col(0.08));
    x.fillStyle = gr; x.fillRect(0, 0, Wc, Hc);
    // light gathers inside the edges
    x.shadowColor = col(1); x.shadowBlur = 40;
    x.strokeStyle = col(0.3); x.lineWidth = 40; sh(x); x.stroke();
    x.shadowBlur = 0;
    // light enters from the left: bright there, fading across the glass
    gr = x.createLinearGradient(lx, 0, lx + 150, 0);
    gr.addColorStop(0, col(0.5)); gr.addColorStop(1, col(0));
    x.fillStyle = gr; x.fillRect(0, 0, Wc, Hc);
    gr = x.createRadialGradient(lx + 30, ly, 0, lx + 30, ly, 130);
    gr.addColorStop(0, "rgba(255,235,220,.22)"); gr.addColorStop(1, "rgba(255,235,220,0)");
    x.fillStyle = gr; x.fillRect(0, 0, Wc, Hc);
    x.restore();
    // crisp rim
    x.save(); x.globalCompositeOperation = "lighter";
    x.shadowColor = col(1); x.shadowBlur = 16;
    x.strokeStyle = col(0.4); x.lineWidth = 4; sh(x); x.stroke();
    x.shadowBlur = 4; x.globalAlpha = 0.4; x.strokeStyle = core; x.lineWidth = 1.5; sh(x); x.stroke();
    x.restore();
  };
  glass(pill, 236, 150);
  glass(top, 332, 110);
  glass(bot, 332, 280);
  // the lobes' rims show through where they cross the "1"
  x.save(); x.globalCompositeOperation = "lighter"; x.globalAlpha = 0.5;
  x.shadowColor = col(1); x.shadowBlur = 14; x.strokeStyle = col(0.6); x.lineWidth = 3; pill(x); x.stroke();
  x.restore();
  if (clock) {
    x.save(); x.fillStyle = core; x.strokeStyle = core; x.lineCap = "round";
    x.shadowColor = col(1); x.shadowBlur = 12;
    x.lineWidth = 5; x.beginPath(); x.moveTo(440, 189); x.lineTo(566, 116); x.stroke(); // minute hand
    x.beginPath(); rr(x, 418, 216, 18, 114, 9); x.fill(); // hour hand
    x.beginPath(); x.arc(427, 197, 11, 0, 7); x.fill(); // centre
    x.restore();
  }
  return c;
}
export function phone(color, canvas) {
  const g = new THREE.Group(), W = 1, H = 2.105, Dp = 0.085, b = 0.012, R = 0.14;
  const back = -Dp / 2 - b, front = Dp / 2 + b;
  const geo = new THREE.ExtrudeGeometry(rrS(W, H, R), { depth: Dp, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 3, curveSegments: 20 });
  geo.translate(0, 0, -Dp / 2);
  const mat = std(color, { m: 0.2, r: 0.55 }); // matte back panel
  const frame = std(color, { m: 0.85, r: 0.25 }); // polished frame in the same colour
  g.add(new THREE.Mesh(geo, [mat, frame]));
  // black front glass, then the screen with very thin bezels
  const fg = new THREE.Mesh(new THREE.ShapeGeometry(rrS(W + b * 1.6, H + b * 1.6, R + b), 20), new THREE.MeshBasicMaterial({ color: 0x030304 }));
  fg.position.z = front + 0.001; g.add(fg);
  const sw = W - 0.03, sh = H - 0.03, sg = new THREE.ShapeGeometry(rrS(sw, sh, R - 0.012), 20);
  const p = sg.attributes.position, uv = sg.attributes.uv;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / sw + 0.5, p.getY(i) / sh + 0.5);
  const t = tex(canvas), scr = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ map: t }));
  scr.position.z = front + 0.002;
  g.add(scr);
  const flat = (geo2) => { const q = geo2.attributes.position, u = geo2.attributes.uv; geo2.computeBoundingBox(); const bb = geo2.boundingBox; for (let i = 0; i < q.count; i++) u.setXY(i, (q.getX(i) - bb.min.x) / (bb.max.x - bb.min.x), (q.getY(i) - bb.min.y) / (bb.max.y - bb.min.y)); return geo2; };
  // camera island: a raised polished frame in the body colour; the screen fills it
  const iw = 0.88, ih = 0.555, icy = H / 2 - 0.06 - ih / 2, id = 0.03, inW = iw - 0.06, inH = ih - 0.06;
  const isl = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rrS(iw, ih, 0.16), { depth: id, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 4, curveSegments: 20 }),
    frame,
  );
  isl.position.set(0, icy, back - id); g.add(isl);
  const edge = new THREE.Mesh(new THREE.ShapeGeometry(rrS(inW + 0.012, inH + 0.012, 0.135), 20), new THREE.MeshBasicMaterial({ color: 0x000000 }));
  edge.rotation.y = Math.PI; edge.position.set(0, icy, back - id - 0.0145); g.add(edge);
  // rear screen, two stacked planes so one finish can fade into the next
  const glow = new THREE.MeshBasicMaterial(), glow2 = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0 });
  const rg = flat(new THREE.ShapeGeometry(rrS(inW, inH, 0.13), 20));
  [[glow, 0.0152], [glow2, 0.0158]].forEach(([m, dz]) => {
    const rs = new THREE.Mesh(rg, m);
    rs.rotation.y = Math.PI; rs.position.set(0, icy, back - id - dz); g.add(rs);
  });
  // canvas pixel (px, py) on the rear screen -> position on the phone (seen from behind)
  const sx = (px) => inW / 2 - (px / 664) * inW, sy = (py) => icy + inH / 2 - (py / 400) * inH;
  // lenses: thick black ring, dark glass, blue-violet coating
  const ringM = std(0x0b0b0e, { m: 0.6, r: 0.25 }), lipM = std(0x8a8f99, { m: 1, r: 0.25 }), glassM = std(0x030306, { m: 0.9, r: 0.06 }), coatM = std(0x3b46b8, { m: 0.5, r: 0.08, e: 0x1a2070, ei: 0.7 });
  const lens = (x, y, r, z, inner = 0.45) => {
    const cyl = (rad, h, m, dz = 0) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, 48), m); o.rotation.x = Math.PI / 2; o.position.set(x, y, z - dz); g.add(o); };
    cyl(r, 0.026, ringM);
    cyl(r * 1.02, 0.004, lipM, -0.011);
    cyl(r * inner, 0.03, glassM, 0.001);
    const co = new THREE.Mesh(new THREE.CircleGeometry(r * inner * 0.42, 28), coatM); co.rotation.y = Math.PI; co.position.set(x - r * 0.04, y + r * 0.05, z - 0.0165); g.add(co);
  };
  lens(sx(108), sy(102), 0.104, back - id - 0.03, 0.5);
  lens(sx(108), sy(299), 0.104, back - id - 0.03, 0.55);
  // under the island: a black capsule holding a small lens, then the flash
  const ibot = icy - ih / 2, mm = 0.82 / 555; // photo pixels -> units
  const capX = inW / 2 - 88 * mm, capY = ibot - 72 * mm;
  const cap = new THREE.Mesh(new THREE.ExtrudeGeometry(rrS(123 * mm, 50 * mm, 25 * mm), { depth: 0.006, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 2, curveSegments: 14 }), std(0x050507, { m: 0.5, r: 0.12 }));
  cap.position.set(capX, capY, back - 0.006); g.add(cap);
  lens(inW / 2 - 53 * mm, capY, 0.022, back - 0.011, 0.6);
  [[95, 0.008], [125, 0.006]].forEach(([px, r]) => { const d = new THREE.Mesh(new THREE.CircleGeometry(r, 16), std(0x14151a, { m: 0.5, r: 0.3 })); d.rotation.y = Math.PI; d.position.set(inW / 2 - px * mm, capY, back - 0.0105); g.add(d); });
  const flX = inW / 2 - 185 * mm;
  const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.006, 40), std(0xd9dce2, { m: 1, r: 0.18 }));
  fl.rotation.x = Math.PI / 2; fl.position.set(flX, capY, back - 0.003); g.add(fl);
  const fc = new THREE.Mesh(new THREE.CircleGeometry(0.009, 20), std(0xf2c46a, { m: 0.8, r: 0.3, e: 0x6b5020, ei: 0.4 }));
  fc.rotation.y = Math.PI; fc.position.set(flX, capY, back - 0.0062); g.add(fc);
  // side buttons on the right edge
  [[0.5, 0.26], [0.17, 0.14]].forEach(([y, hh]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.02, hh, 0.04), frame); m.position.set(W / 2 + b + 0.006, y, 0); g.add(m); });
  g.userData = { mat, frame, glow, glow2, t, scr };
  return g;
}
