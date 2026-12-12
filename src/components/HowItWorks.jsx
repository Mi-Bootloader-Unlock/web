import { m } from "../lib/motion";

const steps = [
  {
    n: "01",
    title: "Choose your device",
    desc: "Select your phone model and the services you need, then message us on Telegram or Email.",
  },
  {
    n: "02",
    title: "Get your Mi account",
    desc: "We provide a Mi account for your unlock. With the official method, the first unlock needs a 3-day wait.",
  },
  {
    n: "03",
    title: "Run the unlock tool",
    desc: "Sign in to Mi Unlock on your PC, connect your phone in fastboot, and click unlock — done in under 3 minutes.",
  },
  {
    n: "04",
    title: "Sign out & enjoy",
    desc: "Logout from the Mi account, flash your custom ROM, root or recovery — your device, your rules.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="relative py-20 sm:py-28 overflow-hidden">

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <m.div
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-mi-orange/10 text-mi-orange text-xs font-semibold tracking-wider uppercase">
            How it works
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Unlock in <span className="text-gradient-orange">4 simple steps</span>
          </h2>
          <p className="mt-4 text-mi-gray text-base sm:text-lg">
            From payment to unlocked device — no waiting period, no risk to your own Mi account.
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
