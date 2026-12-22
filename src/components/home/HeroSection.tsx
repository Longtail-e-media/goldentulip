"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation } from "swiper/modules";
import BookingWidget from "@/components/ui/BookingWidget";
import { SlideItem } from "@/types/content";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";

interface HeroSectionProps {
  slideshow: SlideItem[];
}

// Title block sits left, vertically centred in the space above the booking bar.
function SlideOverlay({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <div className="absolute inset-x-0 top-[22%] md:top-[26%] z-10 px-6 md:px-[8vw] pointer-events-none">
      {subtitle && (
        <p className="flex items-center gap-4 section-label text-white/85 mb-5 md:mb-7">
          <span className="block w-10 h-px bg-gold" />
          {subtitle}
        </p>
      )}
      <h1 className="hero-title text-white max-w-[11ch] text-[clamp(2.75rem,7.4vw,8rem)]!">
        {title || "Hotel Superior Inn"}
      </h1>
    </div>
  );
}

function FallbackBackground() {
  return <div className="absolute inset-0 bg-linear-to-br from-brand-dark via-brand-dark-alt to-gold-dim" />;
}

// Darkens the left (where the title sits) and the bottom (where the booking bar sits).
const SHADE = "absolute inset-0 bg-linear-to-r from-black/55 via-black/15 to-transparent";
const SHADE_BOTTOM = "absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-black/60 to-transparent";

/** Full-screen hero: fading photo slideshow, left-aligned title, counter with round prev/next. */
export default function HeroSection({ slideshow }: HeroSectionProps) {
  const [active, setActive] = useState(0);

  const videoSlide = slideshow.find((s) => s.type === "video" && s.src);
  const imageSlides = slideshow.filter((s) => s.type !== "video");
  const singleSlide = imageSlides.length <= 1 ? imageSlides[0] ?? slideshow[0] : undefined;

  const showVideo = Boolean(videoSlide);
  const showCarousel = !showVideo && imageSlides.length > 1;

  return (
    <header data-chrome="light" className="relative h-svh min-h-[40rem] overflow-hidden bg-brand-dark">
      {showVideo && videoSlide ? (
        <>
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={imageSlides[0]?.src || undefined}
            className="absolute inset-0 h-full w-full object-cover"
            aria-label="Hotel Superior Inn hero video"
          >
            <source src={videoSlide.src} type="video/mp4" />
          </video>
          <div className={SHADE} />
          <div className={SHADE_BOTTOM} />
          <SlideOverlay title={videoSlide.title} subtitle={videoSlide.subtitle} />
        </>
      ) : showCarousel ? (
        <>
          <Swiper
            modules={[Autoplay, EffectFade, Navigation]}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            speed={1400}
            loop
            autoplay={{ delay: 5800, disableOnInteraction: false }}
            navigation={{ prevEl: ".hero-prev-btn", nextEl: ".hero-next-btn" }}
            onSlideChange={(s) => setActive(s.realIndex)}
            className="h-full w-full"
          >
            {imageSlides.map((slide, i) => (
              <SwiperSlide key={`${slide.title}-${i}`} className="relative h-full w-full">
                {slide.src ? (
                  <Image
                    src={slide.src}
                    alt={slide.title || "Hotel Superior Inn"}
                    fill
                    priority={i === 0}
                    sizes="100vw"
                    className="object-cover"
                  />
                ) : (
                  <FallbackBackground />
                )}
                <div className={SHADE} />
                <div className={SHADE_BOTTOM} />
                <SlideOverlay title={slide.title} subtitle={slide.subtitle} />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* counter + round arrows, bottom right above the booking bar. Desktop only: on phones the
              tall booking card covers that corner, and the slides swipe anyway. */}
          <div className="absolute z-20 right-[8vw] bottom-40 hidden md:flex items-center gap-5 text-white">
            <span className="section-label text-[0.65rem]! tabular-nums">
              {String(active + 1).padStart(2, "0")}
              <span className="opacity-50"> / {String(imageSlides.length).padStart(2, "0")}</span>
            </span>
            <div className="flex gap-2">
              <button
                className="hero-prev-btn grid place-items-center w-11 h-11 rounded-full border border-white/50 hover:bg-white hover:text-brand-dark transition-colors"
                aria-label="Previous slide"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                className="hero-next-btn grid place-items-center w-11 h-11 rounded-full border border-white/50 hover:bg-white hover:text-brand-dark transition-colors"
                aria-label="Next slide"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          {singleSlide?.src ? (
            <Image
              src={singleSlide.src}
              alt={singleSlide.title || "Hotel Superior Inn"}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            // No real hero photo yet — a plain brand-toned gradient stands in
            // rather than borrowing imagery from an unrelated property.
            <FallbackBackground />
          )}
          <div className={SHADE} />
          <div className={SHADE_BOTTOM} />
          <SlideOverlay title={singleSlide?.title} subtitle={singleSlide?.subtitle} />
        </>
      )}

      {/* pb-[5.5rem] on phones: the fixed bottom bar (4rem) sits over the last strip of the hero */}
      <div className="absolute bottom-0 left-0 right-0 z-20 px-4 pb-[5.5rem] md:pb-8">
        <div className="max-w-4xl mx-auto">
          <BookingWidget floating />
        </div>
      </div>
    </header>
  );
}
