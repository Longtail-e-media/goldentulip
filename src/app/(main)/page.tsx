import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getSlideshow, getHighlights, getTestimonials, getPopupSlides } from "@/lib/data";

import Popup from "@/components/home/Popup";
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
  const [slideshow, highlights, testimonials, popupSlides] = await Promise.all([
    getSlideshow(),
    getHighlights(),
    getTestimonials(),
    getPopupSlides(),
  ]);

  return (
    <main id="main-content" className="flex flex-col">
      <Popup slides={popupSlides} />
      <HeroSection slideshow={slideshow} />
      <IntroSection />
      <RoomsPreview />
      {highlights.length > 0 && <FacilitiesTabs highlights={highlights.slice(0, 4)} />}
      <Amenities />
      <NearbyAttractionsSection />
      <Testimonials testimonials={testimonials} />
      <LatestNews />
      <ExperienceMarquee />
    </main>
  );
}
