import { m } from "../lib/motion";
import {
  FaBolt, FaLock, FaHeadset, FaWallet,
  FaMobileAlt, FaSyncAlt, FaShieldAlt,
} from "react-icons/fa";

const features = [
  { icon: FaBolt, title: "Instant or official", desc: "You can choose instant unlock or the official 3-day method." },
  { icon: FaLock, title: "Mi account", desc: "I give you the Mi account. Use it only for your own unlock." },
  { icon: FaShieldAlt, title: "Back up first", desc: "Unlocking erases your data and carries some risk, so back up your phone before you start." },
  { icon: FaWallet, title: "Price", desc: "Bootloader unlock starts at $12 (India ROM $12, Global ROM $22). The price is shown above before you message me." },
  { icon: FaMobileAlt, title: "Check your model", desc: "Not every phone can be unlocked. Ask me before you pay." },
  { icon: FaHeadset, title: "Live Support, 6:30 AM – 8:30 PM CET", desc: "If you get stuck, message me on Telegram. I reply from 6:30 AM to 8:30 PM Central European Time." },
  { icon: FaSyncAlt, title: "Unlock again", desc: "If your phone gets relocked, you can unlock it again with the same Mi account." },
];

export default function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <m.div
          className=""
        >
          <h2 className="text-2xl font-bold">
            Know before you pay
          </h2>
          <p className="mt-4 text-mi-gray text-base sm:text-lg">
            Please read this before you pay.
          </p>
        </m.div>

        <div className="mt-10 space-y-8">
          {features.map((f, i) => (
            <m.div
              key={f.title}
              className=""
            >
              <h3 className="font-bold text-lg text-white mb-1">{f.title}</h3>
              <p className="text-mi-gray leading-relaxed">{f.desc}</p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}
