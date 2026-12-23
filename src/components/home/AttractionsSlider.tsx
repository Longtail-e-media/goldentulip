"use client";

import { ReactNode, useRef } from "react";

// Horizontal scroll-snap slider: `title` on the left of the header row, prev / next buttons on the right.
export default function AttractionsSlider({ title, children }: { title: ReactNode; children: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };
  const btn =
    "grid h-12 w-12 place-items-center rounded-full border border-golden-blue/25 text-golden-blue transition-colors hover:bg-tulip-yellow hover:border-tulip-yellow";

  return (
    <>
      <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
        <div>{title}</div>
        <div className="flex shrink-0 gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous" className={btn}>←</button>
          <button type="button" onClick={() => go(1)} aria-label="Next" className={btn}>→</button>
        </div>
      </div>
      <div
        ref={track}
        className="-mx-6 flex items-start snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:-mx-[6vw] lg:px-[6vw]"
      >
        {children}
      </div>
    </>
  );
}
