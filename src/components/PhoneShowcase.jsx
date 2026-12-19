import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";

/*
  Phone showcase for real screenshots.

  How the change between screens works:
  1. Every screenshot is turned into a 40 x 89 grid of dots (brighter detail = bigger dot).
  2. On a change the old screenshot fades away and leaves its dots on screen.
  3. Each dot flies on a slight curve to its place in the next screenshot's dot
     picture, top rows first, so the new picture forms from top to bottom.
  4. The real new screenshot then "develops" over the dots from top to bottom.
  On first view the dots gather out of a loose cloud into the first screenshot.
  The phone rises in when the section comes into view, tilts toward the mouse,
  and a glass glare slides across the screen. Tap or swipe to change.
*/

const COLS = 40, ROWS = 89;
const AUTO_MS = 4800;
const reduceMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeInOut = (a) => (a < 0.5 ? 4 * a * a * a : 1 - (2 - 2 * a) ** 3 / 2);

// Screenshot -> list of [x, y, size] in 0..1 screen space
function toDots(img, rows = ROWS, fit = "cover") {
  const W = COLS * 4, H = rows * 4;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true });
  g.imageSmoothingQuality = "high";
  // same placement as the <img>: object-fit cover (top aligned) or contain (centred)
  const s = (fit === "cover" ? Math.max : Math.min)(W / img.naturalWidth, H / img.naturalHeight);
  const top = fit === "cover" ? 0 : (H - img.naturalHeight * s) / 2;
  g.drawImage(img, (W - img.naturalWidth * s) / 2, top, img.naturalWidth * s, img.naturalHeight * s);
  const px = g.getImageData(0, 0, W, H).data;
  const ROWS = rows;
  const lum = new Float32Array(COLS * ROWS);
  let mean = 0;
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    let sum = 0;
    for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) {
      const o = ((y * 4 + j) * W + x * 4 + i) * 4;
      sum += 0.2126 * px[o] + 0.7152 * px[o + 1] + 0.0722 * px[o + 2];
    }
    lum[y * COLS + x] = sum / 4080;
    mean += sum / 4080;
  }
  mean /= lum.length;
  const light = mean > 0.5; // light screenshots: draw the dark details instead
  const out = [];
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
    const L = light ? 1 - lum[y * COLS + x] : lum[y * COLS + x];
    const v = Math.min(1, Math.max(0, (L - 0.13) / 0.72));
    if (v > 0.05) out.push([(x + 0.5) / COLS, (y + 0.5) / ROWS, Math.sqrt(v)]);
  }
  return out;
}

// Rolling letters: each changed letter rolls out while the new one rolls in.
function rollTo(el, text, dir, instant) {
  const EASE = "cubic-bezier(.2,.8,.2,1)";
  const cells = [...el.children].filter((c) => !c.dataset.gone);
  const chars = [...text];
  const jobs = [];
  for (let i = 0, k = 0; i < Math.max(cells.length, chars.length); i++) {
    const cell = cells[i], ch = chars[i];
    if (!cell || cell.dataset.ch !== ch) jobs.push({ cell, ch, delay: k++ * 14 });
  }
  if (!jobs.length) return;
  if (!instant) for (const j of jobs) j.w0 = j.cell ? j.cell.getBoundingClientRect().width : 0;
  for (const j of jobs) {
    let cell = j.cell;
    if (!cell) { cell = j.cell = document.createElement("span"); el.appendChild(cell); }
    cell.className = j.ch === " " ? "roll-ch sp" : "roll-ch"; // spaces stay normal so lines wrap between words
    const old = cell.querySelector(".roll-g:not(.old)");
    if (old) {
      old.classList.add("old");
      if (instant) old.remove();
      else old.animate(
        [{ transform: "none", filter: "blur(0)", opacity: 1 }, { transform: `translateY(${-dir * 0.8}em)`, filter: "blur(3px)", opacity: 0 }],
        { duration: 320, easing: EASE, delay: j.delay, fill: "forwards" },
      ).onfinish = () => old.remove();
    }
    if (j.ch === undefined) {
      cell.dataset.gone = "1";
      if (instant) cell.remove();
      else cell.animate([{ width: `${j.w0}px` }, { width: "0px" }], { duration: 440, easing: EASE, delay: j.delay, fill: "both" }).onfinish = () => cell.remove();
      continue;
    }
    const g = j.g = document.createElement("span");
    g.className = "roll-g";
    g.textContent = j.ch;
    cell.appendChild(g);
    cell.dataset.ch = j.ch;
  }
  if (instant) return;
  for (const j of jobs) if (j.g) j.w1 = j.g.getBoundingClientRect().width;
  for (const j of jobs) {
    if (!j.g) continue;
    j.g.animate(
      [{ transform: `translateY(${dir * 0.8}em)`, filter: "blur(3px)", opacity: 0 }, { transform: "none", filter: "blur(0)", opacity: 1 }],
      { duration: 440, easing: EASE, delay: j.delay, fill: "backwards" },
    );
    if (Math.abs(j.w1 - j.w0) > 0.25) j.cell.animate([{ width: `${j.w0}px` }, { width: `${j.w1}px` }], { duration: 440, easing: EASE, delay: j.delay, fill: "backwards" });
  }
}

export function RollText({ text, dir = 1, className = "" }) {
  const el = useRef(null);
  const first = useRef(true);
  const plain = useRef(null); // plain text shown until the rolling letters take over
  useEffect(() => {
    rollTo(el.current, text, dir, first.current || reduceMotion());
    first.current = false;
    if (plain.current) plain.current.hidden = true;
  }, [text, dir]);
  return (
    <span className={`roll ${className}`}>
      <span className="sr-only">{text}</span>
      <span ref={plain} aria-hidden="true">{text}</span>
      <span ref={el} className="roll-line" aria-hidden="true" />
    </span>
  );
}

const PhoneShowcase = forwardRef(function PhoneShowcase(
  { shots, index = 0, onChange, onTap, label, variant = "phone", autoMs = AUTO_MS, firstDelay = 0 },
  ref,
) {
  const card = variant === "card";
  const stageRef = useRef(null), phoneRef = useRef(null), screenRef = useRef(null), canvasRef = useRef(null);
  const imgRefs = useRef([]);
  const api = useRef(null);

  useEffect(() => {
    const stage = stageRef.current, phone = phoneRef.current, screen = screenRef.current, cv = canvasRef.current;
    const imgs = imgRefs.current.slice(0, shots.length);
    const ctx = cv.getContext("2d");
    const RM = reduceMotion();
    const n = shots.length;
    let cur = -1, autoplay = !RM, visible = false, ready = false, introDone = false;
    let pics = [], cloud = null, N = 0, X, Y, S, FX, FY, FS, RND, SW, target = null, t0 = 0, running = false;
    let devTimer = 0, autoTimer = 0, cssW = 0, alive = true;
    const dotColor = () => (document.documentElement.classList.contains("light") ? "#4f63d9" : "#f3f3f6");

    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cssW = screen.clientWidth;
      cv.width = Math.round(cssW * dpr);
      cv.height = Math.round(screen.clientHeight * dpr);
    };
    const draw = () => {
      const w = cv.width, h = cv.height, r = (w / COLS) * 0.46;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = dotColor();
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const rad = S[i] * r;
        if (rad < 0.4) continue;
        const x = X[i] * w, y = Y[i] * h;
        ctx.moveTo(x + rad, y);
        ctx.arc(x, y, rad, 0, 6.2832);
      }
      ctx.fill();
    };
    const frame = (now) => {
      if (!alive) return;
      const t = (now - t0) / 1000;
      const [tx, ty, ts] = target;
      for (let i = 0; i < N; i++) {
        let a = (t - ty[i] * 0.45 - RND[i] * 0.22) / 0.75; // top rows move first
        a = a < 0 ? 0 : a > 1 ? 1 : a;
        const o = easeInOut(a);
        const dx = tx[i] - FX[i], dy = ty[i] - FY[i];
        const curve = Math.sin(Math.PI * o) * SW[i];
        X[i] = FX[i] + dx * o - dy * curve * 0.4;
        Y[i] = FY[i] + dy * o + dx * curve * 0.9;
        S[i] = (FS[i] + (ts[i] - FS[i]) * o) * (1 - 0.4 * Math.sin(Math.PI * o));
      }
      draw();
      if (t < 1.45) requestAnimationFrame(frame);
      else running = false;
    };
    const morph = (to, delayMs, devMs, pic = pics[to]) => {
      FX.set(X); FY.set(Y); FS.set(S);
      target = pic;
      t0 = performance.now() + delayMs;
      clearTimeout(devTimer);
      if (devMs >= 0) devTimer = setTimeout(() => {
        const im = imgs[to];
        im.classList.remove("dev", "out");
        void im.offsetWidth; // restart the develop animation
        im.classList.add("on", "dev");
      }, devMs);
      if (!running) { running = true; requestAnimationFrame(frame); }
    };
    const snap = (to) => {
      const [tx, ty, ts] = pics[to];
      X.set(tx); Y.set(ty); S.set(ts);
      draw();
    };

    const schedule = (ms = autoMs) => {
      clearTimeout(autoTimer);
      if (autoplay) autoTimer = setTimeout(tick, ms);
    };
    function tick() {
      if (!autoplay) return;
      if (!(introDone && visible && !document.hidden)) { schedule(700); return; }
      if (n > 1) show((cur + 1) % n, 1, false);
      else replay();
    }

    const show = (to, dir, byUser) => {
      if (byUser) schedule(); // keep changing by itself; wait a full turn after a tap
      if (to === cur) return;
      const first = cur < 0;
      cur = to;
      onChange?.(to, dir);
      imgs.forEach((im, i) => {
        if (i === to) return;
        if (!first && im.classList.contains("on")) im.classList.add("out");
        im.classList.remove("on", "dev");
      });
      if (first && !RM) return; // the intro reveals the first screen
      if (RM || !ready || !introDone) {
        clearTimeout(devTimer);
        imgs[to].classList.remove("dev", "out");
        imgs[to].classList.add("on");
        if (ready) snap(to);
      } else {
        morph(to, 300, 1100);
        schedule();
      }
    };

    // one screenshot only: it breaks into a cloud of dots and forms again
    let replayTimer = 0;
    const replay = () => {
      const im = imgs[cur];
      im.classList.remove("on", "dev");
      im.classList.add("out");
      morph(cur, 0, -1, cloud);
      clearTimeout(replayTimer);
      replayTimer = setTimeout(() => morph(cur, 0, 1000), 900);
      schedule();
    };

    const intro = () => {
      if (introDone || !ready || !visible) return;
      introDone = true;
      for (let i = 0; i < N; i++) { X[i] = 0.5 + (RND[i] - 0.5) * 1.1; Y[i] = 0.5 + (SW[i] / 1.4) * 0.55; S[i] = 0; }
      morph(cur, 0, 950);
      schedule(autoMs + firstDelay);
    };

    const prepare = async () => {
      try {
        await Promise.all(imgs.map((im) => { im.loading = "eager"; return im.decode(); }));
        const rows = Math.max(10, Math.round((COLS * screen.clientHeight) / Math.max(1, screen.clientWidth)));
        const lists = [];
        for (const im of imgs) {
          // in cards, very tall screenshots fill the frame from the top; others show whole
          const fit = !card || im.naturalHeight / im.naturalWidth > 2.2 ? "cover" : "contain";
          im.dataset.fit = fit;
          lists.push(toDots(im, rows, fit));
          await new Promise((r) => setTimeout(r));
        }
        if (!alive) return;
        N = Math.max(...lists.map((l) => l.length));
        // give every screenshot the same number of dots so each dot has a partner
        pics = lists.map((l) => {
          const len = l.length, x = new Float32Array(N), y = new Float32Array(N), s = new Float32Array(N);
          for (let i = 0, prev = -1; i < N; i++) {
            const k = Math.floor((i * len) / N), d = l[k];
            x[i] = d[0]; y[i] = d[1]; s[i] = k === prev ? 0 : d[2]; prev = k;
          }
          return [x, y, s];
        });
        [X, Y, S, FX, FY, FS, RND, SW] = Array.from({ length: 8 }, () => new Float32Array(N));
        let seed = 11;
        const rand = () => (seed = (seed * 16807) % 0x7fffffff) / 0x7fffffff;
        for (let i = 0; i < N; i++) { RND[i] = rand(); SW[i] = (rand() - 0.5) * 1.4; }
        cloud = [new Float32Array(N), new Float32Array(N), new Float32Array(N)];
        for (let i = 0; i < N; i++) {
          const a = rand() * 6.2832, d = 0.15 + rand() * 0.4;
          cloud[0][i] = 0.5 + Math.cos(a) * d; cloud[1][i] = 0.5 + Math.sin(a) * d * 0.8; cloud[2][i] = pics[0][2][i] ? 0.55 : 0;
        }
        size();
        ready = true;
        if (RM) { introDone = true; snap(cur); imgs[cur].classList.add("on"); } else intro();
      } catch {
        introDone = true;
        imgs[cur].classList.add("on");
      }
    };

    // mouse tilt + glare (eased, settles back when the mouse leaves)
    let mx = 0, my = 0, ex = 0, ey = 0, tilting = false;
    const tiltFrame = () => {
      ex += (mx - ex) * 0.1; ey += (my - ey) * 0.1;
      phone.style.setProperty("--rx", `${(-ey * 5).toFixed(2)}deg`);
      phone.style.setProperty("--ry", `${(ex * 8).toFixed(2)}deg`);
      phone.style.setProperty("--gx", `${(ex * -6).toFixed(2)}%`);
      phone.style.setProperty("--gy", `${(ey * -4).toFixed(2)}%`);
      if (Math.abs(mx - ex) + Math.abs(my - ey) > 0.002) requestAnimationFrame(tiltFrame);
      else tilting = false;
    };
    const startTilt = () => { if (!tilting && !RM) { tilting = true; requestAnimationFrame(tiltFrame); } };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = stage.getBoundingClientRect();
      mx = ((e.clientX - r.left) / r.width) * 2 - 1;
      my = ((e.clientY - r.top) / r.height) * 2 - 1;
      startTilt();
    };
    const onLeave = () => { mx = my = 0; startTilt(); };

    // tap = next, swipe = previous / next
    let downX = null;
    const onDown = (e) => { downX = e.clientX; };
    const onCancel = () => { downX = null; };
    const onUp = (e) => {
      if (downX === null) return;
      const dx = e.clientX - downX;
      downX = null;
      if (Math.abs(dx) > 36) show((cur + (dx < 0 ? 1 : -1) + n) % n, dx < 0 ? 1 : -1, true);
      else if (Math.abs(dx) < 10) {
        if (onTap) onTap(cur);
        else show((cur + 1) % n, 1, true);
      }
    };
    const onKey = (e) => {
      if (onTap && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); onTap(cur); return; }
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      show((cur + d + n) % n, d, true);
    };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);
    stage.addEventListener("pointerdown", onDown);
    stage.addEventListener("pointercancel", onCancel);
    stage.addEventListener("pointerup", onUp);
    stage.addEventListener("keydown", onKey);

    show(index, 1, false);

    // load the dot pictures shortly before the phone is reached
    const near = new IntersectionObserver((es, o) => {
      if (es[0].isIntersecting) { o.disconnect(); prepare(); }
    }, { rootMargin: "400px 0px" });
    near.observe(phone);
    // rise in and start once at least 35% is visible
    const seen = new IntersectionObserver((es) => {
      visible = es[0].intersectionRatio >= 0.35;
      if (visible) stage.classList.add("in");
      intro();
    }, { threshold: [0, 0.35] });
    seen.observe(stage);

    let rt = 0;
    const onResize = () => {
      clearTimeout(rt);
      rt = setTimeout(() => { if (ready && screen.clientWidth !== cssW) { size(); draw(); } }, 160);
    };
    window.addEventListener("resize", onResize);

    api.current = {
      go: (d) => show((cur + d + n) % n, d, true),
      to: (i) => show(i, i > cur ? 1 : -1, true),
    };

    return () => {
      alive = false;
      clearTimeout(devTimer); clearTimeout(autoTimer); clearTimeout(rt); clearTimeout(replayTimer);
      near.disconnect(); seen.disconnect();
      window.removeEventListener("resize", onResize);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointercancel", onCancel);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("keydown", onKey);
    };
    // set up once; screenshots don't change while the page is open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useImperativeHandle(ref, () => ({ go: (d) => api.current?.go(d), to: (i) => api.current?.to(i) }), []);

  return (
    <div ref={stageRef} className={card ? "shw-stage shw-card" : "shw-stage"} tabIndex={0} role={onTap ? "button" : "img"} aria-label={label}>
      <div ref={phoneRef} className="shw-phone">
        {!card && <i className="shw-key shw-power" aria-hidden="true" />}
        {!card && <i className="shw-key shw-vol" aria-hidden="true" />}
        <div ref={screenRef} className="shw-screen">
          <canvas ref={canvasRef} aria-hidden="true" />
          <span className="shw-glare" aria-hidden="true" />
          {shots.map((src, i) => (
            <img
              key={src}
              ref={(el) => { imgRefs.current[i] = el; }}
              src={src}
              alt=""
              width="900"
              height="2000"
              draggable="false"
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      </div>
    </div>
  );
});

export default PhoneShowcase;
