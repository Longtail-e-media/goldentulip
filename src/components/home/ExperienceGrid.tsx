"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import useLightGallery from "@/components/ui/useLightGallery";

// Each half of the strip needs at least this many tiles to stay wider than a large screen.
const MIN_TILES = 8;
const PIXELS_PER_SECOND = 70;
// how long the strip waits after an arrow or a swipe before gliding again
const RESUME_MS = 4000;

// A strip that glides without stopping (pauses under the mouse or keyboard focus), and can be moved back
// and forth by arrows or swipe. It holds two identical halves, so jumping by one half is invisible. Only the first run of each photo is a link, so the
// lightbox lists every photo once; the copies just click the matching link.
export default function ExperienceGrid({ items }: { items: { title: string; image: string }[] }) {
  const { container } = useLightGallery<HTMLDivElement>();
  const half = Math.ceil(MIN_TILES / items.length) * items.length;
  const scroller = useRef<HTMLDivElement>(null);
  const hold = useRef({ hover: false, focus: false, until: 0 });

  useEffect(() => {
    const el = scroller.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let last = performance.now();
    // kept as a fraction: scrollLeft may round to whole pixels
    let position = el.scrollLeft;
    const step = (now: number) => {
      const { hover, focus, until } = hold.current;
      if (hover || focus || now < until) position = el.scrollLeft;
      else {
        position = (position + (PIXELS_PER_SECOND * (now - last)) / 1000) % (el.scrollWidth / 2);
        el.scrollLeft = position;
      }
      last = now;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, []);

  // jump by one (identical) half when there is not enough strip left in the direction of travel
  const makeRoom = (direction: -1 | 1) => {
    const el = scroller.current!;
    const width = el.scrollWidth / 2;
    if (direction < 0 && el.scrollLeft < el.clientWidth) el.scrollLeft += width;
    if (direction > 0 && el.scrollLeft >= width) el.scrollLeft -= width;
  };
  const move = (direction: -1 | 1) => {
    hold.current.until = performance.now() + RESUME_MS;
    makeRoom(direction);
    const el = scroller.current!;
    el.scrollBy({ left: direction * (el.querySelector("a")!.offsetWidth + 12), behavior: "smooth" });
  };
  const btn =
    "grid h-12 w-12 place-items-center border border-golden-blue/25 text-golden-blue transition-colors duration-300 hover:bg-golden-blue hover:text-tulip-white";

  const tile = "relative mr-3 block aspect-4/3 w-[80vw] shrink-0 cursor-pointer overflow-hidden bg-mist-deep sm:w-80 lg:w-[28rem]";

  return (
    <div ref={container}>
      <div
        ref={scroller}
        className="flex overflow-x-auto [scrollbar-width:none]"
        onPointerEnter={(e) => (hold.current.hover = e.pointerType === "mouse")}
        onPointerLeave={() => (hold.current.hover = false)}
        onFocus={() => (hold.current.focus = true)}
        onBlur={() => (hold.current.focus = false)}
        onTouchStart={() => {
          hold.current.until = Infinity;
          makeRoom(-1);
        }}
        onTouchEnd={() => (hold.current.until = performance.now() + RESUME_MS)}
        onTouchCancel={() => (hold.current.until = performance.now() + RESUME_MS)}
      >
        {Array.from({ length: half * 2 }, (_, i) => {
          const item = items[i % items.length];
          const photo = <Image src={item.image} alt={i < items.length ? item.title : ""} fill sizes="(min-width: 1024px) 28rem, (min-width: 640px) 20rem, 80vw" className="object-cover" />;
          return i < items.length ? (
            <a key={i} href={item.image} aria-label={item.title || `Open photo ${i + 1}`} className={tile}>
              {photo}
            </a>
          ) : (
            <div key={i} aria-hidden="true" onClick={() => container.current?.querySelectorAll("a")[i % items.length]?.click()} className={tile}>
              {photo}
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex justify-center gap-3">
        <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={btn}>
          <ArrowLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <button type="button" aria-label="Next photo" onClick={() => move(1)} className={btn}>
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
