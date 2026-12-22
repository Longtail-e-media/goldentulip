"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { WellnessSection, LocationHighlight } from "@/types/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// An arch-topped window (the reference site's signature shape) that grows to fill the screen.
// Both strings have the same structure - inset() with a four-value `round` - so GSAP can tween
// every number: the insets shrink to 0 and the 999px top radius flattens to a square corner.
const ARCH_CLIP = "inset(14% 31% 6% 31% round 999px 999px 0px 0px)";
const FULL_CLIP = "inset(0% 0% 0% 0% round 0px 0px 0px 0px)";
// How much scroll distance (px) the reveal takes to complete.
const SCROLL_DISTANCE = 1500;

interface FacilitiesTabsProps {
  content: WellnessSection;
  /** Remaining facilities highlights (same data FacilitiesTabs consumes),
   *  shown as alternating image/text rows once the reveal completes. */
  highlights: LocationHighlight[];
}

function HeadlineBlock({
  headline,
  tagline,
  light,
}: {
  headline: string;
  tagline: string;
  light: boolean;
}) {
  return (
    <div className="flex flex-col items-center text-center px-6">
      <p className={`section-label mb-6 ${light ? "text-brand-cream/80" : "text-brand-dark"}`}>{tagline}</p>
      <h2
        className={`section-title text-[clamp(3.25rem,10vw,10rem)]! ${light ? "text-brand-cream" : "text-brand-dark"}`}
      >
        {headline}
      </h2>
    </div>
  );
}

/**
 * Single scroll-driven arch reveal: a sand layer with a dark headline
 * sits underneath; scrolling grows a solid-colour arch (containing the
 * same headline in light text) from the centre until it fills the screen.
 * Uses the same sticky-wrapper pattern as the rest of the site's scroll
 * effects (native CSS position:sticky handles the pin — GSAP only drives
 * the clip-path scrub) rather than GSAP's pin:true, which under-sizes its
 * spacer in this codebase.
 */
export default function FacilitiesTabs({
  content,
  highlights,
}: FacilitiesTabsProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const diamondRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(diamondRef.current, { clipPath: ARCH_CLIP });
      gsap.fromTo(
        diamondRef.current,
        { clipPath: ARCH_CLIP },
        {
          clipPath: FULL_CLIP,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <div
        ref={wrapperRef}
        className="relative"
        style={{ height: `calc(100vh + ${SCROLL_DISTANCE}px)` }}
      >
        <section className="theme-sand sticky top-0 z-20 w-full h-screen overflow-hidden">
          {/* Layer A — dark headline on plain sand, always visible underneath */}
          <div className="absolute inset-0 flex items-center justify-center">
            <HeadlineBlock
              headline={content.headline}
              tagline={content.tagline}
              light={false}
            />
          </div>

          {/* Layer B — solid panel + light headline, clip-path grows over Layer A */}
          <div
            ref={diamondRef}
            className="absolute inset-0 bg-brand-dark flex items-center justify-center"
            style={{ willChange: "clip-path" }}
          >
            <HeadlineBlock
              headline={content.headline}
              tagline={content.tagline}
              light
            />
          </div>
        </section>
      </div>

      {/* Plain content that follows once the reveal completes — the
          remaining facilities highlights, alternating image/text per row */}
      <section className="theme-ink py-24 md:py-40">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-24 md:gap-40">
          {highlights.map((item, i) => (
            <div
              key={item.slug}
              className="grid md:grid-cols-2 gap-10 md:gap-24 items-center"
            >
              <div
                className={`frame-leaf relative aspect-3/4 w-full max-w-md mx-auto ${i % 2 === 1 ? "md:order-2" : ""}`}
              >
                <PhotoFrame
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(min-width: 768px) 28rem, 90vw"
                  className="object-cover"
                />
              </div>
              <div className={`text-center md:text-left ${i % 2 === 1 ? "md:order-1" : ""}`}>
                {/* big ghost numeral + hairline, then the label, title and copy */}
                <p className="display-caps text-[clamp(4rem,8vw,7.5rem)] opacity-20 mb-2">{String(i + 1).padStart(2, "0")}</p>
                <p className="section-label opacity-70 pt-5 mb-5 border-t border-white/20">{item.subtitle}</p>
                <h3 className="section-title text-[clamp(2.75rem,6vw,6rem)]! mb-8">{item.title}</h3>
                <p className="subtitle opacity-75 max-w-md mx-auto md:mx-0">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
