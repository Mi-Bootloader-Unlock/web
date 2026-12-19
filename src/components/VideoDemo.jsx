import { useState } from "react";

const VIDEO_ID = "VMribh2nb3Q";

export default function VideoDemo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="video" className="relative band">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="eyebrow">Watch</div>
        <h2 className="section-title mt-4">
          See an unlock <span className="grad-text">on video</span>
        </h2>
        <p className="mt-4 text-mi-gray">
          This is my own unlocking video, uploaded on my YouTube channel.
        </p>

        <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-[22px] border border-[#25252e] bg-black">
          {playing ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={"https://www.youtube-nocookie.com/embed/" + VIDEO_ID + "?autoplay=1&rel=0"}
              title="Bootloader unlock video"
              allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="Play the unlock video"
              className="group absolute inset-0 h-full w-full"
            >
              <img
                src={"https://i.ytimg.com/vi/" + VIDEO_ID + "/hqdefault.jpg"}
                alt="Bootloader unlock video"
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#09090c] sm:h-20 sm:w-20">
                  <svg viewBox="0 0 24 24" className="ml-1 h-7 w-7 sm:h-9 sm:w-9" fill="currentColor" aria-hidden="true">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
