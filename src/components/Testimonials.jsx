// Real customer proof. To add more: put photos in public/reviews/ and add an entry below.
const reviews = [
  {
    title: "Poco F6 (peridot) — Instant Unlock Done",
    photos: ["/reviews/f6-chat.jpg", "/reviews/f6-phone.jpg"],
  },
  {
    title: "Poco X7 Pro — Unlock done",
    photos: ["/reviews/x7pro-chat.jpg"],
  },
  {
    title: "How Mi unlock works after payment (Poco F5 marble)",
    subtitle: "Instant Unlock Done in 5 minutes",
    photos: [
      "/reviews/f5-whatsapp.jpg",
      { src: "/reviews/f5-telegram-1.jpg", label: "Same person, now on Telegram" },
      { src: "/reviews/f5-telegram-2.jpg", label: "Same person, now on Telegram" },
      "/reviews/f5-pc.jpg",
    ],
  },
  {
    title: "Redmi 10C — Unlock done",
    photos: [
      "/reviews/redmi10c-1.jpg",
      "/reviews/redmi10c-2.jpg",
      { src: "/reviews/redmi10c-quickassist-1.jpg", label: "Windows Quick Assist connection (part 1)" },
      { src: "/reviews/redmi10c-quickassist-2.jpg", label: "Windows Quick Assist connection (part 2)" },
      "/reviews/redmi10c-3.jpg",
    ],
  },
  {
    title: "Poco M8 5G — Unlock done",
    photos: ["/reviews/m8-chat.jpg"],
  },
];

import { useEffect, useRef, useState } from "react";
import PhoneShowcase, { RollText } from "./PhoneShowcase";

const toPhoto = (p) => (typeof p === "string" ? { src: p, label: null } : p);

// Amazon-style dots: the current one grows, others shrink, smoothly while swiping
function Dots({ count, pos, onDot }) {
  return (
    <div className="flex items-center justify-center gap-2 h-4">
      {Array.from({ length: count }).map((_, i) => {
        const t = Math.max(0, 1 - Math.abs(i - pos)); // 1 = current, 0 = far
        const size = 6 + 5 * t;
        const mix = (a, b) => Math.round(a + (b - a) * t);
        const style = {
          width: size,
          height: size,
          backgroundColor: `rgb(${mix(110, 94)}, ${mix(110, 227)}, ${mix(118, 138)})`,
        };
        return onDot ? (
          <button key={i} type="button" onClick={() => onDot(i)} aria-label={`Photo ${i + 1}`} className="rounded-full p-0" style={style} />
        ) : (
          <span key={i} className="rounded-full" style={style} />
        );
      })}
    </div>
  );
}

function Viewer({ review, index, onClose, onChange }) {
  const photos = review.photos.map(toPhoto);
  const trackRef = useRef(null);
  const [pos, setPos] = useState(index);
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    // Phone back button closes the photo instead of leaving the page
    window.history.pushState({ reviewViewer: true }, "");
    const onBack = () => closeRef.current();
    window.addEventListener("popstate", onBack);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("popstate", onBack);
      if (window.history.state && window.history.state.reviewViewer) window.history.back();
    };
  }, []);

  // Start on the photo that was tapped
  useEffect(() => {
    const el = trackRef.current;
    if (el) el.scrollLeft = index * el.clientWidth;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col" role="dialog" aria-modal="true" aria-label={review.title}>
      <div
        ref={trackRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          const f = el.scrollLeft / el.clientWidth;
          setPos(f);
          const i = Math.round(f);
          if (i !== index && i >= 0 && i < photos.length) onChange(i);
        }}
        className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p) => (
          <div key={p.src} className="w-full h-full shrink-0 snap-center snap-always flex items-center justify-center p-2" onClick={onClose}>
            <img src={p.src} alt={review.title} draggable="false" className="max-w-full max-h-full object-contain" />
          </div>
        ))}
      </div>

      {photos.length > 1 && (
        <div className="py-3 bg-black">
          <Dots count={photos.length} pos={pos} />
        </div>
      )}
    </div>
  );
}

// One review card: its screenshots change with the same dot effect as the big phone.
// Tap the picture to open it full size; arrows, dots or a swipe change the photo.
function ReviewCard({ review, order, onOpen }) {
  const photos = review.photos.map(toPhoto);
  const [active, setActive] = useState(0);
  const fx = useRef(null);
  const n = photos.length;

  return (
    <div>
      <PhoneShowcase
        ref={fx}
        variant="card"
        shots={photos.map((p) => p.src)}
        onChange={(i) => setActive(i)}
        onTap={(i) => onOpen(i)}
        autoMs={6200}
        firstDelay={order * 900}
        label={`Open full screenshot: ${review.title}`}
      />
      {photos[active].label && <span className="block mt-2 text-xs text-mi-gray text-center">{photos[active].label}</span>}

      {n > 1 && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button type="button" onClick={() => fx.current?.go(-1)} aria-label="Previous photo" className="px-2 text-white text-lg">‹</button>
          <Dots count={n} pos={active} onDot={(i) => fx.current?.to(i)} />
          <button type="button" onClick={() => fx.current?.go(1)} aria-label="Next photo" className="px-2 text-white text-lg">›</button>
        </div>
      )}
      {n > 1 && (
        <span className="block mt-1 text-center text-xs text-mi-gray">{active + 1} of {n}</span>
      )}
    </div>
  );
}

const firstPhotos = reviews.map((r) => toPhoto(r.photos[0]).src);

export default function Testimonials() {
  const [open, setOpen] = useState(null); // { r: reviewIndex, i: photoIndex }
  const [front, setFront] = useState(0);
  const [dir, setDir] = useState(1);
  const car = useRef(null);

  return (
    <section id="reviews" className="relative band band-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="shw-grid">
          <div className="shw-head">
            <span className="eyebrow">Customer Proof</span>
            <h2 className="section-title mt-4">Real Customer Reviews</h2>
            <p className="mt-4 text-mi-gray">
              Screenshots from completed orders. You can verify any image with Google Image Search.
            </p>
          </div>

          <PhoneShowcase
            ref={car}
            shots={firstPhotos}
            index={0}
            onChange={(i, d) => { setFront(i); setDir(d); }}
            label="A phone that shows customer review screenshots one after another. Tap it for the next one."
          />

          <div className="shw-cap" aria-live="polite">
            <RollText text={reviews[front].title} dir={dir} className="shw-title" />
            <div className="shw-dots" role="group" aria-label="Reviews">
              {reviews.map((r, i) => (
                <button key={r.title} type="button" aria-label={r.title} aria-current={i === front} onClick={() => car.current?.to(i)} />
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button type="button" className="round-btn" aria-label="Previous review" onClick={() => car.current?.go(-1)}>
                <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="round-btn" aria-label="Next review" onClick={() => car.current?.go(1)}>
                <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" className="outline-btn" onClick={() => setOpen({ r: front, i: 0 })}>
                Open full screenshot
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, ri) => (
            <figure key={r.title} className="card-new p-4 sm:p-5">
              <ReviewCard review={r} order={ri} onOpen={(i) => setOpen({ r: ri, i })} />
              <figcaption className="mt-4 text-sm sm:text-base font-semibold text-white">
                {r.title}
                {r.subtitle && <span className="block mt-1 text-sm font-normal text-mi-gray">{r.subtitle}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {open && (
        <Viewer
          review={reviews[open.r]}
          index={open.i}
          onClose={() => setOpen(null)}
          onChange={(i) => setOpen({ r: open.r, i })}
        />
      )}
    </section>
  );
}
