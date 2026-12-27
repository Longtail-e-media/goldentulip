import PhotoFrame from "@/components/ui/PhotoFrame";

interface BreadcrumbProps {
  title: string;
  subtitle?: string;
  /** Optional picture, shown in a pill frame under the title. */
  image?: string;
}

// Page header: one giant centered title in condensed capitals, a tiny label.
export default function Breadcrumb({ title, subtitle, image }: BreadcrumbProps) {
  return (
    <header className="theme-ivory relative pt-32 md:pt-40 pb-14 md:pb-20">
      <div className="max-w-[78rem] mx-auto px-6 text-center">
        <h1 className="section-title ">{title}</h1>
        {subtitle && <p className="section-label mt-5 md:mt-7 opacity-70">{subtitle}</p>}

        {image && (
          <div className="frame-pill relative mx-auto mt-12 w-full max-w-sm aspect-3/4">
            <PhotoFrame src={image} alt={title} fill sizes="24rem" className="object-cover" priority />
          </div>
        )}
      </div>
    </header>
  );
}
