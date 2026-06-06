import Image from "next/image";
import { cn } from "@/lib/utils";

const aspectMap = {
  "3/4": "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
  "2/3": "aspect-[2/3]",
  "16/10": "aspect-[16/10]",
  "3/2": "aspect-[3/2]",
  "16/9": "aspect-video",
};

export function MemoryFrame({
  src,
  alt,
  aspect = "3/4",
  caption,
  date,
  rotate = "0deg",
  width,
  className,
  onClick,
  sizes = "(max-width: 768px) 80vw, 400px",
  interactive = true,
}) {
  return (
    <figure
      className={cn(
        "group shrink-0",
        width,
        interactive && "cursor-pointer",
        className
      )}
      style={{ transform: `rotate(${rotate})` }}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-cursor-hover={interactive ? true : undefined}
    >
      <div className="bg-cream/[0.04] p-2 pb-5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] ring-1 ring-gold/20 transition-all duration-500 group-hover:shadow-[0_12px_48px_rgba(201,168,76,0.15)] group-hover:ring-gold/40">
        <div
          className={cn(
            "relative w-full overflow-hidden bg-ink",
            aspectMap[aspect] ?? "aspect-[3/4]"
          )}
        >
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover"
            sizes={sizes}
          />
        </div>
        {(caption || date) && (
          <figcaption className="mt-3 px-1 text-center">
            {date && (
              <p className="font-sans text-[9px] tracking-[0.35em] text-gold uppercase">
                {date}
              </p>
            )}
            {caption && (
              <p className="mt-1 font-heading text-sm leading-snug italic text-cream/90">
                {caption}
              </p>
            )}
          </figcaption>
        )}
      </div>
    </figure>
  );
}
