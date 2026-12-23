import PhotoFrame from "@/components/ui/PhotoFrame";
import Link from "next/link";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { BlogPost } from "@/types/content";

interface BlogDetailProps {
  post: BlogPost;
  recentPosts: BlogPost[];
}

export default function BlogDetail({ post, recentPosts }: BlogDetailProps) {
  const date = new Date(post.date).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <>
      <Breadcrumb
        title={post.title}
        subtitle={[date, post.author].filter(Boolean).join(" · ")}
        crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
      />

      <section className="theme-ivory pb-24 md:pb-40">
        <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
          <div className="relative aspect-16/9 w-full overflow-hidden bg-mist-deep mb-16 md:mb-24">
            <PhotoFrame src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 82vw, 100vw" className="object-cover" priority />
          </div>

          <div className="grid md:grid-cols-3 gap-14 md:gap-[6vw]">
            <article className="md:col-span-2">
              <div className="cms-content subtitle opacity-80" dangerouslySetInnerHTML={{ __html: post.content }} />
              <Link href="/blog" className="btn-secondary mt-12">
                Back to Blog
              </Link>
            </article>

            {recentPosts.length > 0 && (
              <aside className="md:sticky md:top-28 h-fit">
                <h2 className="section-label mb-5 opacity-70">Recent Stories</h2>
                <ul className="list-unstyled border-t border-golden-blue/15">
                  {recentPosts.map((p) => (
                    <li key={p.slug} className="border-b border-golden-blue/15">
                      <Link href={`/blog/${p.slug}`} className="flex items-center gap-4 py-4 hover:opacity-60 transition-opacity">
                        <span className="relative w-16 h-20 shrink-0 overflow-hidden bg-mist-deep">
                          <PhotoFrame src={p.image} alt={p.title} fill sizes="64px" className="object-cover" />
                        </span>
                        <span className="display-caps text-[1.3rem]">{p.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
