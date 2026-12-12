import { useState } from "react";
import { m } from "../lib/motion";
import { FaSun, FaMoon } from "react-icons/fa";
import Logo from "./Logo";
import { WHATSAPP_URL } from "../data/contact";

const links = [
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [light, setLight] = useState(() =>
    document.documentElement.classList.contains("light")
  );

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

  const themeButton = (
    <button
      type="button"
      onClick={toggleTheme}
      className="p-2 rounded-lg text-white hover:bg-white/10"
      aria-label={light ? "Switch to night mode" : "Switch to day mode"}
    >
      {light ? <FaMoon size={20} /> : <FaSun size={20} />}
    </button>
  );

  return (
    <m.header
      className="absolute top-0 inset-x-0 z-50 py-4"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className="flex items-center justify-between px-4 sm:px-6 py-3"
        >
          <div className="flex items-center gap-2">
          <a href="#" className="flex items-center gap-2 group">
            <Logo />
            <span className="text-xl font-bold tracking-tight [font-family:'Sora_Variable']">
              Mi<span className="text-[#fe8546]">Unlock</span>
            </span>
          </a>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-mi-gray hover:text-white transition rounded-lg hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {themeButton}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative group px-5 py-2.5 rounded-xl bg-gradient-to-r from-mi-orange to-mi-orange-light text-white font-semibold text-sm shadow-lg shadow-mi-orange/30 hover:shadow-mi-orange/50 transition-all hover:scale-105"
            >
              <span className="relative z-10">Unlock Now</span>
              <div className="absolute inset-0 rounded-xl bg-white opacity-0 group-hover:opacity-20 transition" />
            </a>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            {themeButton}
          </div>
        </div>

      </div>
    </m.header>
  );
}
