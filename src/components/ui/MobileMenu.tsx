"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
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

// Full-screen menu on every screen size: page links in large type, contact details and booking in a side column.
export default function MobileMenu({ open, onClose, info, nav, social }: MobileMenuProps) {
  const { contact, address } = info;
  // which item's sub-links are showing; one at a time
  const [expanded, setExpanded] = useState<string | null>(null);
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      aria-hidden={!open}
      inert={!open}
      className={`theme-ink fixed inset-0 z-50 overflow-y-auto transition-all duration-500 motion-reduce:transition-none ${
        open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-4 opacity-0"
      }`}
    >
      <div className="grid min-h-full lg:grid-cols-[2fr_1fr]">
        <div className="flex min-w-0 flex-col px-6 py-6 md:px-12">
          <button type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 items-center gap-3 self-start">
            <span className="relative block h-7 w-7" aria-hidden="true">
              <span className="absolute left-0 top-1/2 h-px w-7 rotate-45 bg-current" />
              <span className="absolute left-0 top-1/2 h-px w-7 -rotate-45 bg-current" />
            </span>
            Close
          </button>

          <nav className="my-auto py-10">
            <ul className="list-unstyled grid gap-x-12 md:grid-cols-2">
              {nav.map((item) => (
                <li key={item.href} className="self-start border-b border-white/10 py-4">
                  <div className="flex items-center justify-between gap-4">
                    <MenuLink
                      href={item.href}
                      external={item.external}
                      onClick={onClose}
                      className="display-caps text-[clamp(1.25rem,2vw,1.75rem)] hover:text-tulip-yellow"
                      activeClassName="text-tulip-yellow!"
                    >
                      {item.label}
                    </MenuLink>
                    {item.children && (
                      <button
                        type="button"
                        aria-label={`${item.label} pages`}
                        aria-expanded={expanded === item.href}
                        onClick={() => setExpanded(expanded === item.href ? null : item.href)}
                        className="grid h-9 w-9 shrink-0 place-items-center hover:text-tulip-yellow"
                      >
                        <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${expanded === item.href ? "rotate-180" : ""}`} aria-hidden="true" />
                      </button>
                    )}
                  </div>
                  {item.children && (
                    // 0fr -> 1fr animates to the list's natural height; closed links are not focusable
                    <div
                      inert={expanded !== item.href}
                      className={`grid transition-all duration-300 ease-out motion-reduce:transition-none ${
                        expanded === item.href ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="flex flex-col items-start gap-2 pt-3">
                          {item.children.map((c) => (
                            <MenuLink key={c.href} href={c.href} external={c.external} onClick={onClose} className="text-lg opacity-80 hover:text-tulip-yellow hover:opacity-100">
                              {c.label}
                            </MenuLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <aside className="flex flex-col justify-end gap-8 bg-golden-blue-alt px-6 py-10 md:px-12">
          <p className="section-title text-[clamp(1.5rem,2vw,2rem)]!">{info.name}</p>
          <address className="space-y-3 not-italic">
            <p>
              {address.line1}, {address.city}
            </p>
            <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="block hover:underline">
              {contact.phone}
            </a>
            <a href={`mailto:${contact.email}`} className="block break-words hover:underline">
              {contact.email}
            </a>
          </address>
          <SocialLinks links={social} />
          <a href={info.bookingUrl} target="_blank" rel="noopener noreferrer" onClick={onClose} className="bg-tulip-yellow py-4 text-center font-semibold text-golden-blue">
            Book now
          </a>
        </aside>
      </div>
    </div>
  );
}
