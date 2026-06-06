"use client";

import { useEffect, useRef } from "react";
import { dates } from "@/lib/content";

export function Finale() {
  const canvasRef = useRef(null);
  const runningRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = document.getElementById("finale");
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    let cw, ch;
    let pieces = [];
    let frame;

    const colors = [
      "#C9A84C",
      "#E8D5A3",
      "#8B3A52",
      "#C4748A",
      "#FAF6EE",
      "#D4AF7A",
    ];

    const resize = () => {
      cw = canvas.width = window.innerWidth;
      ch = canvas.height = window.innerHeight;
    };

    const makeConfetti = () => {
      pieces = [];
      for (let i = 0; i < 120; i++) {
        pieces.push({
          x: Math.random() * cw,
          y: -10 - Math.random() * 200,
          w: Math.random() * 8 + 3,
          h: Math.random() * 12 + 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          vx: (Math.random() - 0.5) * 1.5,
          vy: Math.random() * 2 + 1,
          rot: Math.random() * 360,
          vr: (Math.random() - 0.5) * 4,
          op: 1,
        });
      }
    };

    const draw = () => {
      if (!runningRef.current) return;
      ctx.clearRect(0, 0, cw, ch);
      pieces.forEach((p) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = p.op;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > ch + 10) {
          p.y = -10;
          p.x = Math.random() * cw;
          p.op = 1;
        }
      });
      frame = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !runningRef.current) {
            runningRef.current = true;
            canvas.style.opacity = "1";
            makeConfetti();
            draw();
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(section);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
      observer.disconnect();
      runningRef.current = false;
    };
  }, []);

  return (
    <section
      id="finale"
      className="relative z-[2] flex min-h-screen flex-col items-center justify-center overflow-hidden border-t border-gold/10 px-[clamp(24px,8vw,120px)] py-[clamp(60px,10vh,120px)] text-center"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-1000"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-0 animate-pulse-glow bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(201,168,76,0.08)_0%,transparent_70%)]"
        aria-hidden
      />

      <p className="reveal relative z-[2] font-heading text-[clamp(14px,2.5vw,22px)] tracking-[0.15em] text-rose-light">
        {dates.ammaBorn} · Born to be our universe
      </p>
      <h2 className="reveal reveal-delay-1 relative z-[2] font-heading text-[clamp(42px,10vw,130px)] leading-none font-black italic text-gold">
        Happy
        <br />
        Birthday
      </h2>
      <p className="reveal reveal-delay-2 relative z-[2] mt-4 font-heading text-[clamp(14px,2.5vw,22px)] tracking-[0.15em] text-rose-light">
        Amma ♥
      </p>
      <p className="reveal reveal-delay-3 relative z-[2] mt-8 max-w-xl font-serif text-[clamp(15px,2.2vw,22px)] leading-relaxed font-light italic text-cream/70">
        &ldquo;You are the beginning of every good thing we have ever
        known.&rdquo;
      </p>
      <p
        className="reveal relative z-[2] mt-12 font-sans text-[11px] font-extralight tracking-[0.5em] text-muted-foreground uppercase"
        style={{ transitionDelay: "0.6s" }}
      >
        Made with love by{" "}
        <span className="text-rose-light">Sathvika & Kavya</span> · {dates.birthday}
      </p>
    </section>
  );
}
