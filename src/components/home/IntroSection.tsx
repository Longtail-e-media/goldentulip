import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { getHomeAbout, getSiteInfo } from "@/lib/data";

// "The concept" band in the reference's style: a tiny label, one big centered condensed-caps
// statement, a short centered paragraph - and below it up to three photos in leaf and arch frames.
export default async function IntroSection() {
  const [about, { name }] = await Promise.all([getHomeAbout(), getSiteInfo()]);
  const images = about?.images.slice(0, 3) ?? [];
  const paragraphs = about?.paragraphs.slice(0, 2) ?? [
    `${name} is built around comfort and attentive service — a relaxed base whether you're passing through or staying a while.`,
  ];
  const title = about?.title ?? "A Warm Welcome, Every Time You Stay";

  return (
    <section className="theme-ivory pt-28 md:pt-24 pb-20 md:pb-24">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="section-label mb-8 md:mb-10">About Us</p>
        <ScrollReveal as="h2" className="section-title text-[clamp(2.5rem,6.4vw,6.25rem)]!">
          {title}
        </ScrollReveal>
        <div className="mt-10 md:mt-14 mx-auto max-w-xl space-y-4 subtitle opacity-75">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Link href="/about" className="btn-secondary mt-10 md:mt-12">
          Read More
        </Link>
      </div>

      {images.length > 0 && (
        <div className="max-w-6xl mx-auto px-6 mt-20 md:mt-32 grid grid-cols-3 gap-3 md:gap-10 items-end">
          {images.map((src, i) => (
            <div
              key={src}
              className={`relative ${i === 1 ? "arch aspect-3/5" : i === 0 ? "frame-leaf aspect-3/4" : "frame-leaf-r aspect-3/4"}`}
            >
              <PhotoFrame src={src} alt={name} fill sizes="(min-width: 1024px) 30vw, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
