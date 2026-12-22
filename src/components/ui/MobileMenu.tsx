"use client";

import { useEffect } from "react";
import Link from "next/link";
import MenuLink from "./MenuLink";
import SocialLinks from "./SocialLinks";
import { NavItem, SiteInfo, SocialLink } from "@/types/content";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  info: SiteInfo;
  nav: NavItem[];
  social: SocialLink[];
}

// Side drawer on every screen size: a dimmed backdrop (click to close) and an ink panel that
// slides in from the right with the page links, the room sub-links, and contact details.
export default function MobileMenu({ open, onClose, info, nav, social }: MobileMenuProps) {
  const { contact, address } = info;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open} inert={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 cursor-pointer bg-black/55 backdrop-blur-[2px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        role="dialog"
        aria-label="Menu"
        className={`theme-ink absolute right-0 top-0 h-full w-full sm:w-[30rem] overflow-y-auto flex flex-col px-7 md:px-12 py-7 transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="display-caps text-[1.5rem]">{info.name}</span>
          <button onClick={onClose} aria-label="Close menu" className="relative w-9 h-9">
            <span className="absolute left-1/2 top-1/2 block h-px w-6 -translate-x-1/2 rotate-45 bg-current" />
            <span className="absolute left-1/2 top-1/2 block h-px w-6 -translate-x-1/2 -rotate-45 bg-current" />
          </button>
        </div>

        <nav className="flex-1 py-6 md:py-7">
          <ul className="list-unstyled">
            {nav.map((item) => (
              <li key={item.href} className="border-b border-white/10 py-2.5 md:py-3.5">
                <MenuLink
                  href={item.href}
                  external={item.external}
                  onClick={onClose}
                  className="display-caps text-[clamp(2rem,4vw,2.75rem)] inline-block hover:translate-x-2 transition-transform duration-300"
                  activeClassName="text-gold!"
                >
                  {item.label}
                </MenuLink>
                {item.children && (
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
                    {item.children.map((c) => (
                      <MenuLink
                        key={c.href}
                        href={c.href}
                        external={c.external}
                        onClick={onClose}
                        className="section-label text-[0.58rem]! tracking-[0.16em]! opacity-60 hover:opacity-100 transition-opacity"
                      >
                        {c.label}
                      </MenuLink>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-4 md:space-y-5 section-label text-[0.62rem]! tracking-[0.16em]! leading-relaxed">
          <p>
            <span className="block opacity-50 mb-1">Find us</span>
            {address.line1}, {address.city}
          </p>
          <p>
            {contact.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/[^\d+]/g, "")}`} className="block">
                {p}
              </a>
            ))}
            <a href={`mailto:${contact.email}`} className="block normal-case! tracking-normal! text-[0.8rem]! mt-1">
              {contact.email}
            </a>
          </p>
          <SocialLinks links={social} />
          <Link href="/rooms" onClick={onClose} className="btn-primary-light w-full">
            Book now
          </Link>
        </div>
      </aside>
    </div>
  );
}
