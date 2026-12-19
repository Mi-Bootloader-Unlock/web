import { useEffect, useRef, useState } from "react";
import { FaCheck } from "react-icons/fa";
import Logo from "./Logo";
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
  const [light, setLight] = useState(true);
  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);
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
          <a href="#" className="flex items-center gap-2.5 sm:gap-3 min-w-0 shrink-0">
            <Logo className="w-11 h-11 sm:w-14 sm:h-14" />
            <span className="text-lg min-[380px]:text-xl sm:text-2xl font-extrabold tracking-tight">
              Mi<span className="text-mi-orange">Unlock</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {tabs.map((l) => (
              <a key={l.href} href={l.href} className="px-3.5 py-2 text-[15px] font-semibold text-mi-gray hover:text-white transition rounded-xl hover:bg-white/5">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={light ? "Switch to night mode" : "Switch to day mode"}
              className="lang-pill flex items-center justify-center rounded-full p-2.5 sm:p-3"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
              </svg>
            </button>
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
                </div>
              )}
            </div>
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
