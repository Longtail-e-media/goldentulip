import Link from "next/link";
import { getSiteInfo } from "@/lib/data";

// Closing call-to-action: dark band, one big centered statement with a script accent word,
// and an outlined pill (the reference ends each section with the same restrained CTA).
export default async function CtaBand() {
  const { shortName } = await getSiteInfo();
  return (
    <section className="theme-sand py-32 md:py-52">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="section-label mb-8">Reserve</p>
        <h2 className="section-title text-[clamp(3rem,9vw,9.5rem)]!">
          Ready for your <span className="accent-word">{shortName}</span> stay?
        </h2>
        <Link href="/rooms" className="btn-primary mt-12 md:mt-16">
          Book Your Stay
        </Link>
      </div>
    </section>
  );
}
