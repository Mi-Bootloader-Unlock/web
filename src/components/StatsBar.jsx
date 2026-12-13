import { m } from "../lib/motion";

const items = [
  { v: "450+", l: "Devices unlocked" },
  { v: "15 min", l: "Average unlock time" },
  { v: "6:30–20:30", l: "Support hours (CET)" },
];

export default function StatsBar() {
  return (
    <section className="relative py-10 border-y border-white/5 bg-mi-dark-2/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((s, i) => (
            <m.div
              key={s.l}
              className="text-center"
            >
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gradient-orange">
                {s.v}
              </div>
              <div className="mt-1 text-sm text-mi-gray">
                {s.l}
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
