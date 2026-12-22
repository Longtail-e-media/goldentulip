import Link from "next/link";
import PhotoFrame from "@/components/ui/PhotoFrame";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getAmenities } from "@/lib/data";

// The legacy homepage shows the first 8 amenities.
const SHOWN = 8;

// Hairline grid of services - tiny caps labels, no boxes (the reference never uses cards).
export default async function Amenities() {
  const amenities = (await getAmenities()).slice(0, SHOWN);
  if (amenities.length === 0) return null;

  return (
    <section className="theme-ivory py-28 md:py-44">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
        <div className="text-center mb-16 md:mb-24">
          <p className="section-label mb-6">Hotel Services</p>
          <ScrollReveal as="h2" className="section-title text-[clamp(3rem,9vw,9rem)]!">
            Facilities
          </ScrollReveal>
        </div>

        <ul className="list-unstyled grid grid-cols-2 md:grid-cols-4 border-t border-l border-brand-dark/15">
          {amenities.map((item) => (
            <li
              key={item.slug}
              className="flex flex-col items-center justify-center gap-5 py-10 md:py-14 px-4 text-center border-r border-b border-brand-dark/15"
            >
              <span className="relative block w-12 h-12 md:w-14 md:h-14">
                <PhotoFrame src={item.icon} alt="" fill sizes="56px" className="object-contain" />
              </span>
              <span className="section-label text-[0.62rem]!">{item.title}</span>
            </li>
          ))}
        </ul>

        <div className="text-center mt-14 md:mt-20">
          <Link href="/facilities" className="btn-secondary">
            All Facilities
          </Link>
        </div>
      </div>
    </section>
  );
}
