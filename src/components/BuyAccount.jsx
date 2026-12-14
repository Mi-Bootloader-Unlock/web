import { FaTelegramPlane, FaEnvelope } from "react-icons/fa";

const EMAIL = "nathchandratap595@gmail.com";
const TELEGRAM_USER = "Papi1232";
const MESSAGE =
  "Hello, I want to buy a Permission Granted Account ($12). Please share the details.";

export default function BuyAccount() {
  const sendTelegram = () => {
    window.open(
      "https://t.me/" + TELEGRAM_USER + "?text=" + encodeURIComponent(MESSAGE),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const sendEmail = () => {
    window.location.href =
      "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent("Buy Permission Granted Account") +
      "&body=" + encodeURIComponent(MESSAGE);
  };

  const buttonBase =
    "flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-semibold text-white transition";

  return (
    <div id="buy-account" className="mx-auto mt-14 max-w-xl scroll-mt-4 text-left">
      <h2 className="text-2xl font-bold">Buy a Permission Granted Account</h2>
      <p className="mt-1 text-sm text-mi-gray">
        Only want the account? Buy it directly. No guidance included, just the account.
      </p>

      <div className="mt-4 flex items-baseline justify-between gap-3">
        <span className="text-white">Permission Granted Account</span>
        <span className="font-semibold text-white">$12</span>
      </div>
      <p className="mt-1 text-sm text-mi-gray">Price fixed, no negotiation.</p>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={sendTelegram}
          className={buttonBase + " bg-sky-500"}
        >
          <FaTelegramPlane />
          Buy on Telegram
        </button>
        <button
          type="button"
          onClick={sendEmail}
          className={buttonBase + " bg-mi-orange"}
        >
          <FaEnvelope />
          Buy by Email
        </button>
      </div>
    </div>
  );
}
