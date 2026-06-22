"use client";

import { useRef, useState } from "react";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    if (!videoRef.current) return;

    const newMuted = !muted;

    videoRef.current.muted = newMuted;
    setMuted(newMuted);
  };

  return (
    <section className="flex justify-center pt-34">
      <div className="relative w-[88%] overflow-hidden rounded-[28px] shadow-lg">

        <video
          ref={videoRef}
          className="w-full h-auto object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src="/videos/Intro.mp4" type="video/mp4" />
        </video>

        <button
          onClick={toggleMute}
          className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md"
        >
          {muted ? "M" : "U"}
        </button>

      </div>
    </section>
  );
}