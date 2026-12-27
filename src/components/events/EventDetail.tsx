import PhotoFrame from "@/components/ui/PhotoFrame";
import EventEnquiry from "@/components/events/EventEnquiry";
import { EventHall } from "@/types/content";

interface EventDetailProps {
  event: EventHall;
  /** Digits only (from the CMS), for the wa.me link. */
  whatsapp: string;
}

// Hall page: photo grid, then name, story and capacities beside a sticky enquiry box.
export default function EventDetail({ event, whatsapp }: EventDetailProps) {
  const whatsappHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to enquire about booking ${event.title}.`
  )}`;
  const [cover, ...rest] = event.images;

  return (
    <section className="theme-ivory pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-[4vw]">
        {/* big photo on the left, the others stacked beside it */}
        <div className={`grid gap-3 md:h-[70vh] md:min-h-[30rem] ${rest.length > 0 ? "md:grid-cols-[2fr_1fr]" : ""}`}>
          <div className="relative aspect-4/3 md:aspect-auto">
            <PhotoFrame src={cover} alt={event.title} fill sizes="(min-width: 768px) 60vw, 90vw" className="object-cover" priority />
          </div>
          {rest.length > 0 && (
            <div className="grid min-h-0 auto-cols-[60%] grid-flow-col gap-3 overflow-auto md:auto-cols-auto md:grid-flow-row md:auto-rows-[minmax(calc(50%-0.375rem),1fr)]">
              {rest.map((src, i) => (
                <div key={src} className="relative aspect-4/3 md:aspect-auto">
                  <PhotoFrame src={src} alt={`${event.title}, photo ${i + 2}`} fill sizes="(min-width: 768px) 30vw, 60vw" className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="grid gap-12 pt-12 md:pt-16 lg:grid-cols-[1fr_22rem] lg:gap-20">
          <div className="min-w-0">
            <h1 className="section-title mb-8 text-[clamp(2.5rem,5vw,4.5rem)]!">{event.title}</h1>
            <div className="cms-content subtitle md:text-lg" dangerouslySetInnerHTML={{ __html: event.description }} />

            {event.setups.length > 0 && (
              <>
                <h2 className="display-caps mt-12 mb-4 text-3xl">Capacity</h2>
                <dl className="border-t border-golden-blue/20">
                  {event.setups.map((setup) => (
                    <div key={setup.label} className="flex justify-between gap-6 border-b border-golden-blue/20 py-4">
                      <dt>{setup.label}</dt>
                      <dd className="font-semibold">{setup.value}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>

          <aside className="h-fit bg-golden-blue p-8 text-tulip-white lg:sticky lg:top-28">
            <h2 className="display-caps mb-4 text-3xl">Book this hall</h2>
            {event.amenities.length > 0 && (
              <ul className="list-unstyled mb-6">
                {event.amenities.map((amenity) => (
                  <li key={amenity} className="border-b border-tulip-white/20 py-3">
                    {amenity}
                  </li>
                ))}
              </ul>
            )}
            <p className="mb-8 opacity-80">Send us your date and guest count.</p>
            <EventEnquiry hallName={event.title} image={cover} />
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-5 block text-center underline underline-offset-4">
              Enquire via WhatsApp
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
