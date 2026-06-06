"use client";

import { useEffect, useState } from "react";

export function Preloader() {
  const [fade, setFade] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFade(true), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[10000] flex flex-col items-center justify-center gap-6 bg-ink transition-opacity duration-[1200ms] ${
        fade ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="h-px w-0 animate-preline bg-gold" />
      <p
        className="font-heading text-[clamp(12px,2vw,14px)] tracking-[0.5em] text-gold-light uppercase opacity-0"
        style={{ animation: "fade-up 0.8s 1.2s ease forwards" }}
      >
        A tribute · with love
      </p>
    </div>
  );
}
