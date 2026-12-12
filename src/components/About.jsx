export default function About() {
  return (
    <section id="about-service" className="py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-mi-gray">
        <h2 className="text-2xl font-bold text-white">Xiaomi, Redmi and Poco bootloader unlock</h2>
        <p className="mt-4">
          MiUnlock helps you unlock the bootloader on Xiaomi, Redmi and Poco phones. You can choose
          instant unlock or the official method with Xiaomi's <a className="text-[#4ea1ff] underline underline-offset-4" href="https://en.miui.com/unlock/download_en.html" target="_blank" rel="noopener noreferrer">Mi Unlock Tool</a>. The official method
          has a 3-day wait on the first unlock.
        </p>

        <h3 className="mt-8 text-lg font-bold text-white">MIUI and HyperOS phones</h3>
        <p className="mt-2">
          Unlock support on MIUI and HyperOS depends on your model, region and software version.
          Send these details before you pay. China models are priced separately.
        </p>

        <h3 className="mt-8 text-lg font-bold text-white">Custom ROM and root</h3>
        <p className="mt-2">
          After the bootloader is unlocked, you can install a custom ROM or root your phone.
          Unlocking erases your data, so back up your phone first.
        </p>

        <ul className="mt-8 list-disc space-y-1 pl-5">
          <li><a className="underline" href="/services/bootloader-unlock/">Bootloader unlock price and time</a></li>
          <li><a className="underline" href="/services/custom-rom/">Xiaomi custom ROM service</a></li>
          <li><a className="underline" href="/services/root/">Xiaomi root service</a></li>
          <li><a className="underline" href="/supported-models/">Xiaomi, Redmi and Poco phone models</a></li>
        </ul>
      </div>
    </section>
  );
}
