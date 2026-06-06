import { timelineEvents } from "@/lib/content";
import { MemoryFrame } from "./memory-frame";
import { Eyebrow } from "./eyebrow";
import { SectionTitle } from "./section-title";
import { cn } from "@/lib/utils";

export function ChapterTimeline() {
  return (
    <section
      id="timeline"
      className="relative z-[2] border-t border-gold/10 bg-gradient-to-b from-transparent via-gold/[0.03] to-transparent px-[clamp(24px,8vw,120px)] py-[clamp(60px,10vh,120px)]"
    >
      <div className="text-center">
        <Eyebrow center className="reveal justify-center">
          Chapter II
        </Eyebrow>
        <SectionTitle className="reveal reveal-delay-1">
          The Story
          <br />
          of Her Life
        </SectionTitle>
      </div>

      <div className="relative mx-auto mt-16 max-w-5xl">
        <div
          className="absolute top-0 bottom-0 left-4 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent md:left-1/2 md:-translate-x-1/2"
          aria-hidden
        />

        <div className="flex flex-col gap-20 md:gap-28">
          {timelineEvents.map((event, i) => {
            const hasPhoto = !!event.photo;
            const photoRight = event.side === "right";

            return (
              <article
                key={event.id}
                className={cn(
                  "reveal relative grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-16",
                  i === 1 && "reveal-delay-1",
                  i === 2 && "reveal-delay-2",
                  i === 3 && "reveal-delay-3"
                )}
              >
                <div
                  className={cn(
                    "absolute top-6 left-4 z-[2] h-3 w-3 -translate-x-1/2 rounded-full border border-gold bg-ink md:left-1/2",
                    event.highlight && "bg-gold"
                  )}
                >
                  <span className="absolute -inset-1.5 rounded-full border border-gold/25" />
                </div>

                {hasPhoto && (
                  <div
                    className={cn(
                      "flex justify-center pl-10 md:pl-0",
                      photoRight ? "md:order-2" : "md:order-1"
                    )}
                  >
                    <MemoryFrame
                      src={event.photo}
                      alt={event.label}
                      aspect={event.aspect}
                      date={event.date}
                      caption={event.label}
                      rotate={photoRight ? "2deg" : "-2deg"}
                      width={
                        event.aspect === "3/2"
                          ? "w-[min(100%,360px)] md:w-[400px]"
                          : event.aspect === "16/10"
                            ? "w-[min(100%,320px)] md:w-[360px]"
                            : event.aspect === "4/3"
                              ? "w-[min(100%,300px)] md:w-[320px]"
                              : "w-[min(100%,220px)] md:w-[250px]"
                      }
                      interactive={false}
                      sizes="(max-width: 768px) 80vw, 360px"
                    />
                  </div>
                )}

                <div
                  className={cn(
                    "pl-10 md:pl-0",
                    !hasPhoto && "md:col-span-2 md:text-center",
                    hasPhoto && photoRight
                      ? "md:order-1 md:pr-8 md:text-right"
                      : hasPhoto && "md:order-2 md:pl-8 md:text-left"
                  )}
                >
                  <p className="font-sans text-[10px] tracking-[0.45em] text-gold uppercase">
                    {event.date}
                  </p>
                  <h3 className="mt-2 font-heading text-[clamp(32px,5vw,56px)] leading-none font-black text-gold">
                    {event.year}
                  </h3>
                  <p className="mt-3 font-serif text-[clamp(18px,2.5vw,26px)] italic text-cream">
                    {event.label}
                  </p>
                  <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-muted-foreground">
                    {event.sub}
                  </p>
                  {event.detail && (
                    <p className="mt-3 font-sans text-[10px] tracking-[0.35em] text-rose-light uppercase">
                      {event.detail}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
