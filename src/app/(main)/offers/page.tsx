import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getOffers } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import OffersList from "@/components/offers/OffersList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("offers", { title: "Special Offers" }, "/offers");
}

export default async function OffersPage() {
  const offers = await getOffers();

  return (
    <main id="main-content">
      <Breadcrumb title="SPECIAL OFFERS" subtitle="Curated stays and exclusive value" />
      <OffersList offers={offers} />
    </main>
  );
}
