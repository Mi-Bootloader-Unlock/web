import { useState } from "react";
import { m, AnimatePresence } from "../lib/motion";
import { FaPlus } from "react-icons/fa";

const faqs = [
  {
    q: "Is renting a Mi account safe for my phone?",
    a: "With the official method we use Xiaomi's own Mi Unlock Tool. The account is only used for the unlock. Unlocking a bootloader usually erases the phone, so back up your data first.",
  },
  {
    q: "Why not just use my own Mi account?",
    a: "Yes, you can. We can give unlock permission on your own Mi account, or provide a Mi account for your unlock. With the official method, the first unlock needs a 3-day wait.",
  },
  {
    q: "Which devices are supported?",
    a: "Xiaomi, Redmi and POCO phones that support bootloader unlocking. Support depends on the model and region, so message us both before you pay.",
  },
  {
    q: "What happens if my unlock fails?",
    a: "If the account we provide does not work on a supported device, we give you another account or a refund. Refunds are made within 48 hours. No refund after a successful unlock.",
  },
  {
    q: "Will I get banned by Xiaomi?",
    a: "The official method is Xiaomi's normal unlock process. We cannot control Xiaomi's rules, so we cannot promise how Xiaomi will treat any account or device.",
  },
  {
    q: "How fast is the delivery?",
    a: "It depends on the service and your model. Message us on Telegram or Email and we will tell you the expected time before you pay.",
  },
];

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
          <p className="mt-4 text-mi-gray">Questions customers often ask us.</p>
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
                          {n > 0 && (<a className="text-[#4ea1ff] underline underline-offset-4" href="https://en.miui.com/unlock/download_en.html" target="_blank" rel="noopener noreferrer">Mi Unlock Tool</a>)}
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
