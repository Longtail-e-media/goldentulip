import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { getRooms } from "@/lib/data";

// Rooms as a row of wide window-framed pictures with condensed-caps names and tiny spec labels.
export default async function RoomsPreview() {
  const rooms = (await getRooms()).slice(0, 4);
  if (rooms.length === 0) return null;

  return (
    <section className="theme-sand py-24 md:py-40">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
        <div className="text-center mb-16 md:mb-28">
          <p className="section-label mb-6">Comfortable Stays</p>
          <ScrollReveal as="h2" className="section-title text-[clamp(3rem,9vw,9rem)]!">
            Rooms &amp; Suites
          </ScrollReveal>
        </div>

        <div className="flex md:grid md:grid-cols-2 gap-6 md:gap-x-10 md:gap-y-20 overflow-x-auto snap-x snap-mandatory scroll-pl-6 md:overflow-visible pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          {rooms.map((room) => (
            <article key={room.slug} className="shrink-0 w-[86%] sm:w-[60%] md:w-auto snap-start">
              <Link href={`/rooms/${room.slug}`} className="img-zoom frame-window block relative aspect-video">
                <PhotoFrame
                  src={room.images[0]}
                  alt={room.title}
                  fill
                  sizes="(min-width: 768px) 40vw, 86vw"
                  className="object-cover"
                />
              </Link>
              <div className="pt-6 text-center">
                <h3 className="display-caps text-[clamp(1.75rem,2.6vw,2.5rem)]">
                  <Link href={`/rooms/${room.slug}`}>{room.title}</Link>
                </h3>
                <p className="section-label text-[0.62rem]! opacity-60 mt-3">
                  {[room.size, room.capacity ? `${room.capacity} guests` : "", room.price > 0 ? `$${room.price} / night` : ""]
                    .filter(Boolean)
                    .join("  ·  ")}
                </p>
                <Link href={`/rooms/${room.slug}`} className="btn-secondary mt-5">
                  View Room
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-16 md:mt-24">
          <Link href="/rooms" className="btn-primary">
            All Rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
