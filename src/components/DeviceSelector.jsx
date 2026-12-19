import { useState, useEffect, useRef } from "react";
import { FaTelegramPlane } from "react-icons/fa";

const TELEGRAM_USER = "Papi1232";

const SERVICES = ["Bootloader Unlock", "Custom ROM", "Root"];

const REGIONS = [
  "Global", "China", "India", "EEA (Europe)", "Indonesia", "Russia",
  "Taiwan", "Other / Not sure",
];

const MODELS = {
  "Xiaomi": [
    "Xiaomi 18 Pro Max", "Xiaomi 18 Pro", "Xiaomi 18", "Xiaomi 17T Pro", "Xiaomi 17T", "Xiaomi 17 Ultra",
    "Xiaomi 17", "Xiaomi 15T Pro", "Xiaomi 15T", "Xiaomi 15 Ultra", "Xiaomi 15", "Xiaomi 14T Pro",
    "Xiaomi 14T", "Xiaomi 14 Ultra", "Xiaomi 14", "Xiaomi 13T Pro", "Xiaomi 13T", "Xiaomi 13 Ultra",
    "Xiaomi 13 Pro", "Xiaomi 13", "Xiaomi 12T Pro", "Xiaomi 12T", "Xiaomi 12 Pro", "Xiaomi 12",
    "Xiaomi 11T Pro", "Xiaomi 11T", "Mi 11 Ultra", "Mi 10T Pro", "Mi 10T", "Mi 10", "Mi 9T", "Xiaomi 14 Civi",
    "Xiaomi 13 Lite", "Xiaomi 12 Lite", "Xiaomi 12X", "Xiaomi 12S Ultra", "Xiaomi 11 Lite 5G NE",
    "Xiaomi 11i", "Mi 11 Lite", "Mi 11 Lite 5G", "Mi 11X Pro", "Mi 11X", "Mi 11", "Mi 10i", "Mi 10T Lite",
    "Mi 10 Lite", "Mi 10 Pro", "Mi Note 10 Lite", "Mi Note 10", "Mi 9T Pro", "Mi 9 SE", "Mi 9 Lite", "Mi 9",
    "Mi 8 Pro", "Mi 8 Lite", "Mi 8 SE", "Mi 8", "Mi 6X", "Mi 6", "Mi 5X", "Mi 5", "Mi Mix 3", "Mi Mix 2S",
    "Mi Mix 2", "Mi Max 3", "Mi Max 2", "Mi A3", "Mi A2 Lite", "Mi A2", "Mi A1", "Xiaomi 15S Pro",
    "Xiaomi 12S Pro", "Xiaomi 12S", "Xiaomi 11 Lite NE", "Mi 11 Pro", "Mi 10S", "Mi 10 Ultra",
    "Mi 10 Youth 5G", "Mi CC9 Pro", "Mi CC9", "Mi 9 Pro 5G", "Mi 9 Explorer", "Mi Mix 4", "Mi Mix Alpha",
    "Mi Mix Fold", "Mi Mix 3 5G", "Mi Mix", "Mi Note 3", "Mi Note 2", "Mi Note", "Mi Max", "Mi 4i", "Mi 4C",
    "Mi 4S", "Mi 4", "Mi 3", "Mi 2", "Mi Play", "Mi 11T Pro",
  ],
  "Redmi Note": [
    "Redmi Note 15 Pro+ 5G", "Redmi Note 15 Pro 5G", "Redmi Note 15 Pro", "Redmi Note 15 5G", "Redmi Note 15",
    "Redmi Note 14 Pro+ 5G", "Redmi Note 14 Pro 5G", "Redmi Note 14 5G", "Redmi Note 13 Pro+ 5G",
    "Redmi Note 13 Pro 5G", "Redmi Note 13 Pro 4G", "Redmi Note 13 5G", "Redmi Note 13 4G",
    "Redmi Note 12 Pro+ 5G", "Redmi Note 12 Pro 5G", "Redmi Note 12 Pro 4G", "Redmi Note 12 5G",
    "Redmi Note 12 4G", "Redmi Note 11 Pro+ 5G", "Redmi Note 11 Pro 5G", "Redmi Note 11 Pro 4G",
    "Redmi Note 11S", "Redmi Note 11", "Redmi Note 10 Pro Max", "Redmi Note 10 Pro", "Redmi Note 10S",
    "Redmi Note 10", "Redmi Note 9 Pro", "Redmi Note 9S", "Redmi Note 9", "Redmi Note 8 Pro", "Redmi Note 8",
    "Redmi Note 12 Turbo", "Redmi Note 12T Pro", "Redmi Note 12R", "Redmi Note 12S", "Redmi Note 11T 5G",
    "Redmi Note 11E Pro", "Redmi Note 11E", "Redmi Note 11 Pro+", "Redmi Note 10T 5G", "Redmi Note 10 5G",
    "Redmi Note 10 Lite", "Redmi Note 9T", "Redmi Note 9 Pro Max", "Redmi Note 8T", "Redmi Note 8 2021",
    "Redmi Note 7 Pro", "Redmi Note 7S", "Redmi Note 7", "Redmi Note 6 Pro", "Redmi Note 5 Pro",
    "Redmi Note 5", "Redmi Note 4", "Redmi Note 3", "Redmi Note 14 Pro+", "Redmi Note 14 Pro",
    "Redmi Note 14 Pro 4G", "Redmi Note 14 4G", "Redmi Note 14S", "Redmi Note 13 Pro+", "Redmi Note 13R",
    "Redmi Note 13T Pro", "Redmi Note 12 Discovery", "Redmi Note 12R Pro", "Redmi Note 12 Pro+ Explorer",
    "Redmi Note 11T Pro+", "Redmi Note 11T Pro", "Redmi Note 11S 5G", "Redmi Note 11R", "Redmi Note 11SE",
    "Redmi Note 10 JE", "Redmi Note 9 5G", "Redmi Note 9 4G", "Redmi Note 5A", "Redmi Note 5A Prime",
    "Redmi Note 4X", "Redmi Note 2", "Redmi Note",
  ],
  "Redmi": [
    "Redmi 17C", "Redmi 15C 5G", "Redmi 15C", "Redmi 15 5G", "Redmi 15", "Redmi 14C", "Redmi 13C", "Redmi 13",
    "Redmi 12", "Redmi 12C", "Redmi 10", "Redmi 10C", "Redmi 10 Prime", "Redmi 9T", "Redmi 9", "Redmi 9A",
    "Redmi 9C", "Redmi A3", "Redmi A2", "Redmi A1", "Redmi A5", "Redmi A4 5G", "Redmi 13 5G", "Redmi 12 5G",
    "Redmi 11 Prime", "Redmi 10 Power", "Redmi 10A", "Redmi 10 2022", "Redmi 9 Power", "Redmi 9i",
    "Redmi 9 Prime", "Redmi 8A Dual", "Redmi 8A", "Redmi 8", "Redmi 7A", "Redmi 7", "Redmi 6 Pro", "Redmi 6A",
    "Redmi 6", "Redmi 5A", "Redmi 5 Plus", "Redmi 5", "Redmi 4A", "Redmi 4", "Redmi Y3", "Redmi Y2",
    "Redmi Y1", "Redmi S2", "Redmi Go", "Redmi 15 4G", "Redmi 14C 5G", "Redmi 14R 5G", "Redmi 13R 5G",
    "Redmi 13 4G", "Redmi 12 4G", "Redmi 11 Prime 5G", "Redmi 10 5G", "Redmi 10 Prime+ 5G", "Redmi 9 Activ",
    "Redmi A5 5G", "Redmi A3x", "Redmi A2+", "Redmi A1+", "Redmi 3S Prime", "Redmi 3S", "Redmi 3X", "Redmi 3",
    "Redmi 2 Prime", "Redmi 2", "Redmi 1S", "Redmi Pro", "Redmi Y1 Lite",
  ],
  "China models": [
    "Redmi K100 Pro Max", "Redmi K100 Pro", "Redmi K90 Ultra", "Redmi K90 Pro Max", "Redmi K90",
    "Redmi Turbo 5 Max", "Redmi Turbo 5", "Redmi Turbo 4 Pro", "Redmi Turbo 4", "Redmi Turbo 3",
    "Redmi K80 Ultra", "Redmi K80 Pro", "Redmi K80", "Redmi K70 Ultra", "Redmi K70 Pro", "Redmi K70",
    "Redmi K70E", "Redmi K60 Ultra", "Redmi K60 Pro", "Redmi K60", "Redmi K60E", "Xiaomi 17 Pro Max",
    "Xiaomi 17 Pro", "Xiaomi 15 Pro", "Xiaomi 14 Pro", "Xiaomi Civi 5 Pro", "Xiaomi Civi 4 Pro",
    "Xiaomi Civi 3", "Xiaomi Civi 2", "Xiaomi Mix Flip", "Xiaomi Mix Fold 4", "Xiaomi Mix Fold 3",
    "Redmi K50 Ultra", "Redmi K50 Pro", "Redmi K50 Gaming", "Redmi K50", "Redmi K40S", "Redmi K40 Pro+",
    "Redmi K40 Pro", "Redmi K40 Gaming", "Redmi K40", "Redmi K30S Ultra", "Redmi K30 Pro", "Redmi K30i",
    "Redmi K30", "Redmi K20 Pro", "Redmi K20", "Redmi Note 12 Pro Speed", "Redmi 12R", "Redmi Note 13R Pro",
    "Redmi K50i", "Redmi K30 Ultra", "Redmi K30 Pro Zoom", "Redmi K30 Racing", "Redmi Note 13 Pro+ Fantasy",
    "Xiaomi Civi 1S", "Xiaomi Civi", "Xiaomi Mix Fold 2", "Xiaomi Mix Fold", "Xiaomi Mix 4",
  ],
  "Xiaomi Pad": [
    "Xiaomi Pad 8 Pro", "Xiaomi Pad 8", "Xiaomi Pad 7 Ultra", "Xiaomi Pad 7 Pro", "Xiaomi Pad 7",
    "Xiaomi Pad 6S Pro", "Xiaomi Pad 6 Max", "Xiaomi Pad 6 Pro", "Xiaomi Pad 6", "Xiaomi Pad 5 Pro",
    "Xiaomi Pad 5", "Redmi Pad 2 Pro", "Redmi Pad 2", "Redmi Pad Pro", "Redmi Pad SE", "Redmi Pad",
    "Poco Pad X1", "Poco Pad M1", "Poco Pad", "Mi Pad 4 Plus", "Mi Pad 4", "Mi Pad 3", "Mi Pad 2",
    "Xiaomi Pad 6 Max 14", "Xiaomi Pad 5 Pro 12.4", "Xiaomi Pad 5 Pro 5G", "Redmi Pad 2 9.7",
    "Redmi Pad SE 8.7", "Redmi Pad Pro 5G", "Xiaomi Pad 7S Pro", "Mi Pad",
  ],
  "Poco": [
    "Poco F9 Ultra", "Poco F9 Pro", "Poco F8 Ultra", "Poco F8 Pro", "Poco F7 Pro", "Poco F7", "Poco F6 Pro",
    "Poco F6", "Poco F5 Pro", "Poco F5", "Poco F4", "Poco F3", "Poco X8 Pro Max", "Poco X8 Pro",
    "Poco X7 Pro", "Poco X7", "Poco X6 Pro", "Poco X6", "Poco X6 Neo", "Poco X5 Pro", "Poco X5",
    "Poco X4 Pro 5G", "Poco X3 Pro", "Poco X3", "Poco M8 Pro", "Poco M8", "Poco M7 Pro", "Poco M7",
    "Poco M6 Pro", "Poco M6", "Poco M5", "Poco M4 Pro", "Poco C85", "Poco C75", "Poco C65", "Poco C61",
    "Poco C55", "Poco C51", "Poco F3 GT", "Poco F4 GT", "Poco F2 Pro", "Poco F1", "Poco X4 GT", "Poco X3 GT",
    "Poco X3 NFC", "Poco X2", "Poco M5s", "Poco M4 5G", "Poco M4 Pro 4G", "Poco M3 Pro 5G", "Poco M3",
    "Poco M2 Pro", "Poco M2 Reloaded", "Poco M2", "Poco C40", "Poco C31", "Poco C3", "Poco F7 Ultra",
    "Poco F6 Deluxe", "Pocophone F1", "Poco M7 Plus", "Poco M6 Plus 5G", "Poco M4 Pro 5G", "Poco M4",
    "Poco C71", "Poco C50",
  ],
};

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

  const message =
    "Hello, I need help with my Xiaomi phone.\n" +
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

  const buttonBase = "btn-pill w-full";

  return (
    <div id="order" className="mx-auto max-w-xl scroll-mt-4 text-left">
      <h2 className="section-title !text-3xl sm:!text-4xl">What do you need?</h2>

      <div className="mt-3 space-y-2">
        <label className="flex cursor-pointer items-start gap-3 py-1 text-white">
          <input
            type="radio"
            name="order-mode"
            checked={mode === "service"}
            onChange={() => setMode("service")}
            className="mt-1 h-4 w-4 accent-[#8ea2ff]"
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
            className="mt-1 h-4 w-4 accent-[#8ea2ff]"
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
              className={buttonBase}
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
          className="flex w-full items-center justify-between gap-3 rounded-2xl border border-[#25252e] bg-mi-dark-2 px-4 py-3.5 text-left text-white"
        >
          <span className={model ? "" : "text-mi-gray"}>
            {model === "other" ? "Other (type your model)" : model || "Select a model"}
          </span>
          <span aria-hidden="true" className="text-mi-gray">&#9662;</span>
        </button>

        {open && (
          <div className="absolute left-0 right-0 z-20 mt-2 rounded-2xl border border-[#25252e] bg-mi-dark-3 p-2 shadow-xl">
            <input
              id="model-search"
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search your model"
              className="w-full rounded-xl border border-[#25252e] bg-mi-dark-2 px-3 py-2.5 text-white placeholder:text-mi-gray"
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
          className="mt-3 w-full rounded-2xl border border-[#25252e] bg-mi-dark-2 px-4 py-3.5 text-white placeholder:text-mi-gray"
        />
      )}

      <label className="mt-5 block text-sm font-medium text-white" htmlFor="region-select">
        Your region
      </label>
      <select
        id="region-select"
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        className="mt-2 w-full rounded-2xl border border-[#25252e] bg-mi-dark-2 px-4 py-3.5 text-white"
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
              className="h-4 w-4 accent-[#8ea2ff]"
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
          className={buttonBase}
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