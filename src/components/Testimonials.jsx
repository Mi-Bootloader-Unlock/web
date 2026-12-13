// Real customer proof. To add more: put photos in public/reviews/ and add an entry below.
const reviews = [
  {
    title: "Poco F6 (peridot) — Instant Unlock Done",
    photos: ["/reviews/f6-chat.jpg", "/reviews/f6-phone.jpg"],
  },
  {
    title: "Poco X7 Pro — Unlocked in 3 days using the official Xiaomi 3-day method",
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
    title: "Redmi 10C — Unlocked in 3 days using the official Xiaomi 3-day method",
    photos: [
      "/reviews/redmi10c-1.jpg",
      "/reviews/redmi10c-2.jpg",
      { src: "/reviews/redmi10c-quickassist-1.jpg", label: "Windows Quick Assist connection (part 1)" },
      { src: "/reviews/redmi10c-quickassist-2.jpg", label: "Windows Quick Assist connection (part 2)" },
      "/reviews/redmi10c-3.jpg",
    ],
  },
  {
    title: "Poco M8 5G — Unlocked in 3 days using the official Xiaomi method",
    photos: ["/reviews/m8-chat.jpg"],
  },
];

import { useEffect, useRef, useState } from "react";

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
          backgroundColor: `rgb(${mix(110, 255)}, ${mix(110, 105)}, ${mix(118, 0)})`,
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
  closeRef.current = onClose;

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

function Slider({ review, onOpen }) {
  const photos = review.photos.map(toPhoto);
  const [pos, setPos] = useState(0);
  const active = Math.round(pos);
  const trackRef = useRef(null);

  const goTo = (i) => {
    const el = trackRef.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div>
      <div
        ref={trackRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          setPos(el.scrollLeft / el.clientWidth);
        }}
        className="flex overflow-x-auto snap-x snap-mandatory rounded-lg [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p, i) => (
          <div key={p.src} className="w-full shrink-0 snap-center">
            <button
              type="button"
              onClick={() => onOpen(i)}
              className="relative block w-full"
              aria-label={`Open full screenshot ${i + 1}: ${review.title}`}
            >
              <img
                src={p.src}
                alt={review.title}
                loading="lazy"
                draggable="false"
                onLoad={(e) => {
                  const im = e.currentTarget;
                  if (im.naturalHeight / im.naturalWidth > 2.2) im.dataset.long = "1";
                }}
                className="w-full aspect-[4/5] object-contain bg-black/40 rounded-lg border border-white/10 data-[long]:object-cover data-[long]:object-top"
              />
              <span className="absolute inset-x-0 bottom-0 rounded-b-lg bg-black/80 py-1.5 text-center text-xs font-semibold text-white">
                Tap to view full screenshot
              </span>
            </button>
            {p.label && <span className="block mt-1.5 text-xs text-mi-gray text-center">{p.label}</span>}
          </div>
        ))}
      </div>

      {photos.length > 1 && (
        <div className="mt-3 flex items-center justify-center gap-3">
          <button type="button" onClick={() => goTo(Math.max(0, active - 1))} disabled={active === 0} aria-label="Previous photo" className="px-2 text-white text-lg disabled:opacity-25">‹</button>
          <Dots count={photos.length} pos={pos} onDot={goTo} />
          <button type="button" onClick={() => goTo(Math.min(photos.length - 1, active + 1))} disabled={active === photos.length - 1} aria-label="Next photo" className="px-2 text-white text-lg disabled:opacity-25">›</button>
        </div>
      )}
      {photos.length > 1 && (
        <span className="block mt-1 text-center text-xs text-mi-gray">{active + 1} of {photos.length}</span>
      )}
    </div>
  );
}

export default function Testimonials() {
  const [open, setOpen] = useState(null); // { r: reviewIndex, i: photoIndex }

  return (
    <section id="reviews" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full bg-mi-orange/10 text-mi-orange text-xs font-semibold tracking-wider uppercase">
            Customer Proof
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Real unlocks, real customers
          </h2>
          <p className="mt-4 text-mi-gray text-base sm:text-lg">
            Screenshots from completed orders.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((r, ri) => (
            <figure key={r.title} className="glass rounded-2xl p-4 !border-2 !border-white/50">
              <Slider review={r} onOpen={(i) => setOpen({ r: ri, i })} />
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
