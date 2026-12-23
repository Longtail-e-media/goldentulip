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
    <section className="theme-ink py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 lg:gap-24 items-center">
        <div>
          <p className="section-label text-tulip-yellow mb-8 flex items-center gap-4">
            <span className="h-px w-12 bg-tulip-yellow" />
            About Us
          </p>
          <ScrollReveal as="h2" variant="cream" className="section-title  !leading-15 text-[clamp(2.5rem,5.5vw,3.5rem)]!">
            {title}
          </ScrollReveal>
          <div className="mt-10 max-w-lg space-y-4 opacity-80">
            {paragraphs.map((p) => (
              <p className="text-[1.3rem]" key={p}>{p}</p>
            ))}
          </div>
          <Link href="/about" className="btn-primary-light mt-10 hover:bg-tulip-yellow! hover:border-tulip-yellow!">
            Read More
          </Link>
        </div>

        {images.length > 0 && (
          <div className="grid grid-cols-2 gap-4 md:gap-6 items-center">
            {images.map((src, i) => (
              <div
                key={src}
                className={`relative ${i === 0 ? "arch aspect-3/5 row-span-2" : i === 1 ? "frame-leaf aspect-square" : "frame-pill aspect-square"}`}
              >
                <PhotoFrame src={src} alt={name} fill sizes="(min-width: 1024px) 25vw, 45vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
