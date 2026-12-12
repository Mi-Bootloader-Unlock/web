import { m } from "../lib/motion";

const steps = [
  {
    n: "01",
    title: "Choose your device",
    desc: "Pick your model and service. Message us on Telegram or Email.",
  },
  {
    n: "02",
    title: "Get your Mi account",
    desc: "We provide the Mi account. Official method: the first unlock takes 3 days. No shortcuts on that.",
  },
  {
    n: "03",
    title: "Run the unlock tool",
    desc: "Sign in to Mi Unlock on your PC. Connect your phone in fastboot. Click unlock.",
  },
  {
    n: "04",
    title: "Sign out & enjoy",
    desc: "Log out of the Mi account. Flash your ROM, root or recovery.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-20 sm:py-28 overflow-hidden">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <m.div
          className=" max-w-2xl mx-auto"
        >
          <span className="text-mi-orange text-sm font-semibold uppercase">
            How it works
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Unlock in <span className="text-gradient-orange">4 simple steps</span>
          </h2>
          <p className="mt-4 text-mi-gray text-base sm:text-lg">
            Four steps. Follow them exactly.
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
