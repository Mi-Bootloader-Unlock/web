import { useState } from "react";
import { m, AnimatePresence } from "../lib/motion";
import { FaPlus } from "react-icons/fa";

const faqs = [
  {
    q: "Is renting a Mi account safe for my phone?",
    a: "With the official method we use Xiaomi's own Mi Unlock Tool, not an exploit. The account is only used for the unlock. Unlocking a bootloader usually erases the phone, so back up your data first.",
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
    a: "If the account we provide does not work on a supported device, we give you another account or a refund. Refunds are made within 48 hours.",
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
          className="text-center"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-mi-orange/10 text-mi-orange text-xs font-semibold tracking-wider uppercase">
            FAQ
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Got <span className="text-gradient-orange">questions?</span>
          </h2>
          <p className="mt-4 text-mi-gray">Everything you need to know before renting.</p>
        </m.div>

        <div className="mt-12 space-y-3">
          {faqs.map((f, i) => (
            <m.div
              key={f.q}
              className="glass rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-white/5 transition"
              >
                <span className="font-semibold text-white text-sm sm:text-base">{f.q}</span>
                <m.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  className="shrink-0 w-8 h-8 rounded-full bg-mi-orange/10 flex items-center justify-center text-mi-orange"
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
                    <div className="px-5 sm:px-6 pb-5 text-sm sm:text-base text-mi-gray leading-relaxed">
                      {f.a}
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
