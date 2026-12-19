import { useState } from "react";
import { m, AnimatePresence } from "../lib/motion";
import { FaPlus } from "react-icons/fa";
import { faqs } from "../data/faqs";


export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <m.div
          className=""
        >
          <h2 className="text-2xl font-bold">
            Got questions?
          </h2>
          <p className="mt-4 text-mi-gray">Questions customers often ask me.</p>
        </m.div>

        <div className="mt-10 border-t border-white/10">
          {faqs.map((f, i) => (
            <m.div
              key={f.q}
              className="border-b border-white/10"
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 py-4 text-left"
              >
                <span className="font-semibold text-white text-base">{f.q}</span>
                <m.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  className="shrink-0 text-mi-orange"
                >
                  <FaPlus className="text-xs" />
                </m.div>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <m.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 text-base text-mi-gray leading-relaxed">
                      {f.a.split("Mi Unlock Tool").map((part, n) => (
                        <span key={n}>
                          {n > 0 && (<a className="text-[#7fb0d8] underline underline-offset-4" href="https://en.miui.com/unlock/download_en.html" target="_blank" rel="noopener noreferrer">Mi Unlock Tool</a>)}
                          {part}
                        </span>
                      ))}
                    </div>
                  </m.div>
                )}
              </AnimatePresence>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
