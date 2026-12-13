import { FaTelegram, FaInstagram } from "react-icons/fa6";
import Logo from "./Logo";
import {
  TELEGRAM_URL, TELEGRAM_HANDLE,
  INSTAGRAM_URL, INSTAGRAM_HANDLE,
} from "../data/contact";

const socials = [
  { Icon: FaTelegram, href: TELEGRAM_URL, label: "Telegram" },
  { Icon: FaInstagram, href: INSTAGRAM_URL, label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-mi-dark-2/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2">
              <Logo />
              <span className="text-xl font-bold">
                Mi<span className="text-[#fe8546]">Unlock</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-mi-gray max-w-md leading-relaxed">
              Instant bootloader unlock and the official 3-day Xiaomi method, including supported Chinese variants. Back up your data first.
            </p>
            <div className="mt-5 flex gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass hover:bg-mi-orange/20 hover:border-mi-orange/40 flex items-center justify-center transition"
                >
                  <Icon className="text-white text-sm" />
                </a>
              ))}
            </div>

            <div className="mt-5 space-y-1.5 text-sm">
              <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-mi-gray hover:text-white transition">
                <FaTelegram className="text-sky-400" />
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

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-mi-gray">
          <p>© {new Date().getFullYear()} MiUnlock. All rights reserved.</p>
          <p className="text-center">
            Not affiliated with Xiaomi Corp. All trademarks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
