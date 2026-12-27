import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getDining, findDiningBySlug, getSiteInfo } from "@/lib/data";
import { buildBreadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import DiningDetail from "@/components/dining/DiningDetail";

interface DiningDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const dining = await getDining();
  return dining.map((dining) => ({ slug: dining.slug }));
}

export async function generateMetadata({ params }: DiningDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const dining = await findDiningBySlug(slug);
  if (!dining) return buildMetadata("dining", {}, `/dining/${slug}`);
  return buildMetadata(
    "dining",
    { title: dining.title, description: dining.summary, image: dining.images[0] },
    `/dining/${slug}`
  );
}

export default async function DiningDetailPage({ params }: DiningDetailPageProps) {
  const { slug } = await params;
  const dining = await findDiningBySlug(slug);
  if (!dining) notFound();

  const { contact } = await getSiteInfo();

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Dining", path: "/dining" },
            { name: dining.title, path: `/dining/${slug}` },
          ]),
        ]}
      />
      <DiningDetail dining={dining} whatsapp={contact.whatsapp} />
    </main>
  );
}
