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

// Review slider, two columns on desktop and one on phones: stars, quote, rule, name.
export default function Testimonials({ testimonials }: TestimonialsProps) {
  const swiper = useRef<SwiperType | null>(null);
  if (testimonials.length === 0) return null;
  const btn =
    "grid h-12 w-12 place-items-center border border-golden-blue/25 text-golden-blue transition-colors hover:bg-golden-blue hover:text-tulip-white";

  return (
    <section className="theme-ivory relative isolate overflow-hidden py-24 md:py-36">
      {/* oversized quote marks behind the whole section */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 select-none font-display text-[clamp(16rem,40vw,36rem)] leading-none text-tulip-yellow/25">
        <span className="absolute -top-6 left-[2vw]">&ldquo;</span>
        <span className="absolute -bottom-[0.55em] right-[2vw]">&rdquo;</span>
      </div>
      <div className="mx-auto  px-6 lg:px-[6vw]">
        <ScrollReveal as="h2" className="section-title mb-14 text-center md:mb-20">
          Words from our guests
        </ScrollReveal>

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
                <blockquote className="mb-8  text-xl leading-relaxed">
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
