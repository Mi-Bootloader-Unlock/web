import { useState } from "react";
import { m, AnimatePresence } from "../lib/motion";
import { FaPlus } from "react-icons/fa";
import { faqs } from "../data/faqs";


export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative band overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:px-8">
        <m.div
          className=""
        >
          <h2 className="section-title">
            Got questions?
          </h2>
          <p className="mt-4 text-mi-gray">Questions customers often ask me.</p>
        </m.div>

        <div className="border-t border-[#25252e]">
          {faqs.map((f, i) => (
            <m.div
              key={f.q}
              className="border-b border-[#25252e]"
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 py-5 text-left"
              >
                <span className="font-bold text-white text-lg">{f.q}</span>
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
                          {n > 0 && (<a className="text-mi-orange underline underline-offset-4" href="https://en.miui.com/unlock/download_en.html" target="_blank" rel="noopener noreferrer">Mi Unlock Tool</a>)}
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
