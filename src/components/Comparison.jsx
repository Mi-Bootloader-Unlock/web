import { useState } from "react";

const tabs = [
  { id: "before", label: "Before you order" },
  { id: "refund", label: "Refund policy" },
];

export default function Comparison() {
  const [active, setActive] = useState("before");

  return (
    <section id="read-before-order" className="relative py-16 sm:py-24">
      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-6">Read before order</h2>

        <div role="tablist" aria-label="Order information" className="flex gap-2 border-b border-white/10 mb-6">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`tab-${t.id}`}
              aria-selected={active === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setActive(t.id)}
              className={`px-4 py-3 text-sm sm:text-base font-semibold -mb-px border-b-2 transition ${
                active === t.id
                  ? "border-mi-orange text-white"
                  : "border-transparent text-mi-gray hover:text-white"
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
            Instant unlock is fast, but it costs more, and every time you relock your phone you have
            to pay again to unlock it. The official 3-day method is different: you pay once for the
            Mi account, and you can use that same account unlimited times to relock and unlock your
            phone. You also get full access to the account: change its password and email, and it is
            yours to keep.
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
            Instant unlock usually takes 15 to 25 minutes. The official method takes 3 days for the
            first unlock.
          </p>
          <p className="mt-3 text-base sm:text-lg text-mi-gray leading-relaxed">
            After you pay, we agree on an unlock time. I unlock your device at that time.
          </p>

          <h3 className="text-xl font-bold mt-6 mb-3">When I refund you</h3>
          <ul className="list-disc pl-5 space-y-2 text-base sm:text-lg text-mi-gray leading-relaxed">
            <li>I do not unlock your device at the agreed time.</li>
            <li>I cannot unlock your device.</li>
            <li>The account I give you does not work on a supported device, and I cannot replace it.</li>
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
    </section>
  );
}
