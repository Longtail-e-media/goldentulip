import Link from "next/link";
import ScrollReveal from "@/components/ui/ScrollReveal";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { getHomeAbout, getSiteInfo } from "@/lib/data";

// About band: an overlapping photo collage beside the story, over a faded oversized "Welcome".
export default async function IntroSection() {
  const [about, { name }] = await Promise.all([getHomeAbout(), getSiteInfo()]);
  const images = about?.images.slice(0, 3) ?? [];
  const paragraphs = about?.paragraphs.slice(0, 2) ?? [
    `${name} is built around comfort and attentive service — a relaxed base whether you're passing through or staying a while.`,
  ];
  const title = about?.title ?? "A Warm Welcome, Every Time You Stay";

  const [main, second, third] = images;

  return (
    <section className="relative isolate overflow-hidden pt-24 mt:py-36">
      <p aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 -z-10 select-none text-center font-display text-[17vw] uppercase leading-none text-golden-blue/5">
        Welcome
      </p>

      <div className="mx-auto grid max-w-[88rem] items-center gap-16 px-6 lg:grid-cols-2 lg:gap-24 lg:px-[5vw]">
        {main && (
          // the padding is the room the offset frame and the overlapping photos hang into
          <div className={`relative ${second ? "pr-[18%] pb-[22%]" : "pr-5 pb-5"}`}>
            <span aria-hidden="true" className="absolute left-5 top-5 bottom-[17%] right-[13%] border-2 border-tulip-yellow" />
            <div className="relative aspect-4/5">
              <PhotoFrame src={main} alt={name} fill sizes="(min-width: 1024px) 32vw, 80vw" className="object-cover" />
            </div>
            {second && (
              <div className="absolute bottom-0 right-0 aspect-square w-[52%] border-8 border-tulip-white">
                <PhotoFrame src={second} alt={name} fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover" />
              </div>
            )}
            {third && (
              <div className="absolute right-0 top-[8%] aspect-square w-[30%] border-8 border-tulip-white">
                <PhotoFrame src={third} alt={name} fill sizes="(min-width: 1024px) 12vw, 28vw" className="object-cover" />
              </div>
            )}
          </div>
        )}

        <div className="min-w-0">
          <p className="font-display mb-4 text-2xl italic text-golden-blue-alt">About us</p>
          <ScrollReveal as="h2" className="section-title ">
            {title}
          </ScrollReveal>
          <div className="mt-8 max-w-xl space-y-4 border-l-2 border-tulip-yellow pl-6">
            {paragraphs.map((p) => (
              <p className="text-lg leading-relaxed opacity-80" key={p}>
                {p}
              </p>
            ))}
          </div>
          <Link href="/about" className="mt-10 inline-block bg-golden-blue px-10 py-4 font-semibold text-tulip-white transition-colors hover:bg-tulip-yellow hover:text-golden-blue">
            Read more
          </Link>
        </div>
      </div>
    </section>
  );
}
