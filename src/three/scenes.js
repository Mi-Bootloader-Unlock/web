// The 3D scenes used on the homepage. Each mount() returns { dispose, ...controls }.
import {
  THREE, TAU, reduce, rearScreen, isLight, ease, addView, removeView, pick, pickPlane, inertia,
  AC, AC2, std, mk, tex, rr, rrS, poly, dotT, T, MONO, phone,
} from "./stage";

const TW = 480, TH = 1030;

/* ---------- phone screen drawings ---------- */
function statusBar(x) {
  T(x, "9:41", 24, 44, 60, { w: 700 });
  T(x, "5G  86%", 24, TW - 44, 60, { w: 700, a: "right" });
  x.fillStyle = "#000"; x.beginPath(); x.arc(TW / 2, 52, 13, 0, 7); x.fill();
}
function padlock(x, cx, cy, s, open, col) {
  x.lineWidth = s * 0.16; x.strokeStyle = col; x.lineCap = "round";
  const lift = open ? s * 0.32 : 0;
  x.beginPath();
  x.moveTo(cx - s * 0.42, cy - s * 0.1 - lift);
  x.arc(cx, cy - s * 0.42 - lift, s * 0.42, Math.PI, 0);
  x.lineTo(cx + s * 0.42, open ? cy - s * 0.42 - lift : cy - s * 0.1);
  x.stroke();
  x.fillStyle = col; rr(x, cx - s * 0.66, cy - s * 0.12, s * 1.32, s * 1.02, s * 0.18); x.fill();
  x.fillStyle = "#101014"; x.beginPath(); x.arc(cx, cy + s * 0.3, s * 0.13, 0, 7); x.fill();
  x.fillRect(cx - s * 0.05, cy + s * 0.32, s * 0.1, s * 0.26);
}
const HERO_TXT = [
  ["Bootloader locked", "Tap to start the unlock"],
  ["Connecting", "Checking your device"],
  ["Unlocking", "Please keep the phone connected"],
  ["Unlocked", "Ready for custom ROM or root"],
];
// The "Unlocked" stage shows the phone's "Mi Unlock status" screen. It is drawn
// as sharp graphics at the screen's full resolution (a small screenshot would
// look blurry when the phone is shown large). Layout follows the real screen.
const SYS = "Roboto, 'Segoe UI', Arial, sans-serif";
function drawUnlockedShot(x) {
  const k = TW / 376, oy = (TH - 750 * k) / 2; // the real screen is 376 x 750
  const P = (v) => v * k, Y = (v) => oy + v * k;
  x.save();
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, TW, TH);
  x.textBaseline = "middle";
  // status bar
  x.fillStyle = "#1a1a1a"; x.font = `500 ${P(12.5)}px ${SYS}`; x.textAlign = "left";
  x.fillText("4:00 PM", P(22), Y(17));
  x.strokeStyle = "#1a1a1a"; x.lineWidth = P(1.3); x.lineCap = "round"; x.lineJoin = "round";
  // no-SIM box
  rr(x, P(281), Y(12), P(12), P(10), P(2)); x.stroke();
  x.beginPath(); x.moveTo(P(284), Y(14.5)); x.lineTo(P(290), Y(19.5)); x.moveTo(P(290), Y(14.5)); x.lineTo(P(284), Y(19.5)); x.stroke();
  // wi-fi
  for (const [r, w] of [[9, 1.4], [6, 1.4], [3, 1.4]]) { x.lineWidth = P(w); x.beginPath(); x.arc(P(306), Y(22), P(r), -Math.PI * 0.75, -Math.PI * 0.25); x.stroke(); }
  x.beginPath(); x.arc(P(306), Y(21.5), P(1.2), 0, 7); x.fillStyle = "#1a1a1a"; x.fill();
  // battery with charge
  x.lineWidth = P(1.2); rr(x, P(320), Y(11.5), P(20), P(11), P(3)); x.stroke();
  x.fillRect(P(340.5), Y(15), P(1.6), P(4));
  x.font = `600 ${P(8.5)}px ${SYS}`; x.textAlign = "center"; x.fillText("4", P(330), Y(17.3));
  x.beginPath(); x.moveTo(P(349), Y(11)); x.lineTo(P(345.5), Y(18)); x.lineTo(P(348.5), Y(18)); x.lineTo(P(347), Y(23)); x.lineTo(P(352), Y(15.5)); x.lineTo(P(349), Y(15.5)); x.closePath(); x.fill();
  // title bar
  x.lineWidth = P(1.8);
  x.beginPath(); x.moveTo(P(35), Y(48)); x.lineTo(P(27), Y(56)); x.lineTo(P(35), Y(64)); x.stroke();
  x.font = `500 ${P(18)}px ${SYS}`; x.textAlign = "center"; x.fillStyle = "#111111";
  x.fillText("Mi Unlock status", P(188), Y(56));
  // grey circle with an open padlock and "!", drawn 3x larger and centred
  // higher on the screen so it reads clearly when the phone is small
  const cx = P(188), cy = Y(224);
  x.save(); x.translate(cx, Y(320)); x.scale(3, 3); x.translate(-cx, -cy);
  x.fillStyle = "#b5b5b5"; x.beginPath(); x.arc(cx, cy, P(45), 0, 7); x.fill();
  x.strokeStyle = "#ffffff"; x.lineWidth = P(5); x.lineCap = "butt";
  x.beginPath(); // open shackle: right leg goes into the body, left leg is lifted out
  x.moveTo(P(201), Y(229)); x.lineTo(P(201), Y(212)); x.arc(P(188), Y(212), P(13), 0, Math.PI, true); x.lineTo(P(175), Y(216)); x.stroke();
  x.fillStyle = "#ffffff"; rr(x, P(166), Y(222), P(44), P(32), P(6)); x.fill();
  x.fillStyle = "#b5b5b5"; rr(x, P(185.8), Y(229), P(4.4), P(13), P(2.2)); x.fill();
  x.beginPath(); x.arc(P(188), Y(246.5), P(2.6), 0, 7); x.fill();
  x.restore();
  // message
  x.fillStyle = "#222222"; x.font = `600 ${P(30)}px ${SYS}`;
  x.fillText("This device is unlocked", P(188), Y(512), P(350));
  x.restore();
  return true;
}
function drawHero(x, st, p, t) {
  if (st === 3 && drawUnlockedShot(x)) return;
  x.fillStyle = "#101014"; x.fillRect(0, 0, TW, TH);
  if (st === 3) {
    const g = x.createRadialGradient(TW / 2, 400, 10, TW / 2, 400, 420);
    g.addColorStop(0, "#8ea2ff40"); g.addColorStop(1, "#8ea2ff00");
    x.fillStyle = g; x.fillRect(0, 0, TW, TH);
  }
  statusBar(x);
  const cx = TW / 2, cy = 400, R = 150;
  x.lineCap = "round"; x.lineWidth = 22; x.strokeStyle = "#2a2a34"; x.beginPath(); x.arc(cx, cy, R, 0, 7); x.stroke();
  x.strokeStyle = AC2; x.beginPath();
  if (st === 1) x.arc(cx, cy, R, t * 4, t * 4 + 1.3);
  else if (st >= 2) x.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + TAU * (st === 3 ? 1 : p));
  x.stroke();
  if (st === 2) T(x, Math.round(p * 100) + "%", 60, cx, cy + 22, { w: 800, a: "center" });
  else padlock(x, cx, cy + 10, 70, st === 3, st === 3 ? AC2 : "#e8e9f2");
  T(x, HERO_TXT[st][0], 42, cx, 650, { w: 800, a: "center" });
  T(x, HERO_TXT[st][1], 25, cx, 700, { w: 500, c: "#9a9aab", a: "center" });
  T(x, ["fastboot · locked", "fastboot · connected", "unlocking · " + Math.round(p * 100) + "%", "fastboot · unlocked"][st], 22, cx, 760, { f: MONO, w: 500, c: AC2, a: "center" });
  x.fillStyle = st === 3 ? AC2 : "#24242d"; rr(x, cx - 140, 840, 280, 80, 40); x.fill();
  T(x, ["Unlock", "Please wait", "Please wait", "Done"][st], 28, cx, 890, { w: 800, c: st === 3 ? "#141633" : "#fff", a: "center" });
}

/* ---------- hero: phone in a particle cloud ---------- */
export function hero(el, { onStage } = {}) {
  const v = addView(el, { cam: [0, 0, 8.4], minA: 1 });
  const sc = mk(TW, TH), sx = sc.getContext("2d");
  drawHero(sx, 0, 0, 0);
  const hp = phone(0xe9e9ec, sc), hg = new THREE.Group();
  hp.scale.setScalar(2); // phone shown at double size
  hg.add(hp); v.s.add(hg);
  const CR = 2.5, N = 1700, pos = new Float32Array(N * 3), col = new Float32Array(N * 3), B = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (2 * (i + 0.5)) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996;
    B.push([Math.cos(a) * r, y, Math.sin(a) * r, Math.random()]);
    pos.set([B[i][0] * CR, B[i][1] * CR, B[i][2] * CR], i * 3);
  }
  const pg = new THREE.BufferGeometry();
  pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  pg.setAttribute("color", new THREE.BufferAttribute(col, 3));
  hg.add(new THREE.Points(pg, new THREE.PointsMaterial({ size: 0.06, map: dotT(), vertexColors: true, transparent: true, depthWrite: false })));
  let st = 0, sT = 0, prog = 0, auto = !reduce(), lastDraw = 0;
  // the phone cycles through its four finishes: body, frame and rear-screen glow
  const FINISH = [
    { body: 0xe8e8eb, frame: 0xd9dbe0, glow: 0x1fe0b0, core: "#d4fff2" }, // white, teal glow
    { body: 0x3b4045, frame: 0x50555b, glow: 0xff8a1e, core: "#ffe6b8" }, // grey, orange glow
    { body: 0x9e1f33, frame: 0xc23a4c, glow: 0xff5236, core: "#ffd6c8", clock: true }, // red, red-orange glow
    { body: 0x272ca6, frame: 0x3b42cf, glow: 0x3a5cff, core: "#d6ddff" }, // blue, blue glow
  ].map((f) => ({ body: new THREE.Color(f.body), frame: new THREE.Color(f.frame), screen: tex(rearScreen(f.glow, f.core, f.clock)) }));
  const FIN_S = 5; // seconds per colour
  const finish = (t) => {
    const u = t / FIN_S, i = Math.floor(u) % 4, j = (i + 1) % 4;
    const m = Math.max(0, (u % 1 - 0.75) / 0.25), e = m * m * (3 - 2 * m); // blend in the last quarter
    const { mat, frame, glow, glow2 } = hp.userData;
    mat.color.copy(FINISH[i].body).lerp(FINISH[j].body, e);
    frame.color.copy(FINISH[i].frame).lerp(FINISH[j].frame, e);
    if (glow.map !== FINISH[i].screen) { glow.map = FINISH[i].screen; glow.needsUpdate = true; }
    if (glow2.map !== FINISH[j].screen) { glow2.map = FINISH[j].screen; glow2.needsUpdate = true; }
    glow2.opacity = e;
  };
  const ac = new THREE.Color(AC), base = new THREE.Color(), tc = new THREE.Color();
  const set = (i, user) => {
    st = i; sT = 0; prog = 0;
    if (user) auto = false;
    drawHero(sx, st, 0, 0); hp.userData.t.needsUpdate = true;
    onStage && onStage(i);
  };
  v.click = () => { if (pick(v, [hp])) set((st + 1) % 4, true); };
  v.upd = (t, dt) => {
    sT += dt;
    if (st === 2) prog = Math.min(1, prog + dt / 3);
    if (auto && sT > [3, 2.2, 3.4, 4][st]) set((st + 1) % 4);
    if ((st === 1 || st === 2) && t - lastDraw > 0.07) { lastDraw = t; drawHero(sx, st, prog, t); hp.userData.t.needsUpdate = true; }
    inertia(v, dt);
    if (st === 3 && !v.dn) { const n = Math.round(v.ry / TAU) * TAU; v.ry = ease(v.ry, n, Math.min(1, dt * 3)); v.vy *= 0.8; }
    else if (!v.dn && !reduce()) v.ry += dt * 0.25;
    finish(t);
    hg.rotation.y = v.ry;
    hg.rotation.x = v.rx + (v.inn && !v.dn ? -v.ptr.y * 0.15 : 0) + 0.08;
    hp.position.y = reduce() ? 0 : Math.sin(t * 1.3) * 0.04;
    el.style.cursor = pick(v, [hp]) ? "pointer" : "";
    base.set(isLight() ? 0x6b7090 : 0xb9bccb);
    const k = Math.min(1, dt * (st === 3 ? 3 : 4));
    for (let i = 0; i < N; i++) {
      const b = B[i], o = i * 3;
      let x, y, z, l = 0;
      if (st === 3) {
        // a ring opens around the phone
        const a = (i / N) * TAU * 3 + b[3] * 0.3, rad = 2.45 + (b[3] - 0.5) * 0.2;
        x = Math.cos(a) * rad; y = Math.sin(a) * rad; z = -0.35 + (b[3] - 0.5) * 0.15; l = 1;
      } else {
        let r = CR;
        if (st === 0) r *= 1 + Math.sin(t * 1.3 + b[3] * TAU) * 0.025;
        if (st === 1) { const band = Math.sin(t * 2.2) * 0.95; l = Math.max(0, 1 - Math.abs(b[1] - band) * 6); r *= 1 + l * 0.07; }
        if (st === 2) {
          const a = Math.atan2(b[2], b[0]) + t * 1.6, q = b[1] * Math.PI, Rt = 2.3, rt = 0.25;
          if ((1 - b[1]) / 2 < prog) { x = (Rt + rt * Math.cos(q)) * Math.cos(a); z = (Rt + rt * Math.cos(q)) * Math.sin(a); y = rt * Math.sin(q) * 1.3; l = 1; }
        }
        if (x === undefined) { x = b[0] * r; y = b[1] * r; z = b[2] * r; }
      }
      pos[o] = ease(pos[o], x, k); pos[o + 1] = ease(pos[o + 1], y, k); pos[o + 2] = ease(pos[o + 2], z, k);
      tc.copy(base).lerp(ac, l);
      col[o] = ease(col[o], tc.r, k); col[o + 1] = ease(col[o + 1], tc.g, k); col[o + 2] = ease(col[o + 2], tc.b, k);
    }
    pg.attributes.position.needsUpdate = true; pg.attributes.color.needsUpdate = true;
  };
  document.fonts?.ready.then(() => { drawHero(sx, st, prog, 0); hp.userData.t.needsUpdate = true; });

  return { dispose: () => removeView(v), set: (i) => set(i, true) };
}

/* ---------- small objects for the stats cards ---------- */
// The four stat icons play their effect by themselves, one after another
// (each for about 2.4 s in an 8 s cycle). Hovering still plays it at once.
const AUTO_CYCLE = 8, AUTO_ON = 2.4;
const autoPulse = (t, slot) => {
  if (reduce()) return 0;
  const p = (t + AUTO_CYCLE - slot * 2) % AUTO_CYCLE; // 0..cycle
  return p < AUTO_ON ? Math.sin((p / AUTO_ON) * Math.PI) ** 0.6 : 0;
};
function statView(el, build, slot = 0) {
  const v = addView(el, { cam: [0, 0, 4.6], minA: 1.1 });
  const obj = build(), g = new THREE.Group();
  g.add(obj.g); v.s.add(g);
  let a = 0, h = 0, flip = 0;
  v.upd = (t, dt) => {
    inertia(v, dt);
    const auto = autoPulse(t, slot);
    h = ease(h, v.inn ? 1 : auto, Math.min(1, dt * 5));
    // a quick hop and spin while the automatic effect plays
    flip += dt * auto * 2.6;
    g.position.y = Math.sin(Math.min(1, auto) * Math.PI * 0.5) * 0.18;
    g.rotation.z = 0;
    a += dt * (reduce() ? 0 : 0.35 + h * 1.4);
    g.rotation.y = a + flip + v.ry + (v.inn ? v.ptr.x * 0.4 : 0);
    g.rotation.x = v.rx - (v.inn ? v.ptr.y * 0.3 : 0);
    g.scale.setScalar(1 + h * 0.08);
    obj.upd && obj.upd(t, dt, h);
  };
  return { dispose: () => removeView(v) };
}
const STATS = {
  // open padlock: the shackle lifts on hover
  lock() {
    const g = new THREE.Group(), body = std(0x8ea2ff, { m: 0.35, r: 0.3 });
    const bg = new THREE.ExtrudeGeometry(rrS(1.3, 1, 0.18), { depth: 0.5, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 12 });
    bg.center();
    const b = new THREE.Mesh(bg, body); b.position.y = -0.35; g.add(b);
    const sh = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 16, 40, Math.PI), std(0xe8e9f2, { m: 0.7, r: 0.2 }));
    const legs = new THREE.Group(); legs.add(sh);
    [-0.42, 0.42].forEach((x) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.35, 16), sh.material); l.position.set(x, -0.17, 0); legs.add(l); });
    legs.position.y = 0.32; g.add(legs);
    const key = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 20), std(0x0d0e18)); key.rotation.x = Math.PI / 2; key.position.set(0, -0.3, 0.3); g.add(key);
    return { g, upd: (t, dt, h) => { legs.position.y = 0.32 + h * 0.3; legs.rotation.y = h * 0.9; } };
  },
  // stopwatch: the hand spins faster on hover
  clock() {
    const g = new THREE.Group(), m = std(0xe8e9f2, { r: 0.3 });
    const face = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.24, 48), m); face.rotation.x = Math.PI / 2; g.add(face);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.08, 16, 60), std(0x8ea2ff, { m: 0.4, r: 0.3 })); g.add(rim);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.25, 20), rim.material); top.position.y = 1.02; g.add(top);
    for (let i = 0; i < 12; i++) { const k = new THREE.Mesh(new THREE.BoxGeometry(0.05, i % 3 ? 0.08 : 0.16, 0.04), std(0x2a2a34)); const a = (i / 12) * TAU; k.position.set(Math.sin(a) * 0.68, Math.cos(a) * 0.68, 0.13); k.rotation.z = -a; g.add(k); }
    const hand = new THREE.Group(), hm = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.6, 0.04), std(0x8ea2ff, { e: 0x8ea2ff, ei: 0.4 })); hm.position.y = 0.28; hand.add(hm); hand.position.z = 0.15; g.add(hand);
    let a = 0;
    return { g, upd: (t, dt, h) => { a -= dt * (reduce() ? 0 : 1 + h * 8); hand.rotation.z = a; } };
  },
  // shield with a tick that lifts on hover
  shield() {
    const s = new THREE.Shape();
    s.moveTo(0, 1); s.quadraticCurveTo(0.5, 0.86, 0.82, 0.78); s.lineTo(0.82, 0.1); s.quadraticCurveTo(0.78, -0.62, 0, -1);
    s.quadraticCurveTo(-0.78, -0.62, -0.82, 0.1); s.lineTo(-0.82, 0.78); s.quadraticCurveTo(-0.5, 0.86, 0, 1);
    const sg = new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 4, curveSegments: 20 }); sg.center();
    const g = new THREE.Group(); g.add(new THREE.Mesh(sg, std(0x8ea2ff, { m: 0.35, r: 0.3 })));
    const ck = new THREE.ExtrudeGeometry(poly([[-0.46, 0.02], [-0.36, 0.12], [-0.12, -0.12], [0.34, 0.34], [0.44, 0.24], [-0.12, -0.32]]), { depth: 0.08, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2 }); ck.center();
    const c = new THREE.Mesh(ck, std(0x0d0e18, { m: 0.2, r: 0.4 })); c.position.z = 0.2; g.add(c); g.scale.setScalar(0.95);
    return { g, upd: (t, dt, h) => { c.position.z = 0.2 + h * 0.25; c.scale.setScalar(1 + h * 0.15); } };
  },
  // globe with orbiting dots for support hours
  globe() {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.78, 32, 24), std(0x1b1d2c, { m: 0.2, r: 0.6 })));
    g.add(new THREE.Mesh(new THREE.SphereGeometry(0.8, 18, 12), new THREE.MeshBasicMaterial({ color: 0x8ea2ff, wireframe: true, transparent: true, opacity: 0.55 })));
    const orb = [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 12), std(0xffffff, { e: 0xffffff, ei: 0.4 })); g.add(m); return m; });
    return { g, upd: (t, dt, h) => orb.forEach((m, i) => { const a = t * (1 + h * 2) + (i * TAU) / 3; m.position.set(Math.cos(a) * (1.15 + h * 0.2), Math.sin(a * 1.3) * 0.45, Math.sin(a) * (1.15 + h * 0.2)); }) };
  },
};
const SLOT = { lock: 0, clock: 1, shield: 2, globe: 3 };
export const stat = (el, { kind }) => statView(el, STATS[kind] || STATS.lock, SLOT[kind] || 0);

/* ---------- how it works: exploded stack, one layer per step ---------- */
export function stack(el, { labels = [], onStep } = {}) {
  const v = addView(el, { cam: [4.6, 3.9, 5.6], look: [0, 1.05, 0], minA: 1 });
  const colors = [0xc7d0ff, 0x8ea2ff, 0x5a69c9, 0x3d4f78];
  const sg = new THREE.ExtrudeGeometry(rrS(2.6, 1.7, 0.18), { depth: 0.14, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 12 });
  sg.rotateX(-Math.PI / 2);
  const grp = new THREE.Group(); v.s.add(grp);
  const slabs = labels.map((l, i) => {
    const g = new THREE.Group(), m = std(colors[i % 4], { m: 0.25, r: 0.35, e: 0x8ea2ff, ei: 0 });
    g.add(new THREE.Mesh(sg, m));
    const c = mk(520, 340), x = c.getContext("2d"), dk = i < 2;
    x.strokeStyle = "#ffffff55"; x.lineWidth = 3; rr(x, 14, 14, 492, 312, 30); x.stroke();
    T(x, "0" + (i + 1), 40, 40, 90, { f: MONO, w: 500, c: dk ? "#2a2f55" : "#d5d9ff" });
    x.font = `800 50px "Manrope Variable", Manrope, sans-serif`;
    const words = l.split(" "), L = []; let s = "";
    for (const w of words) { const tt = s ? s + " " + w : w; if (x.measureText(tt).width > 440 && s) { L.push(s); s = w; } else s = tt; }
    L.push(s);
    L.slice(0, 3).forEach((ln, j) => T(x, ln, 50, 40, 170 + j * 60, { w: 800, c: dk ? "#0d0e1a" : "#fff" }));
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.57), new THREE.MeshBasicMaterial({ map: tex(c), transparent: true }));
    lab.rotation.x = -Math.PI / 2; lab.position.y = 0.175; g.add(lab);
    g.userData.m = m; grp.add(g); return g;
  });
  const dots = new THREE.Points(
    new THREE.BufferGeometry().setFromPoints([...Array(220)].map(() => new THREE.Vector3((Math.random() - 0.5) * 5, Math.random() * 3.4 - 0.3, (Math.random() - 0.5) * 4))),
    new THREE.PointsMaterial({ size: 0.04, map: dotT(), color: 0x8ea2ff, transparent: true, depthWrite: false, opacity: 0.7 })
  );
  v.s.add(dots);
  let act = 0, touched = 0, autoT = 0;
  const set = (i, user) => { act = i; if (user) touched = performance.now(); onStep && onStep(i); };
  v.click = () => {
    const h = pick(v, slabs); if (!h) return;
    let o = h.object; while (o && !slabs.includes(o)) o = o.parent;
    const i = slabs.indexOf(o); if (i >= 0) set(i, true);
  };
  v.upd = (t, dt) => {
    inertia(v, dt);
    if (!reduce() && performance.now() - touched > 7000 && performance.now() - v.touched > 7000) {
      autoT += dt; if (autoT > 2.8) { autoT = 0; set((act + 1) % slabs.length); }
    }
    slabs.forEach((g, i) => {
      const on = i === act, y = i * 0.62 + (i > act ? 0.45 : 0) + (on ? 0.3 : 0), k = Math.min(1, dt * 5);
      g.position.y = ease(g.position.y, y, k); g.position.x = ease(g.position.x, on ? 0.35 : 0, k);
      g.userData.m.emissiveIntensity = ease(g.userData.m.emissiveIntensity, on ? 0.45 : 0, k);
    });
    grp.rotation.y = v.ry + (reduce() ? 0 : Math.sin(t * 0.35) * 0.18); grp.rotation.x = v.rx * 0.4; dots.rotation.y = t * 0.05;
    el.style.cursor = pick(v, slabs) ? "pointer" : "";
  };
  return { dispose: () => removeView(v), set: (i) => set(i, true) };
}

/* ---------- footer: particle wave that ripples under the pointer ---------- */
export function wave(el) {
  const v = addView(el, { cam: [0, 2.4, 6.2], look: [0, -0.2, 0] });
  const GX = 160, GZ = 36, N = GX * GZ, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
  for (let i = 0; i < GX; i++) for (let j = 0; j < GZ; j++) { const o = (i * GZ + j) * 3; pos[o] = (i / (GX - 1) - 0.5) * 20; pos[o + 2] = (j / (GZ - 1) - 0.5) * 4.6; }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  v.s.add(new THREE.Points(g, new THREE.PointsMaterial({ size: 0.07, map: dotT(), vertexColors: true, transparent: true, depthWrite: false })));
  const gp = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), gpt = new THREE.Vector3(), rp = new THREE.Vector3(0, 0, 99);
  let rip = 0;
  v.upd = (t, dt) => {
    if (v.inn && pickPlane(v, gp, gpt)) { rp.lerp(gpt, Math.min(1, dt * 6)); rip = ease(rip, 1, dt * 3); } else rip = ease(rip, 0, dt * 2);
    const tt = reduce() ? 0 : t, light = isLight();
    for (let o = 0; o < N * 3; o += 3) {
      const x = pos[o], z = pos[o + 2];
      let y = Math.sin(x * 0.55 + tt * 1.1) * 0.22 + Math.sin(z * 1.4 + x * 0.2 + tt * 1.5) * 0.14;
      if (rip > 0.01) { const d = Math.hypot(x - rp.x, z - rp.z); y += rip * Math.exp(-(d ** 2) * 0.35) * (0.7 + 0.3 * Math.sin(d * 4 - tt * 7)); }
      pos[o + 1] = y;
      const l = Math.min(1, Math.max(0, (y + 0.25) / 0.9));
      if (light) { col[o] = 0.62 - 0.3 * l; col[o + 1] = 0.64 - 0.26 * l; col[o + 2] = 0.72 + 0.2 * l; }
      else { col[o] = 0.28 + 0.28 * l; col[o + 1] = 0.28 + 0.36 * l; col[o + 2] = 0.34 + 0.66 * l; }
    }
    g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true;
  };
  return { dispose: () => removeView(v) };
}

export const SCENES = { hero, stat, stack, wave };
export function mount(name, el, opts) {
  return SCENES[name](el, opts || {});
}
