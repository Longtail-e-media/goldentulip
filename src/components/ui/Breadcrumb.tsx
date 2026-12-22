import Link from "next/link";
import PhotoFrame from "@/components/ui/PhotoFrame";

interface Crumb {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  title: string;
  subtitle?: string;
  crumbs?: Crumb[];
  /** Optional picture, shown in a pill frame under the title. */
  image?: string;
}

// Page header: horizontal trail, one giant centered title in condensed capitals, a tiny label.
export default function Breadcrumb({ title, subtitle, crumbs = [], image }: BreadcrumbProps) {
  const trail = [{ label: "Home", href: "/" }, ...crumbs];

  return (
    <header className="theme-ivory relative pt-32 md:pt-40 pb-14 md:pb-20">
      <div className="max-w-[78rem] mx-auto px-6 text-center">
        <nav aria-label="Breadcrumb" className="mb-6 md:mb-8 flex flex-wrap justify-center gap-x-3 section-label text-[0.6rem]!">
          {trail.map((c, i) => (
            <span key={c.label} className="flex gap-3">
              {i > 0 && (
                <span aria-hidden="true" className="opacity-40">
                  /
                </span>
              )}
              {c.href ? (
                <Link href={c.href} className="opacity-50 hover:opacity-100 transition-opacity">
                  {c.label}
                </Link>
              ) : (
                <span>{c.label}</span>
              )}
            </span>
          ))}
        </nav>

        <h1 className="section-title text-[clamp(3rem,10.5vw,9.5rem)]!">{title}</h1>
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
