import Link from "next/link";
import PhotoFrame from "@/components/ui/PhotoFrame";
import Breadcrumb from "@/components/ui/Breadcrumb";
import OfferForm from "@/components/offers/OfferForm";
import { Offer } from "@/types/content";

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });
}

interface OfferDetailProps {
  offer: Offer;
  otherOffers: Offer[];
}

export default function OfferDetail({ offer, otherOffers }: OfferDetailProps) {
  return (
    <>
      <Breadcrumb
        title={offer.title}
        subtitle="Special Offer"
      />
      <section className="theme-ivory pb-24 md:pb-40">
        <div className="mx-auto px-6 lg:px-[6vw] space-y-16 md:space-y-24 grid lg:grid-cols-2 gap-14 lg:gap-[7vw] items-start">
          <div>
            <div className="relative aspect-3/4 w-full mx-auto bg-mist-deep mb-12">
              <PhotoFrame src={offer.image} alt={offer.title} fill sizes="(min-width: 1024px) 28rem, 100vw" className="object-cover" priority />
            </div>

            <p className="section-label text-base! opacity-70 mb-4">
              {formatDate(offer.startDate)} &ndash; {formatDate(offer.endDate)}
            </p>
            {offer.price > 0 && (
              <p className="display-caps text-[clamp(1.75rem,2.6vw,2.5rem)] mb-6">${offer.price} <span className="section-label text-base! opacity-60">/ night</span></p>
            )}
            <div className="cms-content subtitle opacity-80" dangerouslySetInnerHTML={{ __html: offer.description }} />
          </div>

          <div className="theme-sand p-6 md:p-10">
            <p className="section-label mb-4 opacity-70">Reserve Your Stay</p>
            <h2 className="section-title text-[clamp(2rem,3.4vw,3.25rem)]! mb-8">Interested in this offer?</h2>

            <OfferForm title={offer.title} rate={offer.rate} endDate={offer.endDate} />
          </div>
        </div>
      </section>

      {otherOffers.length > 0 && (
        <section className="theme-sand py-24 md:py-40">
          <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
            <div className="text-center mb-14 md:mb-24">
              <p className="section-label mb-6 opacity-70">Continue</p>
              <h2 className="section-title text-[clamp(2.75rem,8vw,8rem)]!">Other Offers</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-14 md:gap-10">
              {otherOffers.map((o) => (
                <Link key={o.slug} href={`/offers/${o.slug}`} className="block text-center">
                  <div className="relative aspect-3/4">
                    <PhotoFrame src={o.image} alt={o.title} fill sizes="(min-width: 768px) 28vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="display-caps text-[clamp(1.6rem,2.3vw,2.2rem)] mt-6">{o.title}</h3>
                  {o.price > 0 && <p className="section-label text-base! opacity-60 mt-2">From ${o.price} / night</p>}
                </Link>
              ))}
            </div>
            <div className="text-center mt-16 md:mt-24">
              <Link href="/offers" className="btn-primary transition-none!">
                All Offers
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
