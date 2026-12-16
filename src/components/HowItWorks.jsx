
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
    <section id="how" className="relative py-16 sm:py-24 overflow-hidden">
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="eyebrow">How it works</div>
        <h2 className="section-title mt-6">
          Start unlocking <span className="grad-text">in four steps</span>
        </h2>
        <p className="mt-4 text-mi-gray">Please follow these steps in order.</p>

        <ol className="mt-12">
          {steps.map((s, i) => (
            <li key={s.n} className="flex gap-5">
              <div className="flex flex-col items-center">
                <div className="step-num">{i + 1}</div>
                {i < steps.length - 1 && <div className="step-line" />}
              </div>
              <div className="pb-10">
                <h3 className="text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-mi-gray leading-relaxed">{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
