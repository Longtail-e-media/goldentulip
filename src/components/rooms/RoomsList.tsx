import PhotoFrame from "@/components/ui/PhotoFrame";
import Link from "next/link";
import SpecList from "@/components/ui/SpecList";
import { Room } from "@/types/content";

interface RoomsListProps {
  rooms: Room[];
}

// One room per row, picture and spec column alternating sides, like the reference's apartments.
export default function RoomsList({ rooms }: RoomsListProps) {
  if (rooms.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">No rooms are listed right now &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="theme-ivory pb-24 md:pb-40">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw] space-y-24 md:space-y-40">
        {rooms.map((room, i) => (
          <article key={room.slug} className="grid md:grid-cols-12 gap-10 md:gap-[5vw] items-center">
            <Link
              href={`/rooms/${room.slug}`}
              className={`frame-notch img-zoom block relative aspect-video w-full md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}
            >
              <PhotoFrame
                src={room.images[0]}
                alt={room.title}
                fill
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover"
              />
            </Link>

            <div className="text-center md:text-left md:col-span-5">
              <p className="section-label mb-5 opacity-70">{String(i + 1).padStart(2, "0")} / {String(rooms.length).padStart(2, "0")}</p>
              <h2 className="section-title text-[clamp(2.5rem,6vw,6rem)]!">
                <Link href={`/rooms/${room.slug}`}>{room.title}</Link>
              </h2>
              <p className="subtitle opacity-70 mt-6 max-w-md mx-auto md:mx-0 line-clamp-3">{room.summary}</p>
              <SpecList
                className="mt-8 justify-center md:justify-start"
                specs={[
                  { label: "Size", value: room.size },
                  { label: "Guests", value: room.capacity },
                  { label: "Per night", value: room.price ? `$${room.price}` : "" },
                ]}
              />
              <Link href={`/rooms/${room.slug}`} className="btn-primary mt-10">
                View Room
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
