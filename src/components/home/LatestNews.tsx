import PhotoFrame from "@/components/ui/PhotoFrame";
import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { getBlogs } from "@/lib/data";

export default async function LatestNews() {
  const posts = (await getBlogs()).slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="theme-ivory py-28 md:py-44 border-t border-brand-dark/10">
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
        <div className="text-center mb-16 md:mb-28">
          <p className="section-label mb-6">Latest Stories</p>
          <ScrollReveal as="h2" className="section-title text-[clamp(3rem,9vw,9rem)]!">
            From Our Blog
          </ScrollReveal>
        </div>

        <div className="grid md:grid-cols-3 gap-14 md:gap-10">
          {posts.map((post) => (
            <article key={post.slug}>
              <Link href={`/blog/${post.slug}`} className="img-zoom block relative aspect-4/5 overflow-hidden">
                <PhotoFrame
                  src={post.image}
                  alt={post.title}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover"
                />
              </Link>
              <div className="pt-6">
                <p className="section-label text-[0.6rem]! opacity-60 mb-3">
                  {new Date(post.date).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" })}
                </p>
                <h3 className="display-caps text-[clamp(1.6rem,2.3vw,2.2rem)] mb-4">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="text-xs opacity-65 mb-5 line-clamp-3">{post.excerpt}</p>
                <Link href={`/blog/${post.slug}`} className="btn-secondary">
                  Read More
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-20 md:mt-28">
          <Link href="/blog" className="btn-primary">
            All Posts
          </Link>
        </div>
      </div>
    </section>
  );
}
