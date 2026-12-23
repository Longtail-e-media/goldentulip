import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { getRooms } from "@/lib/data";

// Rooms as a row of wide window-framed pictures with condensed-caps names and tiny spec labels.
export default async function RoomsPreview() {
  const rooms = (await getRooms()).slice(0, 4);
  if (rooms.length === 0) return null;

  return (
    <section className="theme-ivory py-24 md:py-36">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[6vw]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-14 md:mb-20">
          <div>
            <p className="section-label text-golden-blue-alt mb-6 flex items-center gap-4">
              <span className="h-px w-12 bg-tulip-yellow" />
              Comfortable Stays
            </p>
            <ScrollReveal as="h2" className="section-title text-[clamp(2.75rem,6vw,6rem)]!">
              Rooms &amp; Suites
            </ScrollReveal>
          </div>
          <Link href="/rooms" className="btn-primary self-start md:self-auto">
            All Rooms
          </Link>
        </div>

        <div className="flex md:grid md:grid-cols-2 xl:grid-cols-4 gap-5 md:gap-6 overflow-x-auto snap-x snap-mandatory scroll-pl-6 md:overflow-visible pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          {rooms.map((room) => (
            <article
              key={room.slug}
              className="group shrink-0 w-[78%] sm:w-[48%] md:w-auto snap-start transition-transform duration-500 hover:-translate-y-2 xl:even:mt-12"
            >
              <Link
                href={`/rooms/${room.slug}`}
                className="img-zoom block relative aspect-4/5 rounded-3xl shadow-[0_20px_40px_-20px_rgba(29,54,73,0.45)] group-hover:shadow-[0_30px_60px_-20px_rgba(29,54,73,0.6)] transition-shadow duration-500"
              >
                <PhotoFrame
                  src={room.images[0]}
                  alt={room.title}
                  fill
                  sizes="(min-width: 1280px) 22vw, (min-width: 768px) 44vw, 78vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-golden-blue/85 via-golden-blue/30 to-transparent" />
                {room.price > 0 && (
                  <span className="absolute left-4 bottom-4 rounded-full bg-tulip-yellow text-golden-blue px-4 py-2 section-label text-base! shadow-lg">
                    ${room.price} / night
                  </span>
                )}
                <span
                  aria-hidden
                  className="absolute right-4 bottom-4 grid place-items-center size-11 rounded-full bg-tulip-white/90 text-golden-blue opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition duration-500"
                >
                  →
                </span>
              </Link>
              <div className="pt-5 border-b-2 border-transparent group-hover:border-tulip-yellow pb-4 transition-colors duration-500">
                <h3 className="display-caps text-[clamp(1.5rem,2vw,2rem)]">
                  <Link href={`/rooms/${room.slug}`}>{room.title}</Link>
                </h3>
                <p className="section-label text-base! opacity-60 mt-3">
                  {[room.size, room.capacity ? `${room.capacity} guests` : ""].filter(Boolean).join("  ·  ")}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
