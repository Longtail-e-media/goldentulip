import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getArticlePages, findArticleBySlug } from "@/lib/data";
import { buildBreadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumb from "@/components/ui/Breadcrumb";
import PhotoFrame from "@/components/ui/PhotoFrame";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

// Every `article_all` CMS article that has no page of its own (About Us, Experience, ...) is served
// here at /<slug>. Fixed routes (/rooms, /blog, ...) win over this one; a slug the CMS does not
// have is a 404 - there is no static copy to fall back to.
export async function generateStaticParams() {
  return (await getArticlePages()).map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await findArticleBySlug(slug);
  if (!article) return buildMetadata("article", {}, `/${slug}`);
  return buildMetadata(
    "article",
    {
      title: article.metaTitle || article.title,
      description: article.metaDescription || undefined,
      image: article.image || undefined,
    },
    `/${slug}`
  );
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = await findArticleBySlug(slug);
  if (!article) notFound();

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: article.title, path: `/${slug}` },
          ]),
        ]}
      />
      <Breadcrumb title={article.title} subtitle={article.subtitle} crumbs={[{ label: article.title }]} />

      <section className="theme-ivory pb-24 md:pb-40">
        <div className="cms-content subtitle max-w-[88rem]" dangerouslySetInnerHTML={{ __html: article.content }} />
      </section>
    </main>
  );
}
