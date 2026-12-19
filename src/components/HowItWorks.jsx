import { useRef, useState } from "react";
import Stage3D from "./Stage3D";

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
  const [act, setAct] = useState(0);
  const ctl = useRef(null);
  const pickStep = (i) => {
    setAct(i);
    ctl.current?.set(i);
  };

  return (
    <section id="how" className="relative band band-alt overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="eyebrow">How it works</div>
        <h2 className="section-title mt-4">
          Start unlocking <span className="grad-text">in four steps</span>
        </h2>
        <p className="mt-4 text-mi-gray">Please follow these steps in order.</p>

        <div className="mt-8 grid items-center gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <Stage3D
            scene="stack"
            opts={{ labels: steps.map((s) => s.title), onStep: setAct }}
            onReady={(c) => { ctl.current = c; }}
            label="A 3D stack with one layer for each step"
            className="h-[min(520px,100vw)]"
          />
          <ol className="grid gap-2.5">
            {steps.map((s, i) => (
              <li key={s.n}>
                <button
                  type="button"
                  className="step-btn"
                  aria-pressed={act === i}
                  onClick={() => pickStep(i)}
                  onMouseEnter={() => pickStep(i)}
                  onFocus={() => pickStep(i)}
                >
                  <span className="n">{i + 1}</span>
                  <b className="text-lg text-white">{s.title}</b>
                  <span className="text-mi-gray">{s.desc}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
