import { cn } from "@/lib/utils";

export function Eyebrow({ children, className, center }) {
  return (
    <p
      className={cn(
        "mb-6 flex items-center gap-4 font-sans text-[10px] font-extralight tracking-[0.55em] text-gold uppercase",
        center && "justify-center",
        className
      )}
    >
      <span className="h-px w-10 shrink-0 bg-gold" aria-hidden />
      {children}
    </p>
  );
}
