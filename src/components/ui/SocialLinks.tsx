import { SocialLink } from "@/types/content";

// Round outline buttons with the CMS's Font Awesome icon (the stylesheet is loaded in the root
// layout). A profile the CMS gave no icon for falls back to its name as a plain text link.
// For use on dark sections (footer, drawer).
export default function SocialLinks({ links, className = "" }: { links: SocialLink[]; className?: string }) {
  if (links.length === 0) return null;

  return (
    <ul className={`list-unstyled flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((l) => (
        <li key={l.url}>
          <a
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={l.title}
            title={l.title}
            className={
              l.icon
                ? "grid h-10 w-10 place-items-center rounded-full border border-white/30 hover:bg-white hover:text-brand-dark transition-colors"
                : "section-label text-[0.62rem]! tracking-[0.2em]! px-2 hover:opacity-60 transition-opacity"
            }
          >
            {l.icon ? <i className={`${l.icon} text-[0.95rem]`} aria-hidden="true" /> : l.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
