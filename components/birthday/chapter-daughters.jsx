import { daughters, familyPhotoMain } from "@/lib/content";
import { MemoryFrame } from "./memory-frame";
import { Eyebrow } from "./eyebrow";
import { SectionTitle } from "./section-title";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function ChapterDaughters() {
  return (
    <section
      id="chapter3"
      className="relative z-[2] border-t border-gold/10 px-[clamp(24px,8vw,120px)] py-[clamp(60px,10vh,120px)] text-center"
    >
      <Eyebrow center className="reveal justify-center">
        Chapter III
      </Eyebrow>
      <SectionTitle className="reveal reveal-delay-1">
        Her Greatest
        <br />
        Story
      </SectionTitle>
      <p className="reveal reveal-delay-2 mx-auto max-w-lg font-serif text-[clamp(14px,1.8vw,18px)] font-light italic text-muted-foreground">
        Sathvika & Kavya — shaped by the same quiet magic.
      </p>

      <div className="reveal reveal-delay-1 mt-12 flex justify-center">
        <MemoryFrame
          src={familyPhotoMain.src}
          alt="Family — Amma, Appa, Sathvika, and Kavya"
          aspect={familyPhotoMain.aspect}
          caption={familyPhotoMain.caption}
          date={familyPhotoMain.date}
          rotate="0.5deg"
          width={familyPhotoMain.width}
          interactive={false}
          sizes="(max-width: 768px) 90vw, 540px"
        />
      </div>

      <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-[clamp(24px,4vw,60px)] md:grid-cols-2">
        {daughters.map((daughter, i) => (
          <Card
            key={daughter.name}
            data-cursor-hover
            className={cn(
              "daughter-card reveal relative border-gold/20 bg-gold/[0.02] py-8 transition-colors duration-400 hover:border-gold/50",
              i === 1 && "reveal-delay-2"
            )}
          >
            <CardContent className="flex flex-col items-center pt-4">
              <div className="mb-6">
                <MemoryFrame
                  src={daughter.photo}
                  alt={daughter.name}
                  aspect={daughter.aspect}
                  rotate={i === 0 ? "-2deg" : "2deg"}
                  width={
                    daughter.aspect === "16/10"
                      ? "w-[200px]"
                      : "w-[160px]"
                  }
                  interactive={false}
                  sizes="200px"
                />
              </div>
              <p className="font-heading text-[clamp(18px,2.5vw,26px)] italic text-gold-light">
                {daughter.name}
              </p>
              <p className="mt-1 font-sans text-[10px] font-extralight tracking-[0.3em] text-muted-foreground uppercase">
                Born {daughter.born}
              </p>
              <p className="mt-1 mb-6 font-sans text-[10px] font-extralight tracking-[0.4em] text-muted-foreground uppercase">
                {daughter.age}
              </p>
              <p className="font-serif text-[clamp(14px,1.8vw,18px)] leading-relaxed font-light italic text-cream/80">
                &ldquo;{daughter.message}&rdquo;
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
