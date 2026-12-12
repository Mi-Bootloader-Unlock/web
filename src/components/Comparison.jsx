import { m } from "../lib/motion";
import systemDestroyed from "../assets/images/system-destroyed.webp";
import unlockSuccess from "../assets/images/unlock-success.webp";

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
      "Instant exploits bypass Xiaomi's security. This may affect stability.",
    ],
    compare: true,
  },
  {
    title: "Privacy",
    items: [
      "Official method: you do it yourself.",
      "No one needs remote access to your PC.",
      "Instant services often ask for remote desktop access.",
    ],
  },
  {
    title: "Speed",
    items: [
      "After the first unlock: under 3 minutes.",
      "Instant exploit unlock: around 15 minutes.",
    ],
  },
  {
    title: "Unlock again",
    items: [
      "Relock and unlock with the same Mi account we provide.",
      "No waiting and no extra payment.",
      "Instant services are usually one-time. You may pay again after a relock.",
    ],
  },
  {
    title: "Price",
    items: [
      "Official method: starts at $20.",
      "Most instant exploit services: around $80 to $120.",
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
          Read before <span className="text-gradient-orange">order</span>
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

              {p.compare && (
                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  <div className="">
                    <div className="mb-2 text-red-400 text-sm font-semibold">
                      Risky instant exploit
                    </div>
                    <img
                      src={systemDestroyed}
                      alt="Example of a system error that may happen after a risky instant exploit unlock"
                      className="w-full max-h-96 object-contain rounded-lg"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="mt-2 text-xs text-center text-mi-gray">
                      Example image: instant exploits may cause errors like this.
                    </div>
                  </div>

                  <div className="">
                    <div className="mb-2 text-green-500 text-sm font-semibold">
                      Official method
                    </div>
                    <img
                      src={unlockSuccess}
                      alt="Example of a successful unlock using the official Xiaomi method"
                      className="w-full max-h-96 object-contain rounded-lg"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="mt-2 text-xs text-center text-mi-gray">
                      Example image: unlocked successfully with the official method.
                    </div>
                  </div>
                </div>
              )}
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}