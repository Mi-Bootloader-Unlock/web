import { useState, useEffect, useRef } from "react";
import { FaTelegramPlane } from "react-icons/fa";
import { MODELS } from "../data/models.js";

const TELEGRAM_USER = "Papi1232";

const SERVICES = ["Bootloader Unlock", "Custom ROM", "Root"];

const REGIONS = [
  "Global", "China", "India", "EEA (Europe)", "Indonesia", "Russia",
  "Taiwan", "Other / Not sure",
];


export default function DeviceSelector() {
  const [model, setModel] = useState("");
  const [otherModel, setOtherModel] = useState("");
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState([]);
  const [region, setRegion] = useState("");
  const [mode, setMode] = useState("service");
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("touchstart", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("touchstart", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pickModel = (name) => {
    setModel(name);
    setQuery("");
    setOpen(false);
  };

  const pickOther = () => {
    const typed = query.trim();
    setModel("other");
    setOtherModel(typed);
    setQuery("");
    setOpen(false);
  };

  const accountMessage =
    "Hello, I want to buy a Permission Granted Account ($12). I only need the account, no assistance. Please share the details.";

  const sendAccountTelegram = () => {
    window.open(
      "https://t.me/" + TELEGRAM_USER + "?text=" + encodeURIComponent(accountMessage),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const finalModel = model === "other" ? otherModel.trim() : model;
  const isChina = region === "China" || MODELS["China models"].includes(finalModel);
  const prices = {
    "Bootloader Unlock": isChina ? "$33" : region === "India" ? "$12" : "$22",
    "Custom ROM": "$16",
    "Root": "$12",
  };

  const q = query.trim().toLowerCase();
  const groups = Object.keys(MODELS)
    .map((group) => [
      group,
      MODELS[group].filter((name) => name.toLowerCase().includes(q)),
    ])
    .filter((entry) => entry[1].length > 0);

  const nothingChosen = !finalModel && !region && chosen.length === 0;

  const message = nothingChosen
    ? "Hello, I want to unlock my Xiaomi phone. Please share the details and price."
    : "Hello, I need help with my Xiaomi phone.\n" +
    (finalModel ? "Model: " + finalModel + "\n" : "") +
    (region ? "Region: " + region + "\n" : "") +
    (chosen.length ? "Services: " + chosen.join(", ") + "\n" : "") +
    "Please share the details.";

  const toggleService = (name) => {
    setChosen((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    );
  };

  const sendTelegram = () => {
    window.open(
      "https://t.me/" + TELEGRAM_USER + "?text=" + encodeURIComponent(message),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const buttonBase =
    "flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold text-white transition";

  return (
    <div id="order" className="mx-auto max-w-xl scroll-mt-4 text-left">
      <h2 className="text-2xl font-bold">What do you need?</h2>

      <div className="mt-3 space-y-2">
        <label className="flex cursor-pointer items-start gap-3 py-1 text-white">
          <input
            type="radio"
            name="order-mode"
            checked={mode === "service"}
            onChange={() => setMode("service")}
            className="mt-1 h-4 w-4 accent-emerald-400"
          />
          <span>
            I need professional help
            <span className="block text-sm text-mi-gray">Bootloader Unlock, Custom ROM or Root on your phone.</span>
          </span>
        </label>
        <label className="flex cursor-pointer items-start gap-3 py-1 text-white">
          <input
            type="radio"
            name="order-mode"
            checked={mode === "account"}
            onChange={() => setMode("account")}
            className="mt-1 h-4 w-4 accent-emerald-400"
          />
          <span className="flex flex-1 items-start justify-between gap-6">
            <span>No, I just need the Permission Granted Xiaomi Account</span>
            <span className="font-semibold text-white">$12</span>
          </span>
        </label>
      </div>

      {mode === "account" && (
        <div className="mt-6">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-white">Permission Granted Account</span>
            <span className="font-semibold text-white">$12</span>
          </div>
          <p className="mt-1 text-sm text-mi-gray">
            Account only, no guidance and no assistance. Price fixed, no negotiation.
          </p>
          <div className="mt-5">
            <button
              type="button"
              onClick={sendAccountTelegram}
              className={buttonBase + " bg-sky-500"}
            >
              <FaTelegramPlane />
              Buy on Telegram
            </button>
          </div>
        </div>
      )}

      {mode === "service" && (
      <div className="mt-6">
      <h3 className="text-lg font-bold">Select your device</h3>
      <p className="mt-1 text-sm text-mi-gray">
        Choose your model, region and the service you need, then send it to me.
      </p>

      <label className="mt-5 block text-sm font-medium text-white" htmlFor="model-select">
        Your Xiaomi model
      </label>
      <div className="relative mt-2" ref={boxRef}>
        <button
          type="button"
          id="model-select"
          aria-haspopup="listbox"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-left text-white"
        >
          <span className={model ? "" : "text-mi-gray"}>
            {model === "other" ? "Other (type your model)" : model || "Select a model"}
          </span>
          <span aria-hidden="true" className="text-mi-gray">&#9662;</span>
        </button>

        {open && (
          <div className="absolute left-0 right-0 z-20 mt-2 rounded-xl border border-white/10 bg-mi-dark-2 p-2 shadow-xl">
            <input
              id="model-search"
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your model"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2.5 text-white placeholder:text-mi-gray"
            />
            <div className="mt-2 max-h-64 overflow-y-auto" role="listbox">
              {groups.map((entry) => (
                <div key={entry[0]}>
                  <div className="px-3 pb-1 pt-2 text-xs uppercase tracking-wide text-mi-gray">
                    {entry[0]}
                  </div>
                  {entry[1].map((name) => (
                    <button
                      key={name}
                      type="button"
                      role="option"
                      aria-selected={model === name}
                      onClick={() => pickModel(name)}
                      className={
                        "block w-full rounded-lg px-3 py-2 text-left text-white hover:bg-white/10 " +
                        (model === name ? "bg-white/10" : "")
                      }
                    >
                      {name}
                    </button>
                  ))}
                </div>
              ))}
              {groups.length === 0 && (
                <div className="px-3 py-2 text-sm text-mi-gray">No model found.</div>
              )}
              <button
                type="button"
                onClick={pickOther}
                className="mt-1 block w-full rounded-lg px-3 py-2 text-left text-white hover:bg-white/10"
              >
                {q ? "My model is not listed: use \u201C" + query.trim() + "\u201D" : "Other (type your model)"}
              </button>
            </div>
          </div>
        )}
      </div>

      {model === "other" && (
        <input
          type="text"
          value={otherModel}
          onChange={(e) => setOtherModel(e.target.value)}
          placeholder="Type your phone model"
          className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-mi-gray"
        />
      )}

      <label className="mt-5 block text-sm font-medium text-white" htmlFor="region-select">
        Your region
      </label>
      <select
        id="region-select"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        className="mt-2 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white"
      >
        <option value="" className="text-black">Select a region</option>
        {REGIONS.map((name) => (
          <option key={name} value={name} className="text-black">
            {name}
          </option>
        ))}
      </select>

      <div className="mt-5 text-sm font-medium text-white">Services you need <span className="text-mi-gray">(Price fixed, no negotiation)</span></div>
      <div className="mt-2 space-y-2">
        {SERVICES.map((name) => (
          <label
            key={name}
            className="flex cursor-pointer items-center gap-3 py-1 text-white"
          >
            <input
              type="checkbox"
              checked={chosen.includes(name)}
              onChange={() => toggleService(name)}
              className="h-4 w-4 accent-emerald-400"
            />
            <span className="flex flex-1 items-center justify-between gap-3">
              {name}
              <span className="font-semibold text-white">{prices[name]}</span>
            </span>
          </label>
        ))}
      </div>

      <div className="mt-5 text-sm font-medium text-white">Send me your request</div>
      <div className="mt-2">
        <button
          type="button"
          onClick={sendTelegram}
          className={buttonBase + " bg-emerald-500 !text-[#04140b]"}
        >
          <FaTelegramPlane />
          Unlock Now
        </button>
      </div>
      </div>
      )}
    </div>
  );
}