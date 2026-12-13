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

function Viewer({ review, index, onClose, onChange }) {
  const photos = review.photos.map(toPhoto);
  const [zoom, setZoom] = useState(false);
  const trackRef = useRef(null);
  const photo = photos[index];

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  // Start on the photo that was tapped
  useEffect(() => {
    const el = trackRef.current;
    if (el) el.scrollLeft = index * el.clientWidth;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col" role="dialog" aria-modal="true">
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-black">
        <div className="text-xs sm:text-sm text-white/80">
          {zoom ? "Scroll down to read ↓" : "Full screenshot"}
          {photos.length > 1 && <span className="ml-2 text-mi-gray">({index + 1} of {photos.length})</span>}
        </div>
        <div className="flex gap-2 shrink-0">
          <button onClick={() => setZoom(!zoom)} className="px-3 py-1.5 rounded-md bg-white/10 text-white text-sm font-semibold">
            {zoom ? "Fit screen" : "Zoom in"}
          </button>
          <button onClick={onClose} className="px-3 py-1.5 rounded-md bg-white/10 text-white text-sm font-semibold">
            Close ✕
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          const i = Math.round(el.scrollLeft / el.clientWidth);
          if (i !== index && i >= 0 && i < photos.length) onChange(i);
        }}
        className="flex-1 min-h-0 flex overflow-x-auto snap-x snap-mandatory overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {photos.map((p) => (
          <div key={p.src} className="w-full h-full shrink-0 snap-center snap-always overflow-y-auto">
            {zoom ? (
              <div className="max-w-md mx-auto px-3 py-4">
                {p.label && <p className="mb-2 text-center text-sm text-mi-gray">{p.label}</p>}
                <img src={p.src} alt={review.title} draggable="false" className="w-full h-auto rounded-md" />
                <p className="mt-3 text-center text-xs text-mi-gray">End of screenshot</p>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-3" onClick={() => setZoom(true)}>
                {p.label && <p className="mb-2 text-center text-sm text-mi-gray">{p.label}</p>}
                <img src={p.src} alt={review.title} draggable="false" className="max-w-full min-h-0 flex-1 object-contain rounded-md" />
              </div>
            )}
          </div>
        ))}
      </div>

      {photos.length > 1 && (
        <div className="flex items-center justify-center gap-2 py-3 bg-black">
          {photos.map((p, i) => (
            <span key={p.src} className={`h-2 w-2 rounded-full transition-colors ${i === index ? "bg-mi-orange" : "bg-white/35"}`} />
          ))}
        </div>
      )}
    </div>
  );
}

function Slider({ review, onOpen }) {
  const photos = review.photos.map(toPhoto);
  const [active, setActive] = useState(0);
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
          setActive(Math.round(el.scrollLeft / el.clientWidth));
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
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Photo ${i + 1}`}
              className={`h-2.5 w-2.5 rounded-full ${i === active ? "bg-mi-orange" : "bg-white/35"}`}
            />
          ))}
          <button type="button" onClick={() => goTo(Math.min(photos.length - 1, active + 1))} disabled={active === photos.length - 1} aria-label="Next photo" className="px-2 text-white text-lg disabled:opacity-25">›</button>
        </div>
      )}
      {photos.length > 1 && (
        <span className="block mt-1 text-center text-xs text-mi-gray">Swipe to see more · {active + 1} of {photos.length}</span>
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
