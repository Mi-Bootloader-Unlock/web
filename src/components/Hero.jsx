import { m } from "../lib/motion";
import { FaTelegramPlane } from "react-icons/fa";
import DeviceSelector from "./DeviceSelector";

const TELEGRAM_URL = "https://t.me/XiaomiBootloaderUnlockService";

export default function Hero() {
  return (
    <section className="relative pt-32 sm:pt-36 lg:pt-44 pb-16 sm:pb-24 overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <div className="absolute top-20 -left-32 w-96 h-96 bg-mi-orange/30 rounded-full blur-3xl animate-blob" />
      <div className="absolute top-40 -right-32 w-96 h-96 bg-mi-purple/20 rounded-full blur-3xl animate-blob [animation-delay:2s]" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[40rem] h-96 bg-mi-cyan/10 rounded-full blur-3xl animate-blob [animation-delay:4s]" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <m.div
          className="text-center"
        >
          <m.a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group mx-auto mb-6 flex w-full max-w-xl items-center justify-between gap-3 py-2"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-500">
                <FaTelegramPlane className="text-white text-lg" />
              </span>
              <span className="text-left">
                <span className="block font-bold leading-tight text-[#1a73e8] underline underline-offset-4">Reviews in Telegram</span>
                <span className="mt-1 block text-xs text-mi-gray">700+ members · Tap to open</span>
              </span>
            </span>
          </m.a>

          <div className="mx-auto max-w-xl text-left">
            <h1 className="fx-title">Unlock your <span className="text-gradient-orange">Xiaomi</span></h1>
            <svg viewBox="0 0 320 340" className="fx-phone" role="img" aria-label="Unlocked phone">
              <defs><linearGradient id="fx" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7a18"/><stop offset=".55" stopColor="#ff3d81"/><stop offset="1" stopColor="#6f5bff"/></linearGradient></defs>
              <rect width="320" height="340" fill="#140d27"/>
              <circle cx="160" cy="170" r="135" fill="url(#fx)" opacity=".28"/>
              <rect x="92" y="24" width="136" height="292" rx="26" fill="#0b0716" stroke="url(#fx)" strokeWidth="5"/>
              <rect x="104" y="36" width="112" height="268" rx="18" fill="url(#fx)"/>
              <circle cx="160" cy="50" r="5" fill="#0b0716"/>
              <path d="M140 160v-20a20 20 0 0 1 39-6" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round"/>
              <rect x="132" y="160" width="56" height="44" rx="9" fill="#fff"/>
              <text x="160" y="240" textAnchor="middle" fill="#fff" fontSize="17" fontWeight="700">Unlocked</text>
            </svg>
          </div>
          <p className="mt-2 text-left text-base sm:text-lg text-mi-gray max-w-xl mx-auto leading-relaxed">
            Instant bootloader unlock and the official 3-day Xiaomi method. Xiaomi, Redmi and Poco, including supported Chinese variants. Root and custom ROM too. Pick your model. Send your request.
          </p>
        </m.div>

        <div className="mt-10">
          <DeviceSelector />
        </div>
      </div>
    </section>
  );
}