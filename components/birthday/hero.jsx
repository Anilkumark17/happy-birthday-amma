"use client";

import { dates } from "@/lib/content";
import { Badge } from "@/components/ui/badge";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative z-[2] flex h-screen flex-col items-center justify-center overflow-hidden text-center"
    >
      <div className="absolute inset-0 bg-ink">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(139,58,82,0.22)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,rgba(201,168,76,0.06)_0%,transparent_60%)]" />
      </div>

      <div
        className="pointer-events-none absolute font-heading text-[clamp(100px,20vw,220px)] leading-none font-black tracking-tight text-transparent select-none animate-breathe"
        style={{ WebkitTextStroke: "1px rgba(201,168,76,0.15)" }}
        aria-hidden
      >
        AMMA
      </div>

      <Badge
        variant="outline"
        className="relative z-[2] mb-8 border-gold/30 bg-ink/40 px-4 py-1 font-sans text-[clamp(9px,1.5vw,11px)] font-extralight tracking-[0.5em] text-gold uppercase backdrop-blur-sm opacity-0"
        style={{ animation: "fade-up 0.8s 2.8s ease forwards" }}
      >
        Born {dates.ammaBorn} · Wed {dates.marriage}
      </Badge>

      <h1
        className="relative z-[2] font-heading text-[clamp(38px,7vw,90px)] leading-[1.1] font-normal italic text-cream opacity-0"
        style={{ animation: "fade-up 1s 3s ease forwards" }}
      >
        To the woman who
        <br />
        <span className="text-gold">made us whole</span>
      </h1>

      <p
        className="relative z-[2] mt-6 max-w-xl font-serif text-[clamp(14px,2.2vw,22px)] font-light italic tracking-wide text-cream/70 opacity-0"
        style={{ animation: "fade-up 0.8s 3.5s ease forwards" }}
      >
        From the day she said yes — to the day she became everything
      </p>

      <div
        className="relative z-[2] mx-auto mt-12 h-20 w-px bg-gradient-to-b from-gold to-transparent opacity-0"
        style={{ animation: "fade-up 0.8s 4s ease forwards" }}
        aria-hidden
      />

      <p
        className="relative z-[2] mt-4 font-sans text-[9px] font-extralight tracking-[0.4em] text-muted-foreground uppercase opacity-0"
        style={{ animation: "fade-up 0.8s 4.2s ease forwards" }}
      >
        Scroll to begin
      </p>
    </section>
  );
}
