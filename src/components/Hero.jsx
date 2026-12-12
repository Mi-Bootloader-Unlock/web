import { m } from "../lib/motion";
import { FaArrowRight, FaTelegramPlane } from "react-icons/fa";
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
            We offer instant bootloader unlock and the official 3-day Xiaomi method for Xiaomi, Redmi and Poco phones, including supported Chinese variants. Root and custom ROM support is also available. Choose your model below and message us.
          </p>
        </m.div>

        <div className="mt-10">
          <DeviceSelector />
        </div>
      </div>
    </section>
  );
}