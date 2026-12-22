import PhotoFrame from "@/components/ui/PhotoFrame";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getNearbyAttractions } from "@/lib/data";

export default async function NearbyAttractionsSection() {
  const attractions = await getNearbyAttractions();

  if (attractions.length === 0) return null;

  return (
    <section className="theme-sand py-28 md:py-44">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
        <div className="text-center mb-16 md:mb-28">
          <p className="section-label mb-6">Explore Around</p>
          <ScrollReveal as="h2" className="section-title text-[clamp(3rem,9vw,9rem)]!">
            Nearby Attractions
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 md:gap-x-8 gap-y-14 md:gap-y-20">
          {attractions.map((place, i) => (
            <figure key={place.title} className={i % 2 === 1 ? "md:mt-16" : ""}>
              <div className="img-zoom relative aspect-3/4 overflow-hidden">
                <PhotoFrame
                  src={place.image}
                  alt={place.title}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="pt-5">
                {place.distance && <p className="section-label text-[0.58rem]! opacity-60 mb-2">{place.distance} away</p>}
                <h3 className="display-caps text-[clamp(1.3rem,1.9vw,1.75rem)]">{place.title}</h3>
                {place.description && <p className="text-xs opacity-65 mt-2">{place.description}</p>}
                {place.mapUrl && (
                  <a
                    href={place.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="section-label text-[0.6rem]! mt-4 inline-block border-b border-current pb-0.5 hover:opacity-60 transition-opacity"
                  >
                    Get directions
                  </a>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
