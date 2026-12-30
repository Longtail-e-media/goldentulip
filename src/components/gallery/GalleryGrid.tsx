"use client";

import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import useLightGallery from "@/components/ui/useLightGallery";
import { GalleryImage } from "@/types/content";

interface GalleryGridProps {
  images: GalleryImage[];
}

export default function GalleryGrid({ images: allImages }: GalleryGridProps) {
  // the "Home Page" group only feeds the homepage, so it gets no tab (and stays out of "All")
  const images = useMemo(() => allImages.filter((i) => i.src && i.group !== "Home Page"), [allImages]);
  const categories = useMemo(() => ["All", ...Array.from(new Set(images.map((i) => i.category)))], [images]);
  const [activeCategory, setActiveCategory] = useState("All");
  const { container, refresh } = useLightGallery<HTMLDivElement>();

  const filtered = activeCategory === "All" ? images : images.filter((i) => i.category === activeCategory);

  // the lightbox shows only what the filter shows
  useEffect(() => {
    refresh();
  }, [activeCategory, refresh]);

  // Isotope-style filtering with the native View Transitions API: tiles that stay glide to their new
  // place, the rest scale in or out. Older browsers and reduced-motion users get an instant switch.
  const filterBy = (cat: string) => {
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActiveCategory(cat);
      return;
    }
    document.startViewTransition(() => flushSync(() => setActiveCategory(cat)));
  };

  if (images.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">Our photo gallery is being put together &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="theme-ivory pb-24 md:pb-40">
      <div className=" mx-auto px-6 lg:px-[6vw] space-y-16 md:space-y-24">
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 mb-14 md:mb-20">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => filterBy(cat)}
              aria-pressed={activeCategory === cat}
              className={`display-caps text-[1.4rem] underline underline-offset-[0.3em] decoration-1 transition-all duration-500 ease-out ${
                activeCategory === cat ? "decoration-current" : "decoration-transparent opacity-45 hover:opacity-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div ref={container} className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
          {filtered.map((img) => (
            <a
              // the key and transition name follow the photo, not its position in the filtered list
              key={images.indexOf(img)}
              style={{ viewTransitionName: `gallery-${images.indexOf(img)}`, viewTransitionClass: "gallery-item" }}
              href={img.src}
              aria-label={img.title || `Open photo ${images.indexOf(img) + 1}`}
              // the real pixel size lets the lightbox zoom out of the thumbnail
              onLoadCapture={(e) => {
                const photo = e.target as HTMLImageElement;
                e.currentTarget.dataset.lgSize = `${photo.naturalWidth}-${photo.naturalHeight}`;
                refresh();
              }}
              className="img-zoom relative aspect-4/3 overflow-hidden block bg-mist-deep"
            >
              <Image src={img.src} alt={img.title} fill sizes="(min-width: 768px) 33vw, 50vw" className="object-cover" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
