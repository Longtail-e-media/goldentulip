import PhotoFrame from "@/components/ui/PhotoFrame";
import { Facility } from "@/types/content";

interface FacilitiesListProps {
  facilities: Facility[];
}

// CMS "services" carry a small pictogram, so each one gets a compact hairline cell (icon, title,
// one-line tagline, the one-sentence description) instead of a big picture frame.
export default function FacilitiesList({ facilities }: FacilitiesListProps) {
  if (facilities.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">No facilities are listed right now &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="theme-ivory pb-24 md:pb-40">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
        <ul className="list-unstyled grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-brand-dark/15">
          {facilities.map((facility, i) => (
            <li key={facility.slug} className="border-r border-b border-brand-dark/15">
              <div
                className="group flex h-full flex-col p-8 md:p-10 transition-colors duration-500 hover:bg-brand-sand"
              >
                <div className="flex items-start justify-between">
                  <span className="relative block w-16 h-16 md:w-[4.5rem] md:h-[4.5rem] rounded-full bg-brand-sand transition-colors duration-500 group-hover:bg-brand-ivory">
                    <PhotoFrame
                      src={facility.images[0]}
                      alt=""
                      fill
                      sizes="72px"
                      className="object-contain p-[24%]"
                    />
                  </span>
                  <span className="section-label text-[0.6rem]! opacity-40">{String(i + 1).padStart(2, "0")}</span>
                </div>

                <h2 className="display-caps text-[clamp(1.7rem,2.3vw,2.2rem)] mt-8">{facility.title}</h2>
                {facility.tagline && <p className="section-label text-[0.58rem]! opacity-60 mt-3">{facility.tagline}</p>}
                {facility.summary && <p className="subtitle opacity-70 mt-4">{facility.summary}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
