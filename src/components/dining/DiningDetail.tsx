"use client";

import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";
import { Dining } from "@/types/content";

import "swiper/css";
import "swiper/css/effect-fade";

interface DiningDetailProps {
  dining: Dining;
  /** Digits only (from the CMS), for the wa.me link. */
  whatsapp: string;
}

// Venue page: photo slider beside a menu card (timings, reservation), then the story.
export default function DiningDetail({ dining, whatsapp }: DiningDetailProps) {
  const whatsappHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to reserve a table at ${dining.title}.`
  )}`;
  const photos = dining.images;
  const slider = useRef<SwiperType | null>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const togglePause = () => {
    if (paused) slider.current?.autoplay.start();
    else slider.current?.autoplay.stop();
    setPaused(!paused);
  };
  const control = "grid h-11 w-11 place-items-center border border-tulip-white/40 transition-colors hover:bg-tulip-yellow hover:border-tulip-yellow hover:text-golden-blue";
  const meals = [
    { label: "Breakfast", time: dining.breakfast },
    { label: "Lunch", time: dining.lunch },
    { label: "Dinner", time: dining.dinner },
  ].filter((meal) => meal.time);

  return (
    <>
      <section className="theme-ivory relative isolate pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="mx-auto px-6 lg:px-[6vw]">
          {/* 70 / 30: photo slider carrying the venue name, then a menu card with timings and reservation */}
          <div className="grid gap-4 lg:grid-cols-[7fr_3fr]">
            <div className="relative h-[70vh] min-h-[28rem] min-w-0 overflow-hidden bg-golden-blue text-tulip-white lg:h-[80vh] lg:min-h-[40rem]">
              <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                rewind
                autoplay={{ delay: 6000, disableOnInteraction: false }}
                onSwiper={(s) => (slider.current = s)}
                onSlideChange={(s) => setActive(s.activeIndex)}
                onAutoplayTimeLeft={(_, __, left) => {
                  if (progress.current) progress.current.style.transform = `scaleX(${1 - left})`;
                }}
                className="absolute! inset-0"
              >
                {(photos.length > 0 ? photos : [undefined]).map((src, i) => (
                  <SwiperSlide
                    key={src ?? i}
                    // slow zoom on the photo being shown
                    className="relative overflow-hidden [&_img]:transition-transform [&_img]:duration-[7000ms] [&.swiper-slide-active_img]:scale-110 motion-reduce:[&_img]:scale-100!"
                  >
                    <PhotoFrame src={src} alt={`${dining.title}, photo ${i + 1}`} fill sizes="(min-width: 1024px) 66vw, 90vw" className="object-cover" priority={i === 0} />
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-golden-blue via-golden-blue/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 z-20 p-6 md:p-10">
                <p className="font-display mb-3 text-2xl italic text-tulip-yellow">Dining</p>
                <h1 className="section-title text-[clamp(2.5rem,6vw,6rem)]!">{dining.title}</h1>

                {photos.length > 1 && (
                  <div className="mt-8 flex items-center gap-3">
                    <p className="display-caps text-2xl tabular-nums">
                      {active + 1} / {photos.length}
                    </p>
                    <span className="mx-2 h-px flex-1 bg-tulip-white/30">
                      <span ref={progress} className="block h-full origin-left scale-x-0 bg-tulip-yellow" />
                    </span>
                    <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={togglePause} className={control}>
                      {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
                    </button>
                    <button type="button" aria-label="Previous photo" onClick={() => slider.current?.slidePrev()} className={control}>
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button type="button" aria-label="Next photo" onClick={() => slider.current?.slideNext()} className={control}>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <aside className="flex min-w-0 flex-col bg-golden-blue p-3 text-tulip-white">
              {/* thin inset frame, like a printed menu */}
              <div className="flex flex-1 flex-col justify-between gap-10 border border-tulip-yellow/50 px-5 py-8 text-center">
                {meals.length > 0 && (
                  <div>
                    <h2 className="font-display mb-6 text-3xl italic text-tulip-yellow">Timings</h2>
                    <dl className="divide-y divide-tulip-white/20">
                      {meals.map((meal) => (
                        <div key={meal.label} className="py-4">
                          <dt className="mb-1 text-base opacity-75">{meal.label}</dt>
                          <dd className="display-caps text-3xl">{meal.time}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                )}

                <div className="mt-auto">
                  <h2 className="font-display mb-4 text-3xl italic text-tulip-yellow">Reserve a table</h2>
                  {dining.amenities.length > 0 && (
                    <ul className="list-unstyled mb-6 space-y-1">
                      {dining.amenities.map((amenity) => (
                        <li key={amenity}>{amenity}</li>
                      ))}
                    </ul>
                  )}
                  <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-primary-light w-full px-3! text-center">
                    Reserve via WhatsApp
                  </a>
                </div>
              </div>
            </aside>
          </div>

          <div className="grid gap-8 pt-16 md:pt-24 lg:grid-cols-[1fr_2fr] lg:gap-20">
            <h2 className="section-title h-fit text-[clamp(2.25rem,4vw,4rem)]! lg:sticky lg:top-28">About the table</h2>
            {/* large first letter opens the story */}
            <div
              className="cms-content subtitle min-w-0 border-t border-golden-blue/20 pt-8 first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.85] md:text-lg"
              dangerouslySetInnerHTML={{ __html: dining.description }}
            />
          </div>
        </div>
      </section>

    </>
  );
}
