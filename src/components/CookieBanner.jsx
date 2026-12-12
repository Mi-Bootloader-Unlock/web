import { useState } from "react";

const KEY = "cookie-consent";

function readChoice() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export default function CookieBanner() {
  const [choice, setChoice] = useState(readChoice);

  if (choice) return null;

  const save = (value) => {
    try {
      localStorage.setItem(KEY, value);
    } catch {
      // storage can be blocked; the banner still closes
    }
    if (value === "accepted") window.loadAnalytics?.();
    setChoice(value);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="glass-strong fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl p-4"
    >
      <p className="text-sm text-white">
        We use Google Analytics cookies to see how visitors use this site. Do you accept them?
      </p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => save("declined")}
          className="rounded-xl border border-white/20 py-2.5 text-sm font-semibold text-white"
        >
          Decline
        </button>
        <button
          type="button"
          onClick={() => save("accepted")}
          className="rounded-xl bg-mi-orange py-2.5 text-sm font-semibold text-white"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
