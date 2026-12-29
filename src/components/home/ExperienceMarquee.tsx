import Link from "next/link";
import ExperienceGrid from "./ExperienceGrid";
import { getHomeGallery, getRooms } from "@/lib/data";

export default async function ExperienceMarquee() {
  const [gallery, rooms] = await Promise.all([getHomeGallery(), getRooms()]);
  const items = [
    ...gallery.map((g) => ({ title: g.title, image: g.src })),
    ...rooms.map((r) => ({ title: r.title, image: r.images[0] })),
  ].filter((i) => i.image);
  if (items.length === 0) return null;

  return (
    <section className="theme-ivory pt-4 pb-24 md:pb-40">
      <div className="px-4 md:px-8">
        <div className="mb-8 md:mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">The Experience</h2>
          <Link href="/gallery" className="border-b border-current pb-1 font-semibold">
            View full gallery
          </Link>
        </div>
        <ExperienceGrid items={items} />
      </div>
    </section>
  );
}
