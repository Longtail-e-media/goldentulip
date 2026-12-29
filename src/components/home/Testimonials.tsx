"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Testimonial } from "@/types/content";

import "swiper/css";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

// Two heavy comma marks: a round dot with a thick curled tail.
function QuoteMarks({ className }: { className: string }) {
  const mark = "M0 36C0 17 9 7 24 1c4-1.5 7 3.5 3.5 6L15 17l-.5 5A14 14 0 1 1 0 36Z";
  return (
    <svg viewBox="0 0 66 50" fill="currentColor" className={`absolute w-[clamp(7rem,16vw,15rem)] ${className}`}>
      <path d={mark} />
      <path d={mark} transform="translate(36 0)" />
    </svg>
  );
}

// Review slider, two columns on desktop and one on phones: stars, quote, rule, name.
export default function Testimonials({ testimonials }: TestimonialsProps) {
  const swiper = useRef<SwiperType | null>(null);
  if (testimonials.length === 0) return null;
  const btn =
    "grid h-12 w-12 place-items-center border border-golden-blue/25 text-golden-blue transition-colors hover:bg-golden-blue hover:text-tulip-white";

  return (
    <section className="theme-ivory relative isolate overflow-hidden py-24 md:py-36">
      {/* oversized "66" and "99" marks behind the whole section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 text-tulip-yellow/30">
        <QuoteMarks className="left-[3vw] top-8" />
        <QuoteMarks className="bottom-8 right-[3vw] rotate-180" />
      </div>
      <div className="mx-auto  px-6 lg:px-[6vw]">
          <div className="max-w-3xl mb-20">
            <p className="section-label mb-6">WORDS FROM OUR GUESTS</p>
            <ScrollReveal as="h2" className="section-title leading-[1.1]! ">
            Memorable stays, in their own words
            </ScrollReveal>
          </div>

        <Swiper
          modules={[Autoplay]}
          onSwiper={(s) => (swiper.current = s)}
          spaceBetween={64}
          breakpoints={{ 768: { slidesPerView: 2 } }}
          autoplay={{ delay: 7000, disableOnInteraction: false, pauseOnMouseEnter: true }}
          rewind
          grabCursor
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i} className="h-auto!">
              <figure className="flex h-full min-w-0 flex-col text-golden-blue">
                {t.rating > 0 && (
                  <div role="img" aria-label={`Rated ${t.rating} out of 5`} className="mb-6 flex gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star
                        key={n}
                        className={`h-5 w-5 ${n <= Math.round(t.rating) ? "fill-tulip-yellow text-tulip-yellow-dim" : "text-golden-blue/25"}`}
                      />
                    ))}
                  </div>
                )}
                <blockquote tabIndex={0} className="mb-8 max-h-56 overflow-y-auto pr-3 [scrollbar-width:thin] [scrollbar-color:var(--color-golden-blue)_transparent] text-xl leading-relaxed">
                  {t.content.replace(/^["'“”\s]+|["'“”\s]+$/g, "")}
                </blockquote>
                <figcaption className="mt-auto border-t border-golden-blue/20 pt-5">
                  <p className="display-caps text-2xl break-words">{t.name}</p>
                  {t.via && <p className="mt-1 text-base text-golden-blue-alt">via {t.via}</p>}
                </figcaption>
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>

        {testimonials.length > 1 && (
          <div className={`mt-12 flex justify-center gap-3 ${testimonials.length <= 2 ? "md:hidden" : ""}`}>
            <button type="button" aria-label="Previous review" onClick={() => swiper.current?.slidePrev()} className={btn}>
              <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next review" onClick={() => swiper.current?.slideNext()} className={btn}>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
