import { weddingPhoto, dates, appaLetter } from "@/lib/content";
import { MemoryFrame } from "./memory-frame";
import { Eyebrow } from "./eyebrow";
import { SectionTitle } from "./section-title";

export function ChapterMarriage() {
  const emphasisStart = appaLetter.text.indexOf(appaLetter.emphasis);
  const beforeEmphasis = appaLetter.text.slice(0, emphasisStart);
  const afterEmphasis = appaLetter.text.slice(
    emphasisStart + appaLetter.emphasis.length
  );

  return (
    <section
      id="chapter1"
      className="relative z-[2] flex min-h-screen items-center border-t border-gold/12 px-[clamp(24px,8vw,120px)] py-[clamp(60px,10vh,120px)]"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-[clamp(40px,6vw,100px)] md:grid-cols-2">
        <div>
          <Eyebrow className="reveal">Chapter I · From Appa</Eyebrow>
          <SectionTitle className="reveal reveal-delay-1">
            My Greatest
            <br />
            Blessing
          </SectionTitle>
          <blockquote className="reveal reveal-delay-2 my-8 border-l-2 border-gold pl-8 font-serif text-[clamp(18px,2.4vw,28px)] leading-relaxed font-light italic text-cream">
            &ldquo;{beforeEmphasis}
            <em className="text-gold-light">{appaLetter.emphasis}</em>
            {afterEmphasis}&rdquo;
          </blockquote>
          <p className="reveal reveal-delay-3 font-sans text-[11px] font-extralight tracking-[0.4em] text-rose-light uppercase">
            — {appaLetter.signOff}
          </p>
          <span
            className="reveal reveal-delay-3 mt-6 block font-heading text-[clamp(60px,10vw,130px)] leading-none font-black text-transparent"
            style={{ WebkitTextStroke: "1px rgba(201,168,76,0.35)" }}
          >
            2004
          </span>
          <p className="reveal reveal-delay-3 mt-2 font-sans text-[11px] font-extralight tracking-[0.4em] text-muted-foreground uppercase">
            {dates.marriage} · The day he chose you
          </p>
        </div>

        <div className="reveal reveal-delay-2 hidden justify-center md:flex">
          <MemoryFrame
            src={weddingPhoto}
            alt="Amma and Appa together"
            aspect="3/4"
            date={dates.marriage}
            caption="Appa & Amma"
            rotate="-2deg"
            width="w-[min(100%,280px)] md:w-[300px]"
            interactive={false}
            sizes="(max-width: 768px) 80vw, 300px"
          />
        </div>
      </div>
    </section>
  );
}
