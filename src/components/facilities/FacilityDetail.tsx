import PhotoFrame from "@/components/ui/PhotoFrame";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { Facility } from "@/types/content";

interface FacilityDetailProps {
  facility: Facility;
}

// CMS "services" carry a pictogram, not a photo, so it sits contained inside a circle on sand
// rather than cropped full-bleed.
export default function FacilityDetail({ facility }: FacilityDetailProps) {
  return (
    <>
      <Breadcrumb
        title={facility.title}
        subtitle={facility.tagline || "Hotel Services"}
        crumbs={[{ label: "Facilities", href: "/facilities" }, { label: facility.title }]}
      />
      <section className="theme-ivory pb-24 md:pb-40">
        <div className="max-w-3xl mx-auto px-6">
          <div className="frame-pill relative mx-auto aspect-square w-full max-w-[13rem] bg-brand-sand mb-14 md:mb-20">
            <PhotoFrame
              src={facility.images[0]}
              alt={facility.title}
              fill
              sizes="13rem"
              className="object-contain p-[24%]"
              priority
            />
          </div>
          <div className="cms-content subtitle opacity-80" dangerouslySetInnerHTML={{ __html: facility.description }} />
        </div>
      </section>
    </>
  );
}
