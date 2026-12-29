"use client";

import Image from "next/image";
import useLightGallery from "@/components/ui/useLightGallery";

const SHOWN = 5;

// A large photo in the middle with two stacked on each side. The remaining photos are hidden
// links, so the lightbox still pages through all of them.
export default function ExperienceGrid({ items }: { items: { title: string; image: string }[] }) {
  const { container, refresh } = useLightGallery<HTMLDivElement>();
  const more = items.length - SHOWN;

  return (
    <div ref={container} className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
      {items.map((item, i) => (
        <a
          key={`${item.image}-${i}`}
          href={item.image}
          aria-label={item.title || `Open photo ${i + 1}`}
          onClick={refresh}
          className={`relative overflow-hidden bg-mist-deep ${
            i >= SHOWN ? "hidden" : i === 0 ? "block col-span-2 aspect-4/3 md:aspect-auto md:col-start-2 md:row-start-1 md:row-span-2" : "block aspect-square"
          }`}
        >
          <Image src={item.image} alt={item.title} fill sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"} className="object-cover" />
          {i === SHOWN - 1 && more > 0 && (
            <span className="absolute inset-0 grid place-items-center bg-golden-blue/60 text-tulip-white display-caps text-2xl">+{more} photos</span>
          )}
        </a>
      ))}
    </div>
  );
}
