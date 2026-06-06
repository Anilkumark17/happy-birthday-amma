"use client";

import { useEffect } from "react";
import { sections } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SectionNav() {
  useEffect(() => {
    const dots = document.querySelectorAll(".nav-dot");
    const ids = sections.map((s) => s.id);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const i = ids.indexOf(entry.target.id);
            if (i >= 0) {
              dots.forEach((d) => d.classList.remove("active"));
              dots[i]?.classList.add("active");
            }
          }
        });
      },
      { threshold: 0.35 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed top-1/2 right-[clamp(12px,2.5vw,28px)] z-[100] hidden -translate-y-1/2 flex-col gap-3 md:flex"
      aria-label="Section navigation"
    >
      {sections.map((section) => (
        <button
          key={section.id}
          type="button"
          title={section.title}
          className={cn(
            "nav-dot h-1.5 w-1.5 cursor-pointer rounded-full bg-gold/25 transition-all duration-300",
            section.id === "hero" && "active scale-150 bg-gold"
          )}
          onClick={() =>
            document
              .getElementById(section.id)
              ?.scrollIntoView({ behavior: "smooth" })
          }
        />
      ))}
    </nav>
  );
}
