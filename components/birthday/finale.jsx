"use client";

import { useEffect, useRef } from "react";
import { dates, wishVideo } from "@/lib/content";

export function Finale() {
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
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
      { threshold: 0.15 }
    );

    observer.observe(section);

    const video = videoRef.current;
    const videoWrap = document.getElementById("wish-video-wrap");
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!video) return;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.4 }
    );

    if (videoWrap) videoObserver.observe(videoWrap);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
      observer.disconnect();
      videoObserver.disconnect();
      runningRef.current = false;
    };
  }, []);

  return (
    <section
      id="finale"
      className="relative z-[2] overflow-hidden border-t border-gold/10"
    >
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 opacity-0 transition-opacity duration-1000"
        aria-hidden
      />

      {/* Screen 1 — Happy Birthday (100vh) */}
      <div className="relative flex h-screen flex-col items-center justify-center px-[clamp(24px,8vw,120px)] text-center">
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

        <p
          className="reveal reveal-delay-3 relative z-[2] mt-16 font-sans text-[9px] font-extralight tracking-[0.45em] text-muted-foreground uppercase"
        >
          Scroll for our surprise ↓
        </p>
      </div>

      {/* Screen 2 — Star video (after 100vh) */}
      <div className="relative flex min-h-screen flex-col items-center justify-center px-[clamp(20px,5vw,60px)] py-[clamp(60px,10vh,100px)] text-center">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(201,168,76,0.14)_0%,transparent_65%)]"
          aria-hidden
        />

        <p className="reveal relative z-[2] mb-4 font-sans text-[10px] tracking-[0.55em] text-gold uppercase">
          ✦ The Grand Finale ✦
        </p>
        <h3 className="reveal reveal-delay-1 relative z-[2] mb-3 font-heading text-[clamp(28px,5vw,52px)] italic text-cream">
          Our Wish For You
        </h3>
        <p className="reveal reveal-delay-2 relative z-[2] mb-12 max-w-md font-serif text-base font-light italic text-muted-foreground">
          From our hearts, straight to yours.
        </p>

        <div
          id="wish-video-wrap"
          className="reveal reveal-delay-2 relative z-[2] w-full max-w-4xl"
        >
          <div className="absolute -inset-4 rounded-sm bg-gold/10 blur-2xl" aria-hidden />
          <div className="absolute -inset-px animate-pulse-glow rounded-sm bg-gradient-to-br from-gold/40 via-rose-light/20 to-gold/30" aria-hidden />

          <div className="relative overflow-hidden bg-ink p-1 shadow-[0_0_80px_rgba(201,168,76,0.25)] ring-1 ring-gold/40">
            <div className="absolute top-2 left-2 z-10 h-6 w-6 border-t-2 border-l-2 border-gold/70" aria-hidden />
            <div className="absolute top-2 right-2 z-10 h-6 w-6 border-t-2 border-r-2 border-gold/70" aria-hidden />
            <div className="absolute bottom-2 left-2 z-10 h-6 w-6 border-b-2 border-l-2 border-gold/70" aria-hidden />
            <div className="absolute bottom-2 right-2 z-10 h-6 w-6 border-b-2 border-r-2 border-gold/70" aria-hidden />

            <video
              ref={videoRef}
              src={wishVideo}
              controls
              playsInline
              preload="metadata"
              className="relative z-[1] aspect-video w-full object-cover"
              aria-label="Birthday wish video for Amma"
            />
          </div>
        </div>

        <p className="reveal reveal-delay-3 relative z-[2] mt-14 max-w-xl font-serif text-[clamp(15px,2.2vw,22px)] leading-relaxed font-light italic text-cream/70">
          &ldquo;You are the beginning of every good thing we have ever
          known.&rdquo;
        </p>
        <p
          className="reveal relative z-[2] mt-10 font-sans text-[11px] font-extralight tracking-[0.5em] text-muted-foreground uppercase"
          style={{ transitionDelay: "0.5s" }}
        >
          Made with love by{" "}
          <span className="text-rose-light">Sathvika & Kavya</span> ·{" "}
          {dates.birthday}
        </p>
      </div>
    </section>
  );
}
