"use client";

import { useEffect, useRef } from "react";

export function Particles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let pw, ph;
    const parts = [];

    const resize = () => {
      pw = canvas.width = window.innerWidth;
      ph = canvas.height = window.innerHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    for (let i = 0; i < 70; i++) {
      parts.push({
        x: Math.random() * 1600,
        y: Math.random() * 900,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        o: Math.random() * 0.5 + 0.1,
      });
    }

    let frame;
    const draw = () => {
      ctx.clearRect(0, 0, pw, ph);
      parts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x % pw, p.y % ph, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201, 168, 76, ${p.o})`;
        ctx.fill();
        p.x += p.vx;
        p.y += p.vy;
      });
      frame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[1] opacity-50"
      aria-hidden
    />
  );
}
