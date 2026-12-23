"use client";

import { useMemo, useState } from "react";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { GalleryImage } from "@/types/content";

interface GalleryGridProps {
  images: GalleryImage[];
}

export default function GalleryGrid({ images }: GalleryGridProps) {
  const categories = useMemo(() => ["All", ...Array.from(new Set(images.map((i) => i.category)))], [images]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeCategory === "All" ? images : images.filter((i) => i.category === activeCategory);

  const showPrev = () => setLightboxIndex((i) => (i === null ? null : (i - 1 + filtered.length) % filtered.length));
  const showNext = () => setLightboxIndex((i) => (i === null ? null : (i + 1) % filtered.length));

  if (images.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">Our photo gallery is being put together &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="theme-ivory pb-24 md:pb-40">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-14 md:mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`display-caps text-[1.4rem] transition-opacity ${
                activeCategory === cat ? "underline underline-offset-[0.3em] decoration-1" : "opacity-45 hover:opacity-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {filtered.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              onClick={() => setLightboxIndex(i)}
              className="img-zoom relative aspect-4/5 overflow-hidden block bg-mist-deep"
            >
              <PhotoFrame src={img.src} alt={img.title} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      {lightboxIndex !== null && filtered[lightboxIndex] && (
        <div className="fixed inset-0 z-50 bg-golden-blue/95 flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxIndex(null)}
            aria-label="Close"
            className="absolute top-6 right-6 text-white/80 hover:text-white"
          >
            <X className="w-7 h-7" />
          </button>
          <button
            onClick={showPrev}
            aria-label="Previous image"
            className="absolute left-4 md:left-8 text-white/80 hover:text-white"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <div className="relative w-full max-w-4xl aspect-4/3">
            <PhotoFrame
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].title}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>
          <button
            onClick={showNext}
            aria-label="Next image"
            className="absolute right-4 md:right-8 text-white/80 hover:text-white"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
        </div>
      )}
    </section>
  );
}
