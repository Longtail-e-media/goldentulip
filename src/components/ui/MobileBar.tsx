import MenuLink from "./MenuLink";
import PhotoFrame from "./PhotoFrame";
import { NavItem } from "@/types/content";

// Phone-only bar pinned to the bottom edge, from CMS menu type 3 (icon + label per item). It sits
// under the side drawer (z-50) and the Footer pads itself to clear it.
export default function MobileBar({ items }: { items: NavItem[] }) {
  if (items.length === 0) return null;

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-40 md:hidden bg-brand-ivory/95 text-brand-dark backdrop-blur-md border-t border-brand-dark/10 pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="list-unstyled flex">
        {items.map((item) => (
          <li key={item.href} className="flex-1">
            <MenuLink
              href={item.href}
              external={item.external}
              className="flex h-16 flex-col items-center justify-center gap-1.5 section-label text-[0.58rem]! tracking-[0.16em]! opacity-70"
              activeClassName="opacity-100!"
            >
              {item.image && (
                <span className="relative block h-[1.3rem] w-[1.3rem]">
                  <PhotoFrame src={item.image} alt="" fill sizes="21px" className="object-contain" />
                </span>
              )}
              {item.label}
            </MenuLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
