import { X } from "lucide-react";
import PhotoFrame from "@/components/ui/PhotoFrame";
import AttractionsSlider from "./AttractionsSlider";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getNearbyAttractions } from "@/lib/data";

export default async function NearbyAttractionsSection() {
  const attractions = await getNearbyAttractions();

  if (attractions.length === 0) return null;

  return (
    <section className="theme-sand py-24 md:py-36 overflow-hidden">
      <div className="max-w-[88rem] mx-auto px-10">
        <AttractionsSlider
          title={
            <>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-tulip-white px-4 py-2 font-medium text-golden-blue">
                <span className="h-2 w-2 rounded-full bg-tulip-yellow" />
               Local Highlights
              </p>
              <ScrollReveal as="h2" className="section-title ">
                AROUND BHAIRAHAWA
              </ScrollReveal>
            </>
          }
        >
          {attractions.map((place, i) => (
            <figure
              key={place.title}
              // every second card is dropped a little so the row has a staggered rhythm
              className={`relative aspect-4/5 w-[82%] shrink-0 snap-start overflow-hidden rounded-[2rem] sm:w-[46%] lg:w-[calc((100%-3.75rem)/4)] ${i % 2 === 1 ? "mt-10 md:mt-14" : ""}`}
            >
              <PhotoFrame
                src={place.image}
                alt={place.title}
                fill
                sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 82vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-3xl bg-tulip-white p-5 text-golden-blue shadow-[0_16px_40px_-16px_rgba(29,54,73,0.4)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    {place.distance && <p className="mb-1 font-medium text-golden-blue-alt">{place.distance} away</p>}
                    <h3 className="font-sans text-xl font-semibold leading-tight">
                      {place.content ? (
                        <button type="button" popoverTarget={`nearby-${i}`} aria-haspopup="dialog" className="cursor-pointer text-left ">
                          {place.title}
                        </button>
                      ) : (
                        place.title
                      )}
                    </h3>
                  </div>
                  {place.mapUrl && (
                    <a
                      href={place.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Directions to ${place.title}`}
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-tulip-yellow transition-colors hover:bg-tulip-yellow-light"
                    >
                      ↗
                    </a>
                  )}
                </div>
                {place.description && <p className="mt-3 line-clamp-2 leading-relaxed opacity-70">{place.description}</p>}
              </figcaption>
              {place.content && (
                // native popover: Escape and outside click close it, no client JS
                <div
                  id={`nearby-${i}`}
                  popover="auto"
                  role="dialog"
                  aria-labelledby={`nearby-${i}-title`}
                  className="m-auto max-h-[90dvh] w-[min(92vw,64rem)] overflow-y-auto overscroll-contain bg-tulip-white text-golden-blue transition-[opacity,translate] duration-500 backdrop:bg-golden-blue/85 motion-reduce:transition-none starting:open:translate-y-6 starting:open:opacity-0"
                >
                  {/* zero-height sticky row: Close stays in reach while a short screen scrolls */}
                  <div className="sticky top-0 z-10 flex h-0 justify-end">
                    <button
                      type="button"
                      popoverTarget={`nearby-${i}`}
                      popoverTargetAction="hide"
                      aria-label="Close"
                      className="m-3 grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-tulip-white transition-colors hover:bg-tulip-yellow"
                    >
                      <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                  <div className="grid md:min-h-[32rem] md:grid-cols-[5fr_6fr]">
                    <div className="relative aspect-3/2 md:aspect-auto">
                      <PhotoFrame src={place.image} alt="" fill sizes="(min-width: 768px) 30rem, 92vw" className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center px-6 py-10 md:px-14 md:py-16">
                      {place.distance && <p className="font-display mb-3 text-xl italic text-golden-blue-alt">{place.distance} from the hotel</p>}
                      <h3 id={`nearby-${i}-title`} className="section-title text-balance">{place.title}</h3>
                      <span className="my-6 h-0.5 w-12 bg-tulip-yellow" aria-hidden="true" />
                      <div className="cms-content opacity-80" dangerouslySetInnerHTML={{ __html: place.content }} />
                      {place.mapUrl && (
                        <a href={place.mapUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 self-start">
                          Get directions
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </figure>
          ))}
        </AttractionsSlider>
      </div>
    </section>
  );
}
