import { m } from "../lib/motion";
import { FaCheckCircle, FaShieldAlt, FaBolt, FaLock, FaInfinity, FaTag } from "react-icons/fa";
import systemDestroyed from "../assets/images/system-destroyed.webp";
import unlockSuccess from "../assets/images/unlock-success.webp";

const points = [
  {
    icon: FaCheckCircle,
    title: "Wait only once",
    text: "The first unlock needs a 3-day wait. From the second time onwards, you can relock and unlock unlimited times without waiting.",
  },
  {
    icon: FaShieldAlt,
    title: "Stability and safety",
    text: "The official method works with Xiaomi's servers, so the bricking risk is very low and your OTA updates keep working. Instant exploits bypass official security, which may affect stability.",
    compare: true,
  },
  {
    icon: FaLock,
    title: "Complete privacy",
    text: "The official method is self-service, and no one needs remote access to your PC. Instant unlock services often ask for remote desktop access, which exposes your PC to third parties.",
  },
  {
    icon: FaBolt,
    title: "Faster than instant exploits",
    text: "After the first unlock, every unlock using your bound Mi account takes under 3 minutes, while an exploit-based instant unlock takes around 15 minutes.",
  },
  {
    icon: FaInfinity,
    title: "Permanent unlock freedom",
    text: "Once your account is bound, you can relock and unlock unlimited times using the same Mi account that we will provide, with no waiting and no extra payment. Instant services are usually one-time, so you may need to pay again if the device relocks.",
  },
  {
    icon: FaTag,
    title: "Cheaper price",
    text: "Our official-method service starts at just $20, much cheaper than most instant exploit services, which cost around $80 to $120.",
  },
];

export default function Comparison() {
  return (
    <section id="how" className="relative py-16 sm:py-24">
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <m.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-extrabold text-center mb-12"
        >
          Official 3-Day vs. <span className="text-gradient-orange">Instant Unlock</span>
        </m.h2>

        <div className="space-y-6">
          {points.map((p) => (
            <m.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-strong rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-mi-orange/20 flex items-center justify-center">
                  <p.icon className="text-mi-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">{p.title}</h3>
                  <p className="mt-1 text-mi-gray leading-relaxed">{p.text}</p>
                </div>
              </div>

              {p.compare && (
                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-3">
                    <div className="mb-2 inline-block px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold">
                      Risky instant exploit
                    </div>
                    <img
                      src={systemDestroyed}
                      alt="Example of a system error that may happen after a risky instant exploit unlock"
                      className="w-full max-h-96 object-contain rounded-lg"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="mt-2 text-xs text-center text-mi-gray">
                      Example image: instant exploits may cause errors like this.
                    </div>
                  </div>

                  <div className="rounded-xl border border-green-500/40 bg-green-500/5 p-3">
                    <div className="mb-2 inline-block px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                      Official method
                    </div>
                    <img
                      src={unlockSuccess}
                      alt="Example of a successful unlock using the official Xiaomi method"
                      className="w-full max-h-96 object-contain rounded-lg"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="mt-2 text-xs text-center text-mi-gray">
                      Example image: unlocked successfully with the official method.
                    </div>
                  </div>
                </div>
              )}
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
} { m } from "../lib/motion";
import { FaCheckCircle, FaShieldAlt, FaBolt, FaLock, FaInfinity, FaTag } from "react-icons/fa";
import systemDestroyed from "../assets/images/system-destroyed.webp";
import unlockSuccess from "../assets/images/unlock-success.webp";

const points = [
  {
    icon: FaCheckCircle,
    title: "Wait only once",
    text: "The first unlock needs a 3-day wait. From the second time onwards, you can relock and unlock unlimited times without waiting.",
  },
  {
    icon: FaShieldAlt,
    title: "Stability and safety",
    text: "The official method works with Xiaomi's servers, so the bricking risk is very low and your OTA updates keep working. Instant exploits bypass official security, which may affect stability.",
    compare: true,
  },
  {
    icon: FaLock,
    title: "Complete privacy",
    text: "The official method is self-service, and no one needs remote access to your PC. Instant unlock services often ask for remote desktop access, which exposes your PC to third parties.",
  },
  {
    icon: FaBolt,
    title: "Faster than instant exploits",
    text: "After the first unlock, every unlock using your bound Mi account takes under 3 minutes, while an exploit-based instant unlock takes around 15 minutes.",
  },
  {
    icon: FaInfinity,
    title: "Permanent unlock freedom",
    text: "Once your account is bound, you can relock and unlock unlimited times using the same Mi account that we will provide, with no waiting and no extra payment. Instant services are usually one-time, so you may need to pay again if the device relocks.",
  },
  {
    icon: FaTag,
    title: "Cheaper price",
    text: "Our official-method service starts at just $20, much cheaper than most instant exploit services, which cost around $80 to $120.",
  },
];

export default function Comparison() {
  return (
    <section id="how" className="relative py-16 sm:py-24">
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <m.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-extrabold text-center mb-12"
        >
          Official 3-Day vs. <span className="text-gradient-orange">Instant Unlock</span>
        </m.h2>

        <div className="space-y-6">
          {points.map((p) => (
            <m.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-strong rounded-2xl p-5 sm:p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-mi-orange/20 flex items-center justify-center">
                  <p.icon className="text-mi-orange" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-white">{p.title}</h3>
                  <p className="mt-1 text-mi-gray leading-relaxed">{p.text}</p>
                </div>
              </div>

              {p.compare && (
                <div className="mt-5 grid sm:grid-cols-2 gap-4">
                  <div className="rounded-xl border border-red-500/40 bg-red-500/5 p-3">
                    <div className="mb-2 inline-block px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold">
                      Risky instant exploit
                    </div>
                    <img
                      src={systemDestroyed}
                      alt="Example of a system error that may happen after a risky instant exploit unlock"
                      className="w-full max-h-96 object-contain rounded-lg"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="mt-2 text-xs text-center text-mi-gray">
                      Example image: instant exploits may cause errors like this.
                    </div>
                  </div>

                  <div className="rounded-xl border border-green-500/40 bg-green-500/5 p-3">
                    <div className="mb-2 inline-block px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-semibold">
                      Official method
                    </div>
                    <img
                      src={unlockSuccess}
                      alt="Example of a successful unlock using the official Xiaomi method"
                      className="w-full max-h-96 object-contain rounded-lg"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="mt-2 text-xs text-center text-mi-gray">
                      Example image: unlocked successfully with the official method.
                    </div>
                  </div>
                </div>
              )}
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
}