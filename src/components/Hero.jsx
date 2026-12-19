import { useEffect, useRef, useState } from "react";
import { FaCheck } from "react-icons/fa";
import DeviceSelector from "./DeviceSelector";
import Stage3D from "./Stage3D";
import { RollText } from "./PhoneShowcase";
import { getLang, translate } from "../i18n";
const TELEGRAM_URL = "https://t.me/XiaomiBootloaderUnlockService";

const trust = [
  "450+ devices unlocked",
  "48-hour refund",
  "Instant unlock, 15 to 25 minutes",
];

// The brand in the heading rolls between the three phone brands, each in its own colour.
const BRANDS = ["Xiaomi", "Redmi", "Poco"];
const BRAND_MS = 2600;
const HEAD = "Xiaomi Bootloader Unlock,";

function BrandWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    let id = 0;
    const tick = () => { if (!document.hidden) setI((n) => (n + 1) % BRANDS.length); };
    id = setInterval(tick, BRAND_MS);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`brand-word brand-${BRANDS[i].toLowerCase()}`}>
      <RollText text={BRANDS[i]} />
    </span>
  );
}

// Splits the heading's first line around "Xiaomi" in the current language,
// so the rolling brand sits where the brand goes in each translation.
function useHeadParts() {
  const [lang, setLangState] = useState("en");
  useEffect(() => {
    const on = () => setLangState(getLang());
    on();
    window.addEventListener("langchange", on);
    return () => window.removeEventListener("langchange", on);
  }, []);
  const line = lang === "en" ? HEAD : translate(HEAD);
  const at = line.indexOf("Xiaomi");
  return at < 0 ? ["", " " + line] : [line.slice(0, at), line.slice(at + 6)];
}

const stages = ["Bootloader locked", "Connecting", "Unlocking", "Unlocked"];

export default function Hero() {
  const [stage, setStage] = useState(0);
  const ctl = useRef(null);
  const [pre, post] = useHeadParts();

  return (
    <section className="relative pt-32 sm:pt-32 lg:pt-36 pb-12 sm:pb-20 overflow-hidden hero-glow">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#25252e] py-1.5 pl-1.5 pr-4 text-sm text-mi-gray">
              <span className="rounded-full bg-mi-orange px-2.5 py-0.5 font-mono text-xs font-medium">Xiaomi · Redmi · Poco</span>
            </div>

            <h1 className="hero-title mt-7">
              {pre}<BrandWord />{post}{" "}<span className="grad-text">Custom ROM &amp; Root Service</span>
            </h1>

            <p className="mt-6 text-mi-gray max-w-2xl leading-relaxed">
              I unlock the bootloader on Xiaomi, Redmi and Poco phones, including supported China models. I do instant bootloader unlock for Global and India ROM, usually in 15 to 25 minutes. I also do root and custom ROM. Choose your phone below and send me your request.
            </p>

            <ul className="mt-6 flex flex-wrap gap-2">
              {trust.map((t) => (
                <li key={t} className="chip flex items-center gap-1.5 rounded-full px-2.5 py-1.5">
                  <span className="check-dot" aria-hidden="true"><FaCheck size={10} /></span>
                  <span className="font-medium">{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#order" className="btn-pill">
                Unlock Now
                <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="outline-btn inline-flex min-h-[52px] items-center justify-center rounded-full px-6 font-bold"
              >
                Reviews in Telegram
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-mi-gray">
              <span><b className="text-white">700+</b> Telegram members</span>
              <span aria-hidden="true">•</span>
              <span><b className="text-white">15 min</b> average unlock time</span>
            </div>
            <p className="hint mt-5">Drag the phone to spin it. Tap it to run the unlock.</p>
          </div>

          <div className="order-first lg:order-none">
            <Stage3D
              scene="hero"
              opts={{ onStage: setStage }}
              onReady={(c) => { ctl.current = c; }}
              label="A 3D phone inside a cloud of particles that shows a bootloader unlock."
              className="h-[min(720px,130vw)]"
            />
            <div className="text-center" aria-live="polite">
              <b className="block text-lg">{stages[stage]}</b>
            </div>
            <div className="dots3d mt-1 flex justify-center gap-0.5" role="group" aria-label="Unlock stages">
              {stages.map((s, i) => (
                <button key={s} type="button" aria-label={s} aria-pressed={stage === i} onClick={() => ctl.current?.set(i)}>
                  <i />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="card-new mx-auto mt-14 max-w-3xl p-6 sm:p-10">
          <DeviceSelector />
        </div>
      </div>
    </section>
  );
}
