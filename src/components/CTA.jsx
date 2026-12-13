import { FaTelegram } from "react-icons/fa";
import { WHATSAPP_URL, TELEGRAM_URL, TELEGRAM_HANDLE } from "../data/contact";

export default function CTA() {
  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold">Want to order or ask something?</h2>
        <p className="mt-3 text-mi-gray text-base sm:text-lg">
          Message us on Telegram with your phone model and region. We reply from 6:30 AM to 8:30 PM
          Central European Time.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-mi-orange text-white font-semibold"
          >
            <FaTelegram /> Chat on Telegram
          </a>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/20 text-white font-semibold"
          >
            <FaTelegram className="text-sky-400" /> Join Telegram Group
          </a>
        </div>

        <p className="mt-4 text-sm text-mi-gray">
          Group:{" "}
          <a href={TELEGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-white font-semibold underline underline-offset-4">
            {TELEGRAM_HANDLE}
          </a>
        </p>
      </div>
    </section>
  );
}
