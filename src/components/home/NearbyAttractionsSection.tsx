import PhotoFrame from "@/components/ui/PhotoFrame";
import AttractionsSlider from "./AttractionsSlider";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getNearbyAttractions } from "@/lib/data";

export default async function NearbyAttractionsSection() {
  const attractions = await getNearbyAttractions();

  if (attractions.length === 0) return null;

  return (
    <section className="theme-sand py-24 md:py-36 overflow-hidden">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[6vw]">
        <AttractionsSlider
          title={
            <>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-tulip-white px-4 py-2 font-medium text-golden-blue">
                <span className="h-2 w-2 rounded-full bg-tulip-yellow" />
                Explore Around
              </p>
              <ScrollReveal as="h2" className="section-title leading-[1.15]! text-[clamp(2.75rem,6vw,6rem)]!">
                Nearby Attractions
              </ScrollReveal>
            </>
          }
        >
          {attractions.map((place, i) => (
            <figure
              key={place.title}
              // every second card is dropped a little so the row has a staggered rhythm
              className={`relative aspect-4/5 w-[82%] shrink-0 snap-start overflow-hidden rounded-[2rem] sm:w-[46%] lg:w-[31%] ${i % 2 === 1 ? "mt-10 md:mt-14" : ""}`}
            >
              <PhotoFrame
                src={place.image}
                alt={place.title}
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-3 bottom-3 rounded-3xl bg-tulip-white p-5 text-golden-blue shadow-[0_16px_40px_-16px_rgba(29,54,73,0.4)]">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    {place.distance && <p className="mb-1 font-medium text-golden-blue-alt">{place.distance} away</p>}
                    <h3 className="font-sans text-xl font-semibold leading-tight">{place.title}</h3>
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
                {place.description && <p className="mt-3 leading-relaxed opacity-70">{place.description}</p>}
              </figcaption>
            </figure>
          ))}
        </AttractionsSlider>
      </div>
    </section>
  );
}
