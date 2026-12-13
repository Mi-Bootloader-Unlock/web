import { m } from "../lib/motion";
import {
  FaBolt, FaLock, FaHeadset, FaWallet,
  FaMobileAlt, FaSyncAlt, FaShieldAlt,
} from "react-icons/fa";

const features = [
  { icon: FaBolt, title: "Instant or Official", desc: "Instant unlock or the official 3-day method. You choose." },
  { icon: FaLock, title: "Account Provided", desc: "We give you the Mi account. Use it only for your unlock." },
  { icon: FaShieldAlt, title: "Back Up First", desc: "Unlocking erases your data and carries some risk. Back up before you start." },
  { icon: FaWallet, title: "Clear Price", desc: "Bootloader unlock from $25. You see the price before you message." },
  { icon: FaMobileAlt, title: "Check Your Model", desc: "Not every phone can be unlocked. Ask before you pay." },
  { icon: FaHeadset, title: "Live Support, 6:30 AM – 8:30 PM CET", desc: "Stuck? Message us on Telegram. We reply from 6:30 AM to 8:30 PM Central European Time." },
  { icon: FaSyncAlt, title: "Unlock Again", desc: "Relocked? Use the same Mi account we provided." },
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
            Plain facts. Read them.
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
