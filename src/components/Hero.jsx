import { FaCheck } from "react-icons/fa";
import DeviceSelector from "./DeviceSelector";
const TELEGRAM_URL = "https://t.me/XiaomiBootloaderUnlockService";

const trust = [
  "700+ Telegram members",
  "48-hour refund",
  "Instant unlock, 15 to 25 minutes",
];

export default function Hero() {
  return (
    <section className="relative pt-36 sm:pt-36 lg:pt-40 pb-12 sm:pb-20 overflow-hidden">
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/5 px-3.5 py-2 font-mono text-[13px] tracking-wide text-mi-orange uppercase">
          <span className="h-2 w-2 rounded-full bg-mi-orange" aria-hidden="true" />
          Xiaomi · Redmi · Poco
        </div>

        <h1 className="hero-title mt-8">
          Xiaomi Bootloader Unlock, <span className="grad-text">Custom ROM &amp; Root Service</span>
        </h1>

        <p className="mt-6 text-mi-gray max-w-2xl leading-relaxed">
          I unlock the bootloader on Xiaomi, Redmi and Poco phones, including supported China models. I do instant bootloader unlock for Global and India ROM, usually in 15 to 25 minutes. I also do root and custom ROM. Choose your phone below and send me your request.
        </p>

        <ul className="mt-6 flex flex-wrap gap-2">
          {trust.map((t) => (
            <li key={t} className="chip flex items-center gap-2 rounded-full px-2.5 py-2 text-sm leading-tight">
              <span className="check-dot" aria-hidden="true"><FaCheck size={5} /></span>
              <span className="font-semibold">{t}</span>
            </li>
          ))}
        </ul>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="outline-btn mt-8 flex w-full items-center justify-center rounded-full px-6 py-5 text-lg font-bold"
        >
          Reviews in Telegram
        </a>

        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-mi-gray">
          <span><b className="text-white">450+</b> devices unlocked</span>
          <span aria-hidden="true">•</span>
          <span><b className="text-white">15 min</b> average unlock time</span>
        </div>

        <div className="mt-10">
          <DeviceSelector />
        </div>
      </div>
    </section>
  );
}
