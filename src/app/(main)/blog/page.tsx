import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getBlogs } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import BlogList from "@/components/blog/BlogList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("blog", { title: "Blog" }, "/blog");
}

export default async function BlogPage() {
  const posts = await getBlogs();

  return (
    <main id="main-content">
      <Breadcrumb title="Blog" subtitle="Stories & Guides" crumbs={[{ label: "Blog" }]} />
      <BlogList posts={posts} />
    </main>
  );
}
