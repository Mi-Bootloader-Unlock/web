import Stage3D from "./Stage3D";

const items = [
  { v: "450+", l: "Devices unlocked", kind: "lock" },
  { v: "15 min", l: "Average unlock time", kind: "clock" },
  { v: "48 h", l: "Refund window", kind: "shield" },
  { v: "6:30–20:30", l: "Support hours (CET)", kind: "globe" },
];

export default function StatsBar() {
  return (
    <section className="relative py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="hint">Hover or drag any object.</p>
        <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((s) => (
            <div key={s.l} className="stat-card">
              <Stage3D scene="stat" opts={{ kind: s.kind }} className="-mx-4 mb-1.5 h-[190px]" />
              <div className={`grad-text font-extrabold leading-none tracking-tight ${s.v.length > 6 ? "text-3xl" : "text-4xl"}`}>{s.v}</div>
              <div className="mt-3 text-mi-gray">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
