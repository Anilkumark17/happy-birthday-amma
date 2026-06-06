"use client";

import { CustomCursor } from "./custom-cursor";
import { Particles } from "./particles";
import { Preloader } from "./preloader";
import { SectionNav } from "./section-nav";
import { Hero } from "./hero";
import { ChapterMarriage } from "./chapter-marriage";
import { ChapterTimeline } from "./chapter-timeline";
import { MemoryWall } from "./memory-wall";
import { ChapterDaughters } from "./chapter-daughters";
import { ChapterWords } from "./chapter-words";
import { ChapterLetter } from "./chapter-letter";
import { Finale } from "./finale";
import { useReveal } from "./use-reveal";

export function BirthdayTribute() {
  useReveal();

  return (
    <>
      <div className="film-grain" aria-hidden />
      <CustomCursor />
      <Particles />
      <Preloader />
      <SectionNav />

      <main>
        <Hero />
        <ChapterMarriage />
        <ChapterTimeline />
        <MemoryWall />
        <ChapterDaughters />
        <ChapterWords />
        <ChapterLetter />
        <Finale />
      </main>
    </>
  );
}
