import { cn } from "@/lib/utils";

export function SectionTitle({ children, className }) {
  return (
    <h2
      className={cn(
        "mb-6 font-heading text-[clamp(28px,5vw,64px)] leading-[1.15] font-normal italic text-cream",
        className
      )}
    >
      {children}
    </h2>
  );
}
