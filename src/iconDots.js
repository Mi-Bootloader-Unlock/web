/*
  Automatic dot effect for the small icons on the page (check marks, Telegram,
  Instagram, arrows, FAQ plus signs, play button, menu icons...).

  Every moment or so one icon that is on screen:
  1. fades and leaves a copy of itself made of dots,
  2. the dots burst out on curved paths into a little cloud,
  3. fly back into the icon's shape, top rows first,
  4. and the real icon develops again from top to bottom.

  The dots are tiny round elements laid over the icon, so the page's own
  icons are never changed or moved. Nothing runs for visitors
  who ask their device for less motion.
*/

const MAX_GRID = 14;       // dots across a big icon (small icons get fewer, bigger dots)
const EVERY = 650;         // ms between starting effects
const MAX_AT_ONCE = 3;
const REST = 5000;         // ms before the same icon may play again

const shapes = new WeakMap(); // svg -> Promise<dots>
const lastRun = new WeakMap();

function pickIcons() {
  return [...document.querySelectorAll("header svg, main svg, footer svg")].filter((svg) => {
    if (svg.closest(".logo3d, .vw, .shw-stage, [aria-hidden='true'] canvas")) return false;
    const r = svg.getBoundingClientRect();
    if (r.width < 9 || r.width > 64 || r.height < 9 || r.height > 64) return false;
    if (r.bottom < 70 || r.top > innerHeight || r.right < 0 || r.left > innerWidth) return false; // on screen, below the header line
    const cs = getComputedStyle(svg);
    return cs.visibility !== "hidden" && cs.display !== "none" && Number(cs.opacity) > 0.3;
  });
}

// Draw the icon off-screen and read which grid cells are filled.
function shapeOf(svg) {
  if (shapes.has(svg)) return shapes.get(svg);
  const b0 = svg.getBoundingClientRect();
  const GRID = Math.round(Math.min(MAX_GRID, Math.max(6, Math.max(b0.width, b0.height) / 2.2)));
  const p = new Promise((resolve) => {
    const R = GRID * 4;
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    clone.setAttribute("width", R);
    clone.setAttribute("height", R);
    clone.style.color = "#000";
    if (!clone.getAttribute("viewBox")) {
      const b = svg.getBoundingClientRect();
      clone.setAttribute("viewBox", `0 0 ${b.width} ${b.height}`);
    }
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = c.height = R;
      const g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0, R, R);
      const d = g.getImageData(0, 0, R, R).data;
      const dots = [];
      for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) {
        let a = 0;
        for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) a += d[((y * 4 + j) * R + x * 4 + i) * 4 + 3];
        a /= 16 * 255;
        if (a > 0.12) {
          const ang = Math.random() * Math.PI * 2;
          dots.push({ x: (x + 0.5) / GRID, y: (y + 0.5) / GRID, s: Math.sqrt(a), ang, far: 0.5 + Math.random() * 0.9, sw: (Math.random() - 0.5) * 1.4, rnd: Math.random(), g: GRID });
        }
      }
      resolve(dots);
    };
    img.onerror = () => resolve([]);
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone));
  });
  shapes.set(svg, p);
  return p;
}

// Use the icon's own colour, unless it would vanish against the page
// (e.g. dark check marks drawn on a light-blue circle): then use the accent.
function dotColor(css) {
  const light = document.documentElement.classList.contains("light");
  const m = (css || "").match(/[\d.]+/g);
  if (!m) return light ? "#4f63d9" : "#8ea2ff";
  const L = (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
  if (light ? L > 0.75 : L < 0.3) return light ? "#4f63d9" : "#8ea2ff";
  return css;
}

export function startIconDots() {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  // Each effect is a small layer of round dots placed over its icon. The dots are
  // moved by the browser's own animation engine (no drawing canvas on the page).
  const live = new Set();
  let pausedUntil = 0;
  const EASE = "cubic-bezier(.65,0,.35,1)";
  const T = 1900; // ms

  // While the window is resized (or a phone is rotated) clear every effect
  const stopAll = () => {
    live.forEach((fx) => { fx.layer.remove(); fx.svg.getAnimations().forEach((an) => an.cancel()); });
    live.clear();
    pausedUntil = performance.now() + 1200;
  };
  addEventListener("resize", stopAll);

  const play = async (svg) => {
    lastRun.set(svg, performance.now() + 99999); // reserve while loading
    const dots = await shapeOf(svg);
    if (!dots.length || !svg.isConnected || performance.now() < pausedUntil) { lastRun.set(svg, performance.now()); return; }
    const color = dotColor(getComputedStyle(svg).color);
    lastRun.set(svg, performance.now());

    const r = svg.getBoundingClientRect();
    const size = Math.max(r.width, r.height, 1);
    const reach = Math.max(size, 22); // small icons still burst far enough to see
    const cell = size / dots[0].g;
    const layer = document.createElement("div");
    layer.setAttribute("aria-hidden", "true");
    // page coordinates, so the dots scroll together with the icon
    layer.style.cssText = `position:absolute;left:${r.left + scrollX}px;top:${r.top + scrollY}px;width:${r.width}px;height:${r.height}px;pointer-events:none;z-index:45;contain:layout style`;
    const fx = { svg, layer };
    live.add(fx);

    for (const d of dots) {
      const rad = Math.max(0.9, d.s * cell * 0.5);
      const hx = d.x * r.width - rad, hy = d.y * r.height - rad;
      const ox = Math.cos(d.ang) * d.far * reach, oy = Math.sin(d.ang) * d.far * reach;
      const cx = -Math.sin(d.ang) * d.sw * reach * 0.3, cy = Math.cos(d.ang) * d.sw * reach * 0.3; // curl
      const at = (x, y, sc = 1, op = 1) => ({ transform: `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${sc})`, opacity: op });
      const o1 = Math.max(0.09, (150 + d.rnd * 120) / T); // start bursting out (after fading in at 0.08)
      const o3 = o1 + 550 / T;                        // furthest out
      const o4 = Math.max(o3 + 0.01, (750 + d.y * 350 + d.rnd * 100) / T); // start coming back (top rows first)
      const o6 = Math.min(0.9, o4 + 550 / T);         // home again
      const dot = document.createElement("i");
      dot.style.cssText = `position:absolute;left:0;top:0;width:${(rad * 2).toFixed(1)}px;height:${(rad * 2).toFixed(1)}px;border-radius:50%;background:${color};will-change:transform,opacity`;
      layer.appendChild(dot);
      dot.animate([
        { ...at(hx, hy, 0, 0), offset: 0 },
        { ...at(hx, hy), offset: 0.08 },
        { ...at(hx, hy), offset: o1, easing: EASE },
        { ...at(hx + ox * 0.5 + cx, hy + oy * 0.5 + cy, 0.85), offset: (o1 + o3) / 2, easing: EASE },
        { ...at(hx + ox, hy + oy, 0.75), offset: o3 },
        { ...at(hx + ox, hy + oy, 0.75), offset: o4, easing: EASE },
        { ...at(hx + ox * 0.5 + cx, hy + oy * 0.5 + cy, 0.85), offset: (o4 + o6) / 2, easing: EASE },
        { ...at(hx, hy), offset: o6 },
        { ...at(hx, hy, 1, 0), offset: 1 },
      ], { duration: T, fill: "both" });
    }
    document.body.appendChild(layer);

    // the real icon fades away, then develops again from top to bottom
    svg.animate(
      [
        { opacity: 1, clipPath: "inset(0 0 0 0)", offset: 0 },
        { opacity: 0, clipPath: "inset(0 0 0 0)", offset: 0.1 },
        { opacity: 0, clipPath: "inset(0 0 100% 0)", offset: 0.74 },
        { opacity: 1, clipPath: "inset(0 0 100% 0)", offset: 0.76 },
        { opacity: 1, clipPath: "inset(0 0 0 0)", offset: 0.94 },
      ],
      { duration: T, easing: "linear" },
    );
    setTimeout(() => { layer.remove(); live.delete(fx); }, T + 50);
  };

  const tick = () => {
    if (document.hidden || live.size >= MAX_AT_ONCE || performance.now() < pausedUntil) return;
    const now = performance.now();
    const ready = pickIcons().filter((s) => now - (lastRun.get(s) ?? -1e9) > REST);
    if (ready.length) play(ready[Math.floor(Math.random() * ready.length)]);
  };
  const timer = setInterval(tick, EVERY);

  return () => {
    clearInterval(timer);
    stopAll();
    removeEventListener("resize", stopAll);
  };
}
