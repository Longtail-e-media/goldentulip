import PhotoFrame from "@/components/ui/PhotoFrame";
import { WellnessSection, LocationHighlight } from "@/types/content";

interface FacilitiesTabsProps {
  content: WellnessSection;
  highlights: LocationHighlight[];
}

// Static facilities band: a headline, then a bento grid of image cards with the text laid over the photo.
export default function FacilitiesTabs({ content, highlights }: FacilitiesTabsProps) {
  return (
    <section className="theme-sand py-24 md:py-36">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[6vw]">
        <div className="mb-14 md:mb-20 max-w-4xl">
          <p className="section-label text-golden-blue-alt mb-6 flex items-center gap-4">
            <span className="h-px w-12 bg-tulip-yellow" />
            {content.tagline}
          </p>
          <h2 className="section-title text-golden-blue text-[clamp(2.75rem,7vw,7rem)]!">{content.headline}</h2>
        </div>

        <div className="grid md:grid-cols-6 gap-4 md:gap-6">
          {highlights.map((item, i) => (
            <article
              key={item.slug}
              // first card spans the full row, the rest split into halves / thirds
              className={`group relative overflow-hidden rounded-3xl min-h-[22rem] md:min-h-[26rem] text-tulip-white ${
                i === 0 ? "md:col-span-6 md:min-h-[32rem]" : "md:col-span-3"
              }`}
            >
              <PhotoFrame
                src={item.image}
                alt={item.title}
                fill
                sizes={i === 0 ? "90vw" : "(min-width: 768px) 45vw, 90vw"}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-golden-blue/90 via-golden-blue/30 to-transparent" />
              <span className="absolute left-5 top-5 grid place-items-center h-10 w-10 rounded-full bg-tulip-yellow text-golden-blue section-label">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                <p className="section-label text-tulip-yellow mb-3">{item.subtitle}</p>
                <h3 className="section-title text-[clamp(2rem,4vw,3.75rem)]! mb-3">{item.title}</h3>
                <p className="subtitle opacity-85 max-w-lg">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
