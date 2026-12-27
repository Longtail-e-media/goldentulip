import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getDining } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import DiningList from "@/components/dining/DiningList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("dining", { title: "Dining" }, "/dining");
}

export default async function DiningPage() {
  const dining = await getDining();

  return (
    <main id="main-content">
      <Breadcrumb title="Dining" subtitle="Food & Drinks" />
      <DiningList dining={dining} />
    </main>
  );
}
