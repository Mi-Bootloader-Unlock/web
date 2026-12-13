import { m } from "../lib/motion";

const points = [
  {
    title: "Wait only once",
    items: [
      "The first unlock needs a 3-day wait.",
      "After that you can relock and unlock again without waiting.",
    ],
  },
  {
    title: "Stability and safety",
    items: [
      "The official method goes through Xiaomi's own servers.",
      "The risk of bricking is very low.",
      "OTA updates keep working.",
    ],
    compare: true,
  },
  {
    title: "Privacy",
    items: [
      "With the official method you do the unlock yourself.",
      "Nobody needs remote access to your PC.",
    ],
  },
  {
    title: "Speed",
    items: [
      "After the first unlock, every next unlock takes under 3 minutes, with no 3-day wait.",
      "Instant unlock takes around 15 minutes.",
    ],
  },
  {
    title: "Unlock again",
    items: [
      "You can relock and unlock again with the same Mi account we give you.",
      "No waiting and no extra payment.",
    ],
  },
  {
    title: "Price",
    items: [
      "The official method starts at $25.",
    ],
  },
];

export default function Comparison() {
  return (
    <section id="how" className="relative py-16 sm:py-24">
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <m.h2
          className="text-3xl sm:text-4xl font-extrabold mb-10"
        >
          Read before order
        </m.h2>

        <p className="-mt-4 mb-10 text-base sm:text-lg text-mi-gray leading-relaxed">
          Instant unlock is fast, but it costs more, and every time you relock your phone you have
          to pay again to unlock it. The official 3-day method is different: you pay once for the
          Mi account, and you can use that same account unlimited times to relock and unlock your
          phone.
        </p>

        <div className="space-y-4">
          {points.map((p) => (
            <m.div
              key={p.title}
              
            >
              <div>
                <div>
                  <h3 className="font-bold text-lg text-white">{p.title}</h3>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-mi-gray leading-snug">
                    {p.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </div>
              </div>

            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}