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

import { useEffect, useState } from "react";

const toPhoto = (p) => (typeof p === "string" ? { src: p, label: null } : p);

function Viewer({ review, index, onClose, onChange }) {
  const photos = review.photos.map(toPhoto);
  const photo = photos[index];
  const [zoom, setZoom] = useState(false);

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
        <button onClick={onClose} className="shrink-0 px-3 py-1.5 rounded-md bg-white/10 text-white text-sm font-semibold">
          Close ✕
        </button>
        </div>
      </div>

      {zoom ? (
        <div key={photo.src + "z"} className="flex-1 overflow-y-auto">
          <div className="max-w-md mx-auto px-3 py-4">
            <img src={photo.src} alt={review.title} className="w-full h-auto rounded-md" />
            <p className="mt-3 text-center text-xs text-mi-gray">End of screenshot</p>
          </div>
        </div>
      ) : (
        <div key={photo.src} className="flex-1 min-h-0 flex flex-col items-center justify-center p-3" onClick={() => setZoom(true)}>
          {photo.label && <p className="mb-2 text-center text-sm text-mi-gray">{photo.label}</p>}
          <img src={photo.src} alt={review.title} className="max-w-full min-h-0 flex-1 object-contain rounded-md" />
        </div>
      )}

      {photos.length > 1 && (
        <div className="flex gap-3 px-4 py-3 border-t border-white/10 bg-black">
          <button
            onClick={() => { setZoom(false); onChange(index - 1); }}
            disabled={index === 0}
            className="flex-1 py-2 rounded-md bg-white/10 text-white text-sm font-semibold disabled:opacity-30"
          >
            ← Previous
          </button>
          <button
            onClick={() => { setZoom(false); onChange(index + 1); }}
            disabled={index === photos.length - 1}
            className="flex-1 py-2 rounded-md bg-mi-orange text-white text-sm font-semibold disabled:opacity-30"
          >
            Next photo →
          </button>
        </div>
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
              <div className={`grid gap-3 ${r.photos.length > 1 ? "grid-cols-2" : "grid-cols-1 w-1/2 mx-auto"}`}>
                {r.photos.map(toPhoto).map((p, i) => (
                  <div key={p.src}>
                    <button
                      type="button"
                      onClick={() => setOpen({ r: ri, i })}
                      className="relative block w-full text-left"
                      aria-label={`Open full screenshot: ${r.title}`}
                    >
                      <img
                        src={p.src}
                        alt={r.title}
                        loading="lazy"
                        onLoad={(e) => {
                          const im = e.currentTarget;
                          if (im.naturalHeight / im.naturalWidth > 2.6) im.dataset.long = "1";
                        }}
                        className="peer w-full aspect-[9/16] object-contain bg-black/40 rounded-lg border border-white/10 data-[long]:object-cover data-[long]:object-top"
                      />
                      <span className="absolute inset-x-0 bottom-0 rounded-b-lg bg-black/80 py-1.5 text-center text-[11px] font-semibold text-white">
                        <span className="hidden peer-data-[long]:inline">Long chat · </span>Tap to view all
                      </span>
                    </button>
                    {p.label && <span className="block mt-1.5 text-[11px] leading-tight text-mi-gray text-center">{p.label}</span>}
                  </div>
                ))}
              </div>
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
