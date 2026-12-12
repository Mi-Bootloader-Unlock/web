import { m } from "../lib/motion";
import { FaArrowRight, FaCheckCircle, FaShieldAlt, FaBolt, FaTelegramPlane } from "react-icons/fa";
import { WHATSAPP_URL } from "../data/contact";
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
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <m.a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="group mx-auto mb-6 flex w-full max-w-xl items-center justify-between gap-3 rounded-2xl glass border border-sky-400/40 px-4 py-3 transition hover:bg-white/10"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-500">
                <FaTelegramPlane className="text-white text-lg" />
              </span>
              <span className="text-left">
                <span className="block font-bold text-white leading-tight">Reviews in Telegram</span>
                <span className="block text-xs text-mi-gray">700+ members</span>
              </span>
            </span>
            <FaArrowRight className="text-sky-400 transition group-hover:translate-x-1" />
          </m.a>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.05] tracking-tight">
            Unlock Your{" "}
            <span className="text-gradient-orange">Mi Bootloader</span>{" "}
            <br className="hidden sm:block" />
            in <span className="text-gradient-shine">Minutes</span>.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-mi-gray max-w-2xl mx-auto leading-relaxed">
            We offer instant bootloader unlock services for various Xiaomi devices worldwide, including supported Chinese variants. To ensure total device safety, we also offer the official 3-day Xiaomi method—eliminating bricking risks and protecting your data.
          </p>

          <p className="mt-4 text-base sm:text-lg text-mi-gray max-w-2xl mx-auto leading-relaxed">
            Unlike instant workarounds that bypass official security, our process works in harmony with Xiaomi’s servers. This eliminates bricking risks, prevents lockouts, and ensures you continue receiving official OTA updates.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative w-full sm:w-auto px-7 py-4 rounded-xl bg-gradient-to-r from-mi-orange to-mi-orange-light text-white font-semibold shadow-xl shadow-mi-orange/40 hover:shadow-mi-orange/60 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              Start Unlocking
              <FaArrowRight className="group-hover:translate-x-1 transition" />
            </a>
            <a
              href="#how"
              className="w-full sm:w-auto px-7 py-4 rounded-xl glass hover:bg-white/10 text-white font-semibold transition flex items-center justify-center gap-2"
            >
              See How It Works
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {[
              { icon: FaCheckCircle, text: "No 7-day wait" },
              { icon: FaShieldAlt, text: "100% safe" },
              { icon: FaBolt, text: "Instant access" },
            ].map((b) => (
              <div key={b.text} className="flex items-center gap-2 text-sm text-mi-gray">
                <b.icon className="text-mi-orange" />
                {b.text}
              </div>
            ))}
          </div>
        </m.div>

        <div className="mt-14">
          <DeviceSelector />
        </div>
      </div>
    </section>
  );
}