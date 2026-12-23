import Link from "next/link";
import PhotoFrame from "@/components/ui/PhotoFrame";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getAmenities } from "@/lib/data";

// The legacy homepage shows the first 8 amenities.
const SHOWN = 8;

// Split layout: a sticky intro on the left, a two-column list of rounded rows on the right.
export default async function Amenities() {
  const amenities = (await getAmenities()).slice(0, SHOWN);
  if (amenities.length === 0) return null;

  return (
    <section className="py-24 md:py-36">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[6vw]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between mb-14 md:mb-20">
          <div className="max-w-3xl">
            <p className="section-label mb-6">Hotel Services</p>
            <ScrollReveal as="h2" className="section-title leading-[1.1]! text-[clamp(2.75rem,6vw,6rem)]!">
              Everything you need, all in one place
            </ScrollReveal>
          </div>

          <Link href="/facilities" className="self-start md:self-auto border-b border-current pb-1 text-base font-medium hover:opacity-60 transition-opacity">
            All facilities →
          </Link>
        </div>

        <ul className="list-unstyled grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-2">
          {amenities.map((item) => (
            <li key={item.slug} className="flex items-center gap-4 border-t border-current/15 py-6">
              <span className="relative block h-8 w-8 shrink-0">
                <PhotoFrame src={item.icon} alt="" fill sizes="32px" className="object-contain" />
              </span>
              <span className="text-lg font-medium leading-snug">{item.title}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
