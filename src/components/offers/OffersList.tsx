import Link from "next/link";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { Offer } from "@/types/content";

interface OffersListProps {
  offers: Offer[];
}

export function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
}

// Three tall photo cards per row, title and dates over the photo.
export default function OffersList({ offers }: OffersListProps) {
  if (offers.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">No special offers are live right now &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="theme-ivory pb-24 md:pb-32">
      <ul className="list-unstyled mx-auto grid max-w-[88rem] gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-[4vw]">
        {offers.map((offer) => (
          <li key={offer.slug}>
            <Link href={`/offers/${offer.slug}`} className="relative flex h-full min-h-[30rem] items-end text-tulip-white">
              <PhotoFrame src={offer.image} alt={offer.title} fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw" className="object-cover" />
              <div className="absolute inset-0 bg-linear-to-t from-golden-blue/90 via-golden-blue/35 to-transparent" />

              <div className="relative flex w-full flex-col gap-5 p-6">
                <div className="min-w-0">
                  <p className="font-display mb-2 text-xl italic text-tulip-yellow">
                    {offer.featured ? "Hot deal, " : ""}
                    {formatDate(offer.startDate)} to {formatDate(offer.endDate)}
                  </p>
                  <h2 className="section-title text-[clamp(1.75rem,2.5vw,2.5rem)]!">{offer.title}</h2>
                  {offer.price > 0 && <p className="mt-3 font-semibold">From ${offer.price} / night</p>}
                </div>
                <span className="btn-primary-light self-start">View offer</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
