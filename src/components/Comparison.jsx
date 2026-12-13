import { m } from "../lib/motion";

const points = [
  {
    title: "Wait only once",
    items: [
      "First unlock: you wait 3 days.",
      "Next time: relock and unlock with no waiting.",
    ],
  },
  {
    title: "Stability and safety",
    items: [
      "Official method works with Xiaomi's servers.",
      "Bricking risk is very low.",
      "OTA updates keep working.",
    ],
    compare: true,
  },
  {
    title: "Privacy",
    items: [
      "Official method: you do it yourself.",
      "No one needs remote access to your PC.",
    ],
  },
  {
    title: "Speed",
    items: [
      "After your first unlock, from the second time on, unlocking is instant: it takes under 3 minutes, with no 3-day wait.",
      "Instant unlock: around 15 minutes.",
    ],
  },
  {
    title: "Unlock again",
    items: [
      "Relock and unlock with the same Mi account we provide.",
      "No waiting and no extra payment.",
    ],
  },
  {
    title: "Price",
    items: [
      "Official method: starts at $25.",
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