import { daughtersLetter, dates } from "@/lib/content";
import { Eyebrow } from "./eyebrow";
import { SectionTitle } from "./section-title";

export function ChapterLetter() {
  return (
    <section
      id="chapter5"
      className="relative z-[2] mx-auto max-w-2xl border-t border-gold/10 px-[clamp(24px,8vw,120px)] py-[clamp(60px,10vh,120px)]"
    >
      <div className="mb-10 text-center">
        <Eyebrow center className="reveal justify-center">
          Chapter V · From your daughters
        </Eyebrow>
        <SectionTitle className="reveal reveal-delay-1">
          A Letter
          <br />
          to Amma
        </SectionTitle>
      </div>

      <div className="reveal reveal-delay-1 relative border border-gold/20 bg-[#faf6ee]/[0.03] px-[clamp(28px,5vw,48px)] py-[clamp(32px,5vw,52px)] shadow-[0_4px_40px_rgba(0,0,0,0.3)]">
        <p className="mb-8 font-sans text-[10px] tracking-[0.35em] text-muted-foreground uppercase">
          {dates.birthday}
        </p>

        <div className="space-y-5 font-serif text-[clamp(15px,1.9vw,19px)] leading-[1.85] text-cream/90">
          {daughtersLetter.lines.map((line, i) => (
            <p
              key={line}
              className={
                i === 0
                  ? "text-gold-light"
                  : i === daughtersLetter.lines.length - 1
                    ? "text-rose-light italic"
                    : ""
              }
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mt-10 border-t border-gold/15 pt-6">
          <p className="font-serif text-[clamp(15px,1.9vw,19px)] italic text-cream/80">
            With love,
          </p>
          <p className="mt-2 font-heading text-lg italic text-rose-light">
            {daughtersLetter.signOff}
          </p>
        </div>
      </div>
    </section>
  );
}
