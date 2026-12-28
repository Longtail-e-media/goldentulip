import PhotoFrame from "@/components/ui/PhotoFrame";
import Link from "next/link";
import { BlogPost } from "@/types/content";

interface BlogListProps {
  posts: BlogPost[];
}

export default function BlogList({ posts }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">No stories have been published yet &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="theme-ivory pb-24 md:pb-40">
      <div className="mx-auto px-6 lg:px-[6vw] space-y-16 md:space-y-24 grid md:grid-cols-3 gap-x-10 gap-y-16 md:gap-y-24">
        {posts.map((post) => (
          <article key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="img-zoom block relative aspect-4/5 overflow-hidden bg-mist-deep">
              <PhotoFrame src={post.image} alt={post.title} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </Link>
            <div className="pt-6">
              <p className="section-label text-base! opacity-60 mb-3">
                {new Date(post.date).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" })}
              </p>
              <h2 className="display-caps text-xl! mb-4 font-semibold!">
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p className="text-lg opacity-65 mb-5 line-clamp-3">{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} className="btn-secondary text-sm!">
                Read More
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
