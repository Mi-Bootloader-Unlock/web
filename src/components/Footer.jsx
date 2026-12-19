import { FaTelegram, FaInstagram } from "react-icons/fa6";
import Logo from "./Logo";
import Stage3D from "./Stage3D";
import {
  TELEGRAM_URL, TELEGRAM_HANDLE,
  INSTAGRAM_URL, INSTAGRAM_HANDLE,
} from "../data/contact";

const socials = [
  { Icon: FaTelegram, href: TELEGRAM_URL, label: "Telegram" },
  { Icon: FaInstagram, href: INSTAGRAM_URL, label: "Instagram" },
];

// Big glowing wordmark: flowing radiant colours, a soft pulsing glow,
// a light sweep, twinkling sparkles and a spotlight that follows the mouse.
const SPARKS = [
  [6, 20, 0], [14, 78, 1.3], [24, 8, 2.1], [33, 88, 0.6], [45, 15, 1.8], [52, 92, 2.7],
  [61, 4, 0.9], [70, 84, 2.3], [79, 18, 1.5], [88, 70, 0.3], [95, 30, 2.9], [40, 50, 3.4],
];
function GlowMark() {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };
  return (
    <div className="glowmark mt-14" aria-hidden="true" onPointerMove={onMove}>
      <span className="glowmark-glow">MiUnlock</span>
      <span className="glowmark-text">MiUnlock</span>
      <span className="glowmark-shine">MiUnlock</span>
      <span className="glowmark-spot">MiUnlock</span>
      {SPARKS.map(([x, y, d], i) => (
        <i key={i} className="glowmark-spark" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d}s` }} />
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#25252e]">
      <GlowMark />
      <Stage3D scene="wave" className="-mt-20 h-[220px] cursor-crosshair" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-14 pt-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-3">
              <Logo className="w-14 h-14" />
              <span className="text-2xl font-bold">
                Mi<span className="text-mi-orange">Unlock</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-mi-gray max-w-md leading-relaxed">
              Instant bootloader unlock, including supported Chinese variants. Back up your data first.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="round-btn !w-11 !h-11 transition"
                >
                  <Icon className="text-white text-sm" />
                </a>
              ))}
            </div>

            <div className="mt-5 space-y-1.5 text-sm">
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-mi-gray hover:text-white transition">
                <FaTelegram className="text-mi-orange" />
                <span>{TELEGRAM_HANDLE}</span>
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-mi-gray hover:text-white transition">
                <FaInstagram className="text-pink-400" />
                <span>{INSTAGRAM_HANDLE}</span>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm text-mi-gray">
              <li><a href="/services/bootloader-unlock/" className="hover:text-white transition">Bootloader Unlock</a></li>
              <li><a href="/services/custom-rom/" className="hover:text-white transition">Custom ROM</a></li>
              <li><a href="/services/root/" className="hover:text-white transition">Root</a></li>
              <li><a href="/supported-models/" className="hover:text-white transition">Phone models</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Support</h4>
            <ul className="space-y-2.5 text-sm text-mi-gray">
              <li><a href="/#faq" className="hover:text-white transition">FAQ</a></li>
              <li><a href="https://t.me/Papi1232" className="hover:text-white transition">Contact me</a></li>
              <li><a href="/refund-policy/" className="hover:text-white transition">Refund policy</a></li>
              <li><a href="/about/" className="hover:text-white transition">About</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#25252e] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mi-gray">
          <p>© {new Date().getFullYear()} MiUnlock. All rights reserved.</p>
          <p className="text-center">
            Not affiliated with Xiaomi Corp. All trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
