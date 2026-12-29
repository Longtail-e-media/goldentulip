import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getFacilities } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import FacilitiesList from "@/components/facilities/FacilitiesList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("facilities", { title: "Facilities" }, "/facilities");
}

export default async function FacilitiesPage() {
  const facilities = await getFacilities();

  return (
    <main id="main-content">
      <Breadcrumb title="FACILITIES & SERVICES" subtitle="Designed for comfort, convenience, and care" />
      <FacilitiesList facilities={facilities} />
    </main>
  );
}
