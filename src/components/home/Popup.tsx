"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import { PopupSlide } from "@/types/content";

import "swiper/css";

const SIZES: Record<string, string> = {
  vertical: "w-[min(85vw,480px,67vh)] aspect-3/4",
  horizontal: "w-[min(90vw,800px,160vh)] aspect-video",
};

const ARROW =
  "absolute top-1/2 z-10 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-tulip-white/70 text-golden-blue hover:bg-tulip-yellow";

/** CMS promo popup: opens shortly after the homepage loads; closes on X, backdrop or Escape. */
export default function Popup({ slides }: { slides: PopupSlide[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  useEffect(() => {
    if (slides.length === 0) return;
    // delayed so it doesn't compete with the hero slideshow
    const timer = setTimeout(() => setOpen(true), 2000);
    return () => clearTimeout(timer);
  }, [slides.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const overflow = document.body.style.overflow;
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  const many = slides.length > 1;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-70 flex items-center justify-center bg-golden-blue/80 backdrop-blur-sm"
          onClick={() => setOpen(false)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={slides[active]?.title || "Promotion"}
            className={`relative overflow-hidden bg-tulip-white shadow-2xl transition-all duration-500 ${SIZES[slides[active]?.orientation] ?? "w-[min(85vw,500px,85vh)] aspect-square"}`}
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.8 }}
          >
            <button
              type="button"
              autoFocus
              aria-label="Close"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 z-10 grid h-11 w-11 place-items-center bg-tulip-yellow text-golden-blue"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <Swiper onSwiper={setSwiper} onSlideChange={(s) => setActive(s.realIndex)} loop={many} className="h-full w-full">
              {slides.map((slide, i) => {
                const image = (
                  <Image src={slide.src} alt={slide.title || "Promotion"} fill sizes="(min-width: 1024px) 800px, 90vw" className="object-cover" />
                );
                return (
                  <SwiperSlide key={i} className="relative">
                    {slide.type === "video" ? (
                      // only the visible slide gets a player, so hidden videos don't keep playing
                      i === active && (
                        <iframe
                          src={`${slide.src}${slide.src.includes("?") ? "&" : "?"}autoplay=1&mute=1`}
                          title={slide.title || "Promotion video"}
                          className="h-full w-full"
                          allow="autoplay; fullscreen"
                        />
                      )
                    ) : slide.href ? (
                      <Link href={slide.href} onClick={() => setOpen(false)} className="block h-full w-full">
                        {image}
                      </Link>
                    ) : (
                      image
                    )}
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {many && (
              <>
                <button type="button" className={`${ARROW} left-2`} onClick={() => swiper?.slidePrev()} aria-label="Previous slide">
                  <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button type="button" className={`${ARROW} right-2`} onClick={() => swiper?.slideNext()} aria-label="Next slide">
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
