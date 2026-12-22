import PhotoFrame from "@/components/ui/PhotoFrame";
import { getHomeGallery, getRooms } from "@/lib/data";

export default async function ExperienceMarquee() {
  const [gallery, rooms] = await Promise.all([getHomeGallery(), getRooms()]);
  const items = [
    ...gallery.map((g) => ({ title: g.title, image: g.src })),
    ...rooms.filter((r) => r.images[0]).map((r) => ({ title: r.title, image: r.images[0] })),
  ];
  if (items.length === 0) return null;

  // Duplicate the set so the CSS marquee (-50% translate) loops seamlessly.
  const track = [...items, ...items];

  return (
    <section className="theme-ivory pt-4 pb-24 md:pb-40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <p className="section-label">The Experience</p>
      </div>
      <div className="marquee-track">
        {track.map((item, i) => (
          <div
            key={`${item.title}-${i}`}
            className={`shrink-0 w-56 md:w-64 mx-4 ${i % 2 === 1 ? "mt-10" : ""}`}
          >
            <div className="img-zoom arch overflow-hidden aspect-3/4 relative">
              <PhotoFrame
                src={item.image}
                alt={item.title}
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
            <p className="section-label mt-4 text-center text-[0.6rem]!">
              {item.title}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
