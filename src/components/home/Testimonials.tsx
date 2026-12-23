"use client";

import { useRef } from "react";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Testimonial } from "@/types/content";

import "swiper/css";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

// Single-quote card: big quote mark, large light-weight quote, then name + role on the left and a
// round avatar (initial, since reviews have no photo) on the right.
export default function Testimonials({ testimonials }: TestimonialsProps) {
  const swiper = useRef<SwiperType | null>(null);
  if (testimonials.length === 0) return null;
  const btn =
    "grid h-12 w-12 place-items-center rounded-full border border-golden-blue/25 text-golden-blue transition-colors hover:bg-tulip-yellow hover:border-tulip-yellow";

  return (
    <section className="theme-ivory py-24 md:py-36">
      <div className="mx-auto grid max-w-[88rem]  gap-12 px-6 lg:grid-cols-2 lg:gap-24 lg:px-[6vw]">
        <div>
          <p className="section-label text-golden-blue-alt mb-4 flex items-center gap-4">
            <span className="h-px w-12 bg-tulip-yellow" />
            Testimonials
          </p>
          <ScrollReveal
            as="h2"
            className="section-title leading-[1.15]! text-[clamp(2.75rem,6vw,6rem)]! mb-0"
          >
            Words from our guests
          </ScrollReveal>
        </div>

        <div className="min-w-0">
          <Swiper
            modules={[Autoplay]}
            onSwiper={(s) => (swiper.current = s)}
            autoplay={{ delay: 7000, disableOnInteraction: false }}
            loop={testimonials.length > 1}
          >
            {testimonials.map((t, i) => (
              <SwiperSlide key={i}>
                <span
                  aria-hidden="true"
                  className="block font-sans text-[5rem] font-black leading-[0.7] text-golden-blue"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-6 font-sans text-xl font-light leading-relaxed text-golden-blue md:text-2xl">
                  {t.content.replace(/^["'“”\s]+|["'“”\s]+$/g, "")}
                </blockquote>
                <div className="mt-10 flex items-center justify-between gap-6">
                  <div className="text-base font-semibold leading-snug text-golden-blue">
                    <p>{t.name}</p>
                    {(t.via || t.rating > 0) && (
                      <p>
                        {[t.via, t.rating > 0 ? `${t.rating}/5` : ""]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                  </div>
                  <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-linear-to-br from-golden-blue-alt to-golden-blue text-2xl font-semibold text-tulip-yellow">
                    {t.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {testimonials.length > 1 && (
            <div className="mt-12 flex gap-3">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => swiper.current?.slidePrev()}
                className={btn}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => swiper.current?.slideNext()}
                className={btn}
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
