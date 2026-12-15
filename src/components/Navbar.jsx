import { useEffect, useState } from "react";
import { m, AnimatePresence } from "../lib/motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FaSun, FaMoon } from "react-icons/fa";
import Logo from "./Logo";
import { WHATSAPP_URL } from "../data/contact";

const pageTabs = [
  { label: "Services", href: "/services/bootloader-unlock/" },
  { label: "Refund Policy", href: "/refund-policy/" },
  { label: "About", href: "/about/" },
];

const links = [
  { label: "How it works", href: "#how" },
  { label: "Features", href: "#features" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [light, setLight] = useState(
    () =>
      typeof document !== "undefined" &&
      document.documentElement.classList.contains("light")
  );

  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "py-1" : "py-2"}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 sm:px-6 py-2 transition-all duration-300 ${
            scrolled || open ? "glass-strong" : "bg-transparent"
          }`}
        >
          <div className="flex items-center gap-2">
          <a href="#" className="flex items-center gap-2 group">
            <Logo />
            <span className="text-xl font-bold tracking-tight">
              Mi<span className="text-mi-orange">Unlock</span>
            </span>
          </a>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {pageTabs.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="px-4 py-2 text-sm font-medium text-mi-gray hover:text-white transition rounded-lg hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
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
              className="relative group px-5 py-2.5 rounded-xl bg-mi-orange text-white font-semibold text-sm"
            >
              <span className="relative z-10">Unlock Now</span>
            </a>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            {themeButton}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="p-2 rounded-lg text-white hover:bg-white/10"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>

        <div className="md:hidden mt-2 grid grid-cols-3 overflow-hidden rounded-xl border border-white/10 bg-mi-dark-2">
          {pageTabs.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="border-r border-white/10 py-2.5 text-center text-sm font-semibold text-mi-gray transition last:border-r-0 hover:bg-white/5 hover:text-mi-orange"
            >
              {l.label}
            </a>
          ))}
        </div>

        <AnimatePresence>
          {open && (
            <m.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden mt-2 rounded-2xl border border-white/10 bg-mi-dark-2 p-4 space-y-1"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 rounded-lg text-mi-gray hover:text-white hover:bg-white/5 transition"
                >
                  {l.label}
                </a>
              ))}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="block text-center mt-2 px-5 py-3 rounded-xl bg-mi-orange text-white font-semibold"
              >
                Unlock Now
              </a>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </m.header>
  );
}
