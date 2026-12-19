import { FaCheck } from "react-icons/fa";

const features = [
  { title: "Instant unlock", desc: "I unlock your bootloader instantly, usually in 15 to 25 minutes." },
  { title: "Back up first", desc: "Unlocking erases your data and carries some risk, so back up your phone before you start." },
  { title: "Price", desc: "Bootloader unlock starts at $12 (India ROM $12, Global ROM $22). The price is shown above before you message me." },
  { title: "Check your model", desc: "Not every phone can be unlocked. Ask me before you pay." },
  { title: "Live Support, 6:30 AM – 8:30 PM CET", desc: "If you get stuck, message me on Telegram. I reply from 6:30 AM to 8:30 PM Central European Time." },
  { title: "Unlock again", desc: "If your phone gets relocked, message me and I can unlock it again. Each unlock is paid separately." },
];

export default function Features() {
  return (
    <section id="features" className="relative band overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="eyebrow">Know before you pay</div>
        <h2 className="section-title mt-4">
          Read this <span className="grad-text">before you pay</span>
        </h2>
        <p className="mt-4 text-mi-gray">Please read this before you pay.</p>

        <div className="mt-10 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="card-new flex gap-4 p-6">
              <span className="check-dot shrink-0 mt-0.5 !w-8 !h-8" aria-hidden="true"><FaCheck size={12} /></span>
              <div>
                <h3 className="font-bold text-xl text-white">{f.title}</h3>
                <p className="mt-2 text-mi-gray leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
