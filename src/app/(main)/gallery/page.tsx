import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getGalleryImages } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("gallery", { title: "Gallery" }, "/gallery");
}

export default async function GalleryPage() {
  const images = await getGalleryImages();

  return (
    <main id="main-content">
      <Breadcrumb title="VISUAL JOURNEY" subtitle="Thoughtful interiors and warm hospitality" />
      <GalleryGrid images={images} />
    </main>
  );
}
