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
        className={`theme-ink absolute right-0 top-0 h-full w-full sm:w-[28rem] overflow-y-auto flex flex-col shadow-2xl border-l border-tulip-yellow/30 transition-transform duration-600 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-8 md:px-10 h-[4.5rem] md:h-24 shrink-0 border-b border-white/10">
          <span className="section-label text-base! tracking-[0.34em]! text-tulip-yellow-light">Menu</span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="relative w-11 h-11 rounded-full border border-white/20 hover:border-tulip-yellow-light hover:rotate-90 transition-all duration-300"
          >
            <span className="absolute left-1/2 top-1/2 block h-px w-4 -translate-x-1/2 rotate-45 bg-current" />
            <span className="absolute left-1/2 top-1/2 block h-px w-4 -translate-x-1/2 -rotate-45 bg-current" />
          </button>
        </div>

        <nav className="flex-1 px-8 md:px-10 py-6">
          <ul className="list-unstyled">
            {nav.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${150 + i * 55}ms` : "0ms" }}
                className={`border-b border-white/10 py-3.5 transition-all duration-500 ${open ? "opacity-100 translate-x-0" : "opacity-0 translate-x-6"}`}
              >
                <div className="flex items-baseline gap-4 group">
                  <span className="section-label text-base! tracking-[0.2em]! text-tulip-yellow-light w-6 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <MenuLink
                    href={item.href}
                    external={item.external}
                    onClick={onClose}
                    className="display-caps text-[clamp(1.7rem,3.4vw,2.2rem)] hover:text-tulip-yellow-light hover:translate-x-2 transition-all duration-300"
                    activeClassName="text-tulip-yellow-light!"
                  >
                    {item.label}
                  </MenuLink>
                </div>
                {item.children && (
                  <div className="mt-2.5 pl-10 flex flex-wrap gap-x-5 gap-y-1.5">
                    {item.children.map((c) => (
                      <MenuLink
                        key={c.href}
                        href={c.href}
                        external={c.external}
                        onClick={onClose}
                        className="section-label text-base! tracking-[0.16em]! opacity-60 hover:opacity-100 hover:text-tulip-yellow-light transition-all"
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

        <div className="shrink-0 px-8 md:px-10 py-7 bg-black/20 border-t border-white/10 space-y-5 section-label text-base! tracking-[0.16em]! leading-relaxed">
          <div className="grid">
            <p>
              <span className="block text-tulip-yellow-light mb-1.5">Find us</span>
              {address.line1}, {address.city}
            </p>

          </div>
          <div className="flex items-center justify-between gap-4">
            <SocialLinks links={social} />
            <Link href="/rooms" onClick={onClose} className="btn-primary-light shrink-0">
              Book now
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}
