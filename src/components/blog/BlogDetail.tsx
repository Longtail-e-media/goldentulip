import PhotoFrame from "@/components/ui/PhotoFrame";
import Link from "next/link";
import { SITE_URL } from "@/config/site";
import { BlogPost } from "@/types/content";

interface BlogDetailProps {
  post: BlogPost;
  recentPosts: BlogPost[];
}

const formatDate = (d: string) => new Date(d).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" });

export default function BlogDetail({ post, recentPosts }: BlogDetailProps) {
  // Facebook reads the title and picture from this address itself, so it has to be the public one.
  const shareHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(`${SITE_URL}/blog/${post.slug}`)}`;

  return (
    <>
      <section className="theme-ivory pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto px-6 lg:px-[5vw] grid  gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16">
          {/* share rail: right of the story on desktop, below it on phones */}
          <aside className="order-last h-fit border-t border-golden-blue/15 pt-6 lg:sticky lg:top-28">
            <p className="mb-3 opacity-70">Share this story</p>
            <a href={shareHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#1877f2] px-5 py-3 font-semibold text-white">
              <i className="fa-brands fa-facebook-f" aria-hidden="true" />
              Facebook
            </a>

            {recentPosts.length > 0 && (
              <div className="mt-10 border-t border-golden-blue/15 pt-6">
                <h2 className="display-caps mb-4 text-2xl">Recent stories</h2>
                <ul className="list-unstyled space-y-4">
                  {recentPosts.map((p) => (
                    <li key={p.slug}>
                      <Link href={`/blog/${p.slug}`} className="flex items-center gap-4">
                        <span className="relative block h-20 w-20 shrink-0">
                          <PhotoFrame src={p.image} alt={p.title} fill sizes="80px" className="object-cover" />
                        </span>
                        <span className="min-w-0">
                          <span className="block font-semibold leading-snug">{p.title}</span>
                          <span className="mt-1 block text-sm opacity-70">{formatDate(p.date)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>

          <article className="min-w-0">
            <h1 className="section-title text-[clamp(2rem,4vw,3.25rem)]!">{post.title}</h1>
            <p className="font-display mt-4 text-xl italic opacity-70">{[formatDate(post.date), post.author].filter(Boolean).join(", ")}</p>
            {post.image && (
              <div className="relative my-10 aspect-16/9">
                <PhotoFrame src={post.image} alt={post.title} fill sizes="(min-width: 1024px) 50rem, 100vw" className="object-cover" priority />
              </div>
            )}
            <div className="cms-content subtitle md:text-lg" dangerouslySetInnerHTML={{ __html: post.content }} />
            <Link href="/blog" className="mt-12 inline-block underline underline-offset-4">
              Back to blog
            </Link>
          </article>
        </div>

      </section>
    </>
  );
}
