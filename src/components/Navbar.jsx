import { useEffect, useRef, useState } from "react";
import { FaSun, FaMoon, FaCheck } from "react-icons/fa";
import Logo from "./Logo";
import { WHATSAPP_URL } from "../data/contact";
import { LANGS, getLang, setLang } from "../i18n";

const tabs = [
  { label: "Services", href: "/services/bootloader-unlock/" },
  { label: "Refund Policy", href: "/refund-policy/" },
  { label: "About", href: "/about/" },
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
];

function Globe() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.6 2.6 3.9 5.6 3.9 9S14.6 18.4 12 21M12 3c-2.6 2.6-3.9 5.6-3.9 9S9.4 18.4 12 21" />
    </svg>
  );
}

export default function Navbar() {
  const [light, setLight] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("light")
  );
  const [menu, setMenu] = useState(false);
  const [lang, setLangState] = useState("en");
  useEffect(() => {
    const sync = () => setLangState(getLang());
    window.addEventListener("langchange", sync);
    try { const l = localStorage.getItem("lang"); if (l) setLangState(l); } catch { /* storage blocked */ }
    return () => window.removeEventListener("langchange", sync);
  }, []);
  const box = useRef(null);

  useEffect(() => {
    if (!menu) return;
    const close = (e) => {
      if (box.current && !box.current.contains(e.target)) setMenu(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [menu]);

  const toggleTheme = () => {
    const next = !light;
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      // storage can be blocked; the button still works
    }
    setLight(next);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 nav-bar">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 py-3">
          <a href="#" className="flex items-center gap-2 min-w-0 shrink-0">
            <Logo className="w-9 h-9 sm:w-12 sm:h-12" />
            <span className="text-lg min-[380px]:text-xl sm:text-3xl font-extrabold tracking-tight">
              Mi<span className="text-mi-orange">Unlock</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {tabs.map((l) => (
              <a key={l.href} href={l.href} className="px-4 py-2 text-base font-medium text-mi-gray hover:text-white transition rounded-full hover:bg-white/5">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative" ref={box}>
              <button
                type="button"
                onClick={() => setMenu((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={menu}
                className="lang-pill flex items-center gap-1.5 rounded-full px-3 min-[380px]:px-3.5 sm:px-4 py-2 sm:py-2.5 text-sm sm:text-base font-semibold"
              >
                <Globe />
                <span>{lang.toUpperCase()}</span>
              </button>
              {menu && (
                <div role="menu" className="lang-menu absolute right-0 mt-2 w-52 rounded-2xl p-2 text-base">
                  <div className="px-3 pt-1 pb-2 text-sm text-mi-gray">Language</div>
                  {LANGS.map((l) => (
                    <button
                      key={l.code}
                      type="button"
                      role="menuitem"
                      onClick={() => { setLang(l.code); setMenu(false); }}
                      className={"flex w-full items-center justify-between rounded-xl px-3 py-2 text-left hover:bg-white/5 " + (lang === l.code ? "bg-white/5 font-semibold" : "")}
                    >
                      {l.name}
                      {lang === l.code && <FaCheck className="text-mi-orange" aria-hidden="true" />}
                    </button>
                  ))}
                  <div className="px-3 pt-3 pb-2 text-sm text-mi-gray">Theme</div>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={toggleTheme}
                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left hover:bg-white/5"
                  >
                    {light ? "Day mode" : "Night mode"}
                    {light ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
                  </button>
                </div>
              )}
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-grad whitespace-nowrap px-3.5 min-[380px]:px-5 sm:px-7 py-2 sm:py-2.5 text-sm sm:text-base"
            >
              Unlock Now
            </a>
          </div>
        </div>

        <div className="lg:hidden -mx-4 sm:mx-0 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-1.5 px-4 sm:px-0 pb-2 w-max">
            {tabs.map((l) => (
              <a key={l.href} href={l.href} className="tab-chip whitespace-nowrap rounded-full px-3 py-1 text-sm font-medium">
                {l.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
