"use client";

import { useState } from "react";
import { memoryWall } from "@/lib/content";
import { MemoryFrame } from "./memory-frame";
import { Eyebrow } from "./eyebrow";
import { SectionTitle } from "./section-title";
import { FramedImage } from "./framed-image";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";

export function MemoryWall() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section
      id="gallery"
      className="relative z-[2] border-t border-gold/10 px-[clamp(20px,5vw,80px)] py-[clamp(80px,12vh,140px)]"
    >
      <div className="text-center">
        <Eyebrow center className="reveal justify-center">
          Interlude
        </Eyebrow>
        <SectionTitle className="reveal reveal-delay-1">
          A Wall of
          <br />
          Memories
        </SectionTitle>
        <p className="reveal reveal-delay-2 mx-auto max-w-lg font-serif text-[clamp(14px,1.8vw,18px)] font-light italic text-muted-foreground">
          Hung with love — each frame shaped to the moment it holds.
        </p>
      </div>

      <div className="reveal reveal-delay-1 relative mx-auto mt-16 max-w-5xl">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg,transparent,transparent 48px,#C9A84C 48px,#C9A84C 49px),repeating-linear-gradient(0deg,transparent,transparent 48px,#C9A84C 48px,#C9A84C 49px)",
          }}
          aria-hidden
        />

        <div className="flex flex-wrap items-start justify-center gap-x-6 gap-y-10 md:gap-x-10 md:gap-y-14">
          {memoryWall.map((photo, i) => (
            <MemoryFrame
              key={photo.id}
              src={photo.src}
              alt={photo.caption}
              aspect={photo.aspect}
              caption={photo.caption}
              date={photo.date}
              rotate={photo.rotate}
              width={photo.width}
              className={cn(
                "reveal",
                i % 4 === 1 && "reveal-delay-1",
                i % 4 === 2 && "reveal-delay-2",
                i % 4 === 3 && "reveal-delay-3",
                photo.offset
              )}
              onClick={() => setLightbox(photo)}
            />
          ))}
        </div>
      </div>

      <Dialog open={!!lightbox} onOpenChange={() => setLightbox(null)}>
        <DialogContent
          className="max-w-3xl border-gold/20 bg-ink p-0 ring-gold/10"
          showCloseButton
        >
          <DialogTitle className="sr-only">
            {lightbox?.caption ?? "Memory"}
          </DialogTitle>
          {lightbox && (
            <div>
              <div
                className="relative mx-auto w-full max-w-sm bg-ink p-3"
                style={{ aspectRatio: lightbox.aspect.replace("/", " / ") }}
              >
                <FramedImage
                  src={lightbox.src}
                  alt={lightbox.caption}
                  fit="cover"
                  sizes="(max-width: 768px) 90vw, 480px"
                />
              </div>
              <div className="border-t border-gold/15 p-6 text-center">
                <p className="font-sans text-[10px] tracking-[0.4em] text-gold uppercase">
                  {lightbox.date}
                </p>
                <p className="mt-2 font-heading text-xl italic text-gold-light">
                  {lightbox.caption}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
