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

// Large light-weight title, top left under the navbar.
function SlideOverlay({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <div className="absolute inset-x-0 top-[24%] md:top-[26%] z-10 px-9 md:px-[7vw] pointer-events-none">
      {subtitle && (
        <p className="flex items-center gap-4 section-label text-white/85 mb-5">
          <span className="block w-10 h-px bg-tulip-yellow-light" />
          {subtitle}
        </p>
      )}
      <h1 className="text-white font-light tracking-tight leading-[0.95] max-w-[11ch] text-[clamp(2.75rem,7vw,7rem)]">
        {title || "Hotel Superior Inn"}
      </h1>
    </div>
  );
}

function FallbackBackground() {
  return <div className="absolute inset-0 bg-linear-to-br from-golden-blue via-golden-blue-alt to-tulip-yellow-dim" />;
}

// Darkens the left (where the title sits) and the bottom (where the booking bar sits).
const SHADE = "absolute inset-0 bg-linear-to-r from-black/60 via-black/20 to-black/10";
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
    <header data-chrome="light" className="relative h-svh min-h-[40rem] overflow-hidden bg-golden-blue">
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

              </SwiperSlide>
            ))}
          </Swiper>

          {/* counter + round arrows, bottom right above the booking bar. Desktop only: on phones the
              tall booking card covers that corner, and the slides swipe anyway. */}
          <div className="absolute z-20 left-[7vw] bottom-14 hidden md:flex items-center gap-5 text-white">
            <span className="section-label text-base! tabular-nums">
              {String(active + 1).padStart(2, "0")}
              <span className="opacity-50"> / {String(imageSlides.length).padStart(2, "0")}</span>
            </span>
            <div className="flex gap-2">
              <button
                className="hero-prev-btn grid place-items-center w-11 h-11 rounded-full border border-white/50 hover:bg-white hover:text-golden-blue transition-colors"
                aria-label="Previous slide"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                className="hero-next-btn grid place-items-center w-11 h-11 rounded-full border border-white/50 hover:bg-white hover:text-golden-blue transition-colors"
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

      {/* Glass frame inset from the edges, like a framed window over the photo */}
      <div className="pointer-events-none absolute inset-3 md:inset-6 z-10 rounded-[2rem] md:rounded-[2.75rem] border-[3px] border-white/25" />

      {/* pb-[5.5rem] on phones: the fixed bottom bar (4rem) sits over the last strip of the hero */}
      <div className="absolute bottom-0 inset-x-0 z-20 px-7 pb-[5.5rem] md:px-0 md:pb-14 md:right-[6vw] md:left-auto md:w-[25rem]">
        <BookingWidget />
      </div>
    </header>
  );
}
