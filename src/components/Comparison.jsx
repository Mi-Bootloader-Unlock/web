import { useState } from "react";

const tabs = [
  { id: "before", label: "Before you order" },
  { id: "refund", label: "Refund policy" },
];

export default function Comparison() {
  const [active, setActive] = useState("before");

  return (
    <section id="read-before-order" className="relative band">
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:px-8">
        <div>
        <h2 className="section-title">Read before order</h2>
        </div>
        <div className="card-new p-6 sm:p-9">

        <div role="tablist" aria-label="Order information" className="mb-6 flex gap-2">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setActive(t.id)}
              className={`min-h-[42px] rounded-full border px-4 text-sm sm:text-base font-semibold transition ${
                active === t.id
                  ? "border-white bg-white !text-[#09090c]"
                  : "border-[#25252e] text-mi-gray hover:text-white"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Both panels stay in the page so search engines and AI tools can read both */}
        <div
          role="tabpanel"
          id="panel-before"
          aria-labelledby="tab-before"
          hidden={active !== "before"}
        >
          <p className="text-base sm:text-lg text-mi-gray leading-relaxed">
            Instant unlock usually takes 15 to 25 minutes. Each unlock is paid separately, so if you
            relock your phone and want it unlocked again, the unlock is paid again. Unlocking erases
            your data, so back up your phone first.
          </p>
        </div>

        <div
          role="tabpanel"
          id="panel-refund"
          aria-labelledby="tab-refund"
          hidden={active !== "refund"}
        >
          <h3 className="text-xl font-bold mb-3">Unlock time</h3>
          <p className="text-base sm:text-lg text-mi-gray leading-relaxed">
            Instant unlock usually takes 15 to 25 minutes.
          </p>
          <p className="mt-3 text-base sm:text-lg text-mi-gray leading-relaxed">
            After you pay, we agree on an unlock time. I unlock your device at that time.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-3">When I refund you</h3>
          <ul className="list-disc pl-5 space-y-2 text-base sm:text-lg text-mi-gray leading-relaxed">
            <li>I do not unlock your device at the agreed time.</li>
            <li>I cannot unlock your device.</li>
                      </ul>
          <p className="mt-3 text-base sm:text-lg text-mi-gray leading-relaxed">
            In these cases I send your refund within 48 hours.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-3">When I do not refund</h3>
          <ul className="list-disc pl-5 space-y-2 text-base sm:text-lg text-mi-gray leading-relaxed">
            <li>The problem is not on my side.</li>
            <li>You unlock the device yourself, by any method, after you pay.</li>
            <li>The unlock was successful.</li>
          </ul>
          <p className="mt-4 text-base sm:text-lg text-mi-gray leading-relaxed">
            Read this before you pay. Ask me if anything is not clear.
          </p>
        </div>
        </div>
      </div>
    </section>
  );
}
