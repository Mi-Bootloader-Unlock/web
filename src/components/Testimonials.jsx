// Real customer proof. To add more: put photos in public/reviews/ and add an entry below.
const reviews = [
  {
    title: "Poco F6 (peridot) — Instant Unlock Done",
    photos: ["/reviews/poco-f6-1.jpg", "/reviews/poco-f6-2.jpg"],
  },
  {
    title: "Poco X7 Pro — Unlocked in 3 days using the official Xiaomi 3-day method",
    photos: ["/reviews/poco-x7-pro-1.jpg"],
  },
  {
    title: "Poco F5 (marble) — Instant Unlock Done in 5 minutes",
    photos: ["/reviews/poco-f5-2.jpg", "/reviews/poco-f5-1.jpg"],
  },
  {
    title: "Poco M8 5G — Unlocked in 3 days using the official Xiaomi method",
    photos: ["/reviews/poco-m8-1.jpg"],
  },
];

export default function Testimonials() {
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
            Screenshots from completed orders. Customer details are blurred for privacy.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <figure key={r.title} className="glass rounded-2xl p-4">
              <div className={`grid gap-3 ${r.photos.length > 1 ? "grid-cols-2" : "grid-cols-1 w-1/2 mx-auto"}`}>
                {r.photos.map((src) => (
                  <a key={src} href={src} target="_blank" rel="noopener noreferrer">
                    <img
                      src={src}
                      alt={r.title}
                      loading="lazy"
                      className="w-full aspect-[9/16] object-contain bg-black/40 rounded-lg border border-white/10"
                    />
                  </a>
                ))}
              </div>
              <figcaption className="mt-4 text-sm sm:text-base font-semibold text-white">
                {r.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
