import { floatingWords } from "@/lib/content";
import { Eyebrow } from "./eyebrow";
import { SectionTitle } from "./section-title";

export function ChapterWords() {
  return (
    <section
      id="chapter4"
      className="relative z-[2] flex min-h-[70vh] flex-col items-center justify-center overflow-hidden border-t border-gold/10 px-[clamp(24px,8vw,120px)] py-[clamp(60px,10vh,120px)] text-center"
    >
      <Eyebrow center className="reveal justify-center">
        Chapter IV
      </Eyebrow>
      <SectionTitle className="reveal reveal-delay-1">
        What She
        <br />
        Means to Us
      </SectionTitle>

      <div
        className="relative mx-auto mt-12 h-[clamp(280px,40vw,420px)] w-full max-w-2xl"
        aria-label="Words that describe her: Strength, Warmth, Laughter, Home, Magic, Sacrifice, Forever, Grace, Our World, Patience, Light, Love"
      >
        {floatingWords.map((w, i) => (
          <span
            key={w.text}
            className="cloud-word"
            style={{
              left: `${w.x}%`,
              top: `${w.y}%`,
              fontSize: `${w.size}px`,
              "--rot": `${w.rot}deg`,
              "--op": w.op,
              animationDuration: `${w.dur}s`,
              animationDelay: `${i * 0.4}s`,
              animationIterationCount: "infinite",
            }}
          >
            {w.text}
          </span>
        ))}
      </div>
    </section>
  );
}
