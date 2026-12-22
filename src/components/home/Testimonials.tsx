"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { Testimonial } from "@/types/content";

import "swiper/css";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

// One guest quote at a time, set as a big centered condensed-caps statement.
export default function Testimonials({ testimonials }: TestimonialsProps) {
  if (testimonials.length === 0) return null;

  return (
    <section className="theme-ivory py-28 md:py-44">
      <div className="max-w-4xl mx-auto px-6 text-center mb-14 md:mb-20">
        <p className="section-label mb-6">Testimonials</p>
        <ScrollReveal as="h2" className="section-title text-[clamp(2.5rem,6.5vw,6.5rem)]!">
          Words From Our <span className="accent-word">Guests</span>
        </ScrollReveal>
      </div>

      <div className="max-w-5xl mx-auto px-6">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 7000, disableOnInteraction: false }}
          loop={testimonials.length > 1}
          className="text-center"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <p className="text-[clamp(1rem,2.6vw,1rem)] max-w-4xl mx-auto">&ldquo;{t.content.replace(/^["'“”\s]+|["'“”\s]+$/g, "")}&rdquo;</p>
              <p className="section-label text-[0.62rem]! mt-8 opacity-70">
                {t.name}
                {t.via ? ` · ${t.via}` : ""}
                {t.rating ? ` · ${t.rating}/5` : ""}
              </p>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
