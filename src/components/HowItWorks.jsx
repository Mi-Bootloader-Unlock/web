import { m } from "../lib/motion";

const steps = [
  {
    n: "01",
    title: "Choose your device",
    desc: "Choose your model and service at the top of this page, then message us on Telegram or email.",
  },
  {
    n: "02",
    title: "Get your Mi account",
    desc: "We give you a Mi account. With the official method the first unlock takes 3 days. Xiaomi sets this wait and nobody can skip it.",
  },
  {
    n: "03",
    title: "Run the unlock tool",
    desc: "Sign in to Mi Unlock on your PC with that account, connect your phone in fastboot mode and click Unlock.",
  },
  {
    n: "04",
    title: "Sign out",
    desc: "Log out of the Mi account on your phone. After that you can install a ROM, root or recovery.",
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
          {steps.map((s, i) => (
            <li key={s.n} className="flex gap-4 border-b border-white/10 py-5">
              <span className="w-6 shrink-0 text-lg font-bold text-mi-orange">{i + 1}.</span>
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
