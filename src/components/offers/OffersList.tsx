import Link from "next/link";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { Offer } from "@/types/content";

interface OffersListProps {
  offers: Offer[];
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
}

export default function OffersList({ offers }: OffersListProps) {
  if (offers.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">No special offers are live right now &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="theme-ivory pb-24 md:pb-40">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw] grid sm:grid-cols-2 gap-x-6 md:gap-x-12 gap-y-16 md:gap-y-24">
        {offers.map((offer, i) => (
          <Link key={offer.slug} href={`/offers/${offer.slug}`} className={`block ${i % 2 ? "sm:mt-20" : ""}`}>
            <div className={`img-zoom relative aspect-3/4 bg-brand-sand ${i % 2 ? "frame-leaf-r" : "frame-leaf"}`}>
              <PhotoFrame src={offer.image} alt={offer.title} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="pt-6 text-center">
              <p className="section-label text-[0.6rem]! opacity-60 mb-3">
                {offer.featured ? "Hot deal · " : ""}
                {formatDate(offer.startDate)} &ndash; {formatDate(offer.endDate)}
              </p>
              <h2 className="display-caps text-[clamp(1.9rem,3.2vw,3rem)]">{offer.title}</h2>
              {offer.price > 0 && <p className="section-label text-[0.62rem]! mt-3">From ${offer.price} / night</p>}
              <span className="btn-secondary mt-5">View Offer</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
