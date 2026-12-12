import { m } from "../lib/motion";
import {
  FaBolt, FaLock, FaHeadset, FaWallet,
  FaMobileAlt, FaSyncAlt, FaShieldAlt, FaUsers,
} from "react-icons/fa";

const features = [
  { icon: FaBolt, title: "Instant Access", desc: "No 7-day waiting — credentials delivered in under 60 seconds after payment." },
  { icon: FaLock, title: "Pre-Verified Accounts", desc: "Every Mi account is aged, eligible & tested daily for unlock readiness." },
  { icon: FaShieldAlt, title: "Safe for Your Phone", desc: "Standard Xiaomi flow — no exploits, no bricks, no warranty issues." },
  { icon: FaWallet, title: "Affordable Plans", desc: "Starting at just $20 — cheaper than waiting a week and risking a typo." },
  { icon: FaMobileAlt, title: "All Mi & Redmi", desc: "Works with every Xiaomi, Redmi, POCO model that supports Mi Unlock." },
  { icon: FaHeadset, title: "24/7 Live Support", desc: "Stuck mid-process? Our team is on Telegram anytime." },
  { icon: FaSyncAlt, title: "Unlock Again", desc: "Relock and unlock again using the same Mi account we provide." },
  { icon: FaUsers, title: "25K+ Customers", desc: "Trusted globally — from hobbyists to professional repair shops." },
];

export default function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28 overflow-hidden">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <m.div
          className=""
        >
          <span className="text-mi-orange text-sm font-semibold uppercase">
            Why choose us
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            Built for <span className="text-gradient-orange">speed & safety</span>
          </h2>
          <p className="mt-4 text-mi-gray text-base sm:text-lg">
            Every detail engineered so your bootloader unlock journey is smooth, secure and stress-free.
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
