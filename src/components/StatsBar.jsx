const items = [
  { v: "450+", l: "Devices unlocked" },
  { v: "15 min", l: "Average unlock time" },
  { v: "48 h", l: "Refund window" },
  { v: "6:30–20:30", l: "Support hours (CET)" },
];

export default function StatsBar() {
  return (
    <section className="relative py-10">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="card-new grid grid-cols-2 overflow-hidden">
          {items.map((s, i) => (
            <div
              key={s.l}
              className={`px-4 py-9 text-center ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""} stat-cell`}
            >
              <div className={`grad-text font-bold ${s.v.length > 6 ? "text-2xl sm:text-4xl" : "text-4xl sm:text-5xl"}`}>{s.v}</div>
              <div className="mt-3 text-mi-gray">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
