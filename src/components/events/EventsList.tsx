import PhotoFrame from "@/components/ui/PhotoFrame";
import Link from "next/link";
import SpecList from "@/components/ui/SpecList";
import { EventHall } from "@/types/content";

interface EventsListProps {
  events: EventHall[];
}

// Each event hall is a full-width photo with a detail panel at the middle right; on tall desktop screens the next one slides over it.
export default function EventsList({ events }: EventsListProps) {
  if (events.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">No event halls are listed right now &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="theme-ivory pb-24 md:pb-40">
      <div className="mx-auto px-6 lg:px-[6vw] space-y-16 md:space-y-24">
        {events.map((event) => (
          <article
            key={event.slug}
            className="relative bg-tulip-white md:h-[min(80vh,48rem)] md:min-h-[38rem] [@media(min-width:768px)_and_(min-height:44rem)]:sticky [@media(min-width:768px)_and_(min-height:44rem)]:top-24"
          >
            {/* the title and button below are the keyboard links; this one is for the mouse */}
            <Link
              href={`/events/${event.slug}`}
              tabIndex={-1}
              aria-hidden="true"
              className="img-zoom relative block aspect-4/3 md:absolute md:inset-0 md:aspect-auto"
            >
              <PhotoFrame src={event.images[0]} alt={event.title} fill sizes="90vw" className="object-cover" />
            </Link>

            <div
              className="relative bg-tulip-white py-8 text-left md:absolute md:right-0 md:top-1/2 md:w-[min(32rem,55%)] md:-translate-y-1/2 md:p-10"
            >
              <h2 className=" section-title text-2xl lg:text-3xl!">
                <Link href={`/events/${event.slug}`}>{event.title}</Link>
              </h2>
              <p className="subtitle  mt-4 line-clamp-3">{event.summary}</p>
              <SpecList
                className="mt-6 border-t border-golden-blue/20 pt-6"
                specs={event.setups.slice(0, 3)}
              />
              <Link href={`/events/${event.slug}`} className="btn-primary mt-8">
                View Hall
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
