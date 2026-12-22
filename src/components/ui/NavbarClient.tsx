"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";
import MenuLink from "./MenuLink";
import { NavItem, SiteInfo, SocialLink } from "@/types/content";

// Top bar: wordmark left, a few direct links in the middle (desktop), "Book now" + menu on the
// right. It floats transparent over a hero (ivory text when the section underneath opts in with
// .theme-ink or data-chrome="light"), turns into a solid ivory bar once the page scrolls, and
// slides away while reading downward so it never covers content.
// The data (name, menus, social links) is fetched by the server wrapper in Navbar.tsx.

interface NavbarClientProps {
  info: SiteInfo;
  /** Direct links shown in the bar on large screens. */
  quickLinks: NavItem[];
  /** Full menu for the side drawer. */
  nav: NavItem[];
  social: SocialLink[];
}

function overLightSection() {
  // The bar itself is click-through (only its controls are not), so this sees the section beneath.
  const el = document.elementFromPoint(window.innerWidth * 0.3, 6);
  return Boolean(el?.closest('.theme-ink, [data-chrome="light"]'));
}

function useHeaderState() {
  const [state, setState] = useState({ solid: false, hidden: false, overDark: false });
  const pathname = usePathname();

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const solid = y > 24;
      const hidden = solid && y > lastY && y > 320;
      lastY = y;
      const overDark = !solid && overLightSection();
      setState((p) => (p.solid === solid && p.hidden === hidden && p.overDark === overDark ? p : { solid, hidden, overDark }));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const settle = window.setTimeout(update, 600); // after the new page has painted
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.clearTimeout(settle);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pathname]);

  return state;
}

export default function NavbarClient({ info, quickLinks, nav, social }: NavbarClientProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { solid, hidden, overDark } = useHeaderState();

  const tone = solid ? "bg-brand-ivory/95 text-brand-dark backdrop-blur-md border-b border-brand-dark/10" : overDark ? "text-brand-ivory" : "text-brand-dark";

  return (
    <>
      <header
        className={`pointer-events-none fixed inset-x-0 top-0 z-40 transition-[transform,background-color,color] duration-500 ${tone} ${
          hidden && !menuOpen ? "-translate-y-full focus-within:translate-y-0" : "translate-y-0"
        }`}
      >
        <div className="flex items-center justify-between gap-6 h-[4.5rem] md:h-24 px-5 md:px-[3.2vw]">
          <Link href="/" aria-label={`${info.name} - home`} className="pointer-events-auto leading-none shrink-0">
            {info.logo ? (
              // The CMS has one (dark grey + gold) logo, so over a dark hero it is turned into a plain
              // white mark; on the solid bar and on light pages it keeps its own colours.
              <Image
                src={info.logo}
                alt=""
                width={605}
                height={412}
                priority
                className={`h-16 md:h-20 w-auto transition-[filter] duration-500 ${!solid && overDark ? "brightness-0 invert" : ""}`}
              />
            ) : (
              <>
                <span className="block section-label text-[0.55rem]! tracking-[0.34em]! opacity-70 mb-1">Hotel · {info.address.city}</span>
                <span className="block display-caps text-[1.7rem] md:text-[2rem]">{info.shortName}</span>
              </>
            )}
          </Link>

          <nav aria-label="Primary" className="pointer-events-auto hidden lg:flex items-center gap-10">
            {quickLinks.map((l) => (
              <MenuLink
                key={l.href}
                href={l.href}
                external={l.external}
                className="section-label text-[0.62rem]! tracking-[0.22em]! opacity-75 hover:opacity-100 transition-opacity"
                activeClassName="opacity-100! underline underline-offset-[0.6em] decoration-1"
              >
                {l.label}
              </MenuLink>
            ))}
          </nav>

          <div className="pointer-events-auto flex items-center gap-3 md:gap-5">
            <Link
              href="/rooms"
              className={`section-label text-[0.6rem]! tracking-[0.16em]! whitespace-nowrap rounded-full px-4 py-3 md:px-7 md:tracking-[0.2em]! transition-opacity hover:opacity-80 ${
                overDark ? "bg-brand-ivory text-brand-dark" : "bg-brand-dark text-brand-ivory"
              }`}
            >
              Book now
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid gap-[7px] w-9 py-2 justify-items-end"
            >
              <span className="block h-px w-full bg-current" />
              <span className="block h-px w-2/3 bg-current" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} info={info} nav={nav} social={social} />
    </>
  );
}
