import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getSlideshow, getHighlights, getTestimonials } from "@/lib/data";

import HeroSection from "@/components/home/HeroSection";
import IntroSection from "@/components/home/IntroSection";
import ExperienceMarquee from "@/components/home/ExperienceMarquee";
import RoomsPreview from "@/components/home/RoomsPreview";
import FacilitiesTabs from "@/components/home/FacilitiesTabs";
import Amenities from "@/components/home/Amenities";
import NearbyAttractionsSection from "@/components/home/NearbyAttractionsSection";
import Testimonials from "@/components/home/Testimonials";
import LatestNews from "@/components/home/LatestNews";
import CtaBand from "@/components/home/CtaBand";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("home", {}, "/");
}

// Same split as the daashotel reference: server sections fetch their own data (see each
// component); only the client components that need props are fed from here.
export default async function Home() {
  const [slideshow, highlights, testimonials] = await Promise.all([
    getSlideshow(),
    getHighlights(),
    getTestimonials(),
  ]);
  // The first highlight gets the big scroll-reveal; the rest follow as image/text rows.
  const [feature, ...rest] = highlights;

  return (
    <main id="main-content" className="flex flex-col">
      <HeroSection slideshow={slideshow} />
      <IntroSection />
      <ExperienceMarquee />
      <RoomsPreview />
      {feature && (
        <FacilitiesTabs
          content={{ tagline: feature.subtitle, headline: feature.title }}
          highlights={rest}
        />
      )}
      <Amenities />
      <NearbyAttractionsSection />
      <Testimonials testimonials={testimonials} />
      <LatestNews />
      <CtaBand />
    </main>
  );
}
