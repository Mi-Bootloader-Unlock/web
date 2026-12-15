import { m } from "../lib/motion";

const steps = [
  {
    n: "01",
    title: "Choose your device",
    desc: "Choose your model and service at the top of this page, then message me on Telegram or email.",
  },
  {
    n: "02",
    title: "Pay and agree a time",
    desc: "After you pay, we agree on an unlock time. I unlock your device at that time. Instant unlock usually takes 15 to 25 minutes.",
  },
  {
    n: "03",
    title: "Get unlocked",
    desc: "I unlock your bootloader instantly at the agreed time. Keep your phone charged and your data backed up.",
  },
  {
    n: "04",
    title: "Install ROM or root",
    desc: "After the unlock you can install a custom ROM, root or recovery.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-20 sm:py-28 overflow-hidden">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <m.div
          className=" max-w-2xl mx-auto"
        >
          <h2 className="text-2xl font-bold">
            How it works
          </h2>
          <p className="mt-4 text-mi-gray text-base sm:text-lg">
            Please follow these steps in order.
          </p>
        </m.div>

        <ol className="mt-10 max-w-2xl mx-auto border-t border-white/10">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-4 border-b border-white/10 py-5">
              <div>
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-sm text-mi-gray leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
