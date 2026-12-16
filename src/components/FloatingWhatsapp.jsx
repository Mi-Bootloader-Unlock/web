import { WHATSAPP_URL } from "../data/contact";

export default function FloatingWhatsapp() {
  return (
    <div className="sticky-bar fixed bottom-0 inset-x-0 z-40">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <div className="min-w-0">
          <div className="text-xl font-bold leading-tight">MiUnlock</div>
          <div className="text-mi-gray leading-tight">Message me on Telegram</div>
        </div>
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-grad shrink-0 px-8 py-3.5 text-lg"
        >
          Unlock Now
        </a>
      </div>
    </div>
  );
}
