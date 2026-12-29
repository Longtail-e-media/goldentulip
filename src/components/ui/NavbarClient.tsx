"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import MobileMenu from "./MobileMenu";
import MenuLink from "./MenuLink";
import { NavItem, SiteInfo, SocialLink } from "@/types/content";

// Top bar: menu button and direct links left, logo centred, "Book now" right. It floats transparent over a
// hero (ivory text when the section underneath opts in with .theme-ink or data-chrome="light") and turns into
// a solid ivory bar once the page scrolls.
// The data (name, menus, social links) is fetched by the server wrapper in Navbar.tsx.

interface NavbarClientProps {
  info: SiteInfo;
  /** Direct links shown in the bar on large screens. */
  quickLinks: NavItem[];
  /** Full menu for the side drawer. */
  nav: NavItem[];
  social: SocialLink[];
}

function useHeaderState() {
  const [state, setState] = useState({ scrolled: false, overDark: false });
  const pathname = usePathname();
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const scrolled = window.scrollY > 24;
      // The bar is click-through, so this sees the section beneath it.
      const el = document.elementFromPoint(window.innerWidth * 0.3, 6);
      const overDark = Boolean(el?.closest('.theme-ink, [data-chrome="light"]'));
      setState((p) => (p.scrolled === scrolled && p.overDark === overDark ? p : { scrolled, overDark }));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    const settle = window.setTimeout(update, 600);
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
  const { scrolled, overDark } = useHeaderState();

  return (
    <>
      {/* Transparent over the hero; a solid ivory bar with a hairline once the page scrolls. */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled ? "border-b border-golden-blue/10 bg-tulip-white/95 py-2 text-golden-blue backdrop-blur-md" : `pointer-events-none py-4 md:py-6 ${overDark ? "text-tulip-white" : "text-golden-blue"}`
        }`}
      >
        <div className="pointer-events-auto mx-auto grid grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-8">
          <div className="flex min-w-0 items-center gap-8">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex h-11 shrink-0 items-center gap-3"
            >
              <span className="grid w-7 gap-[7px]" aria-hidden="true">
                <span className="block h-px w-7 bg-current" />
                <span className="block h-px w-7 bg-current" />
              </span>
              <span className="hidden sm:block">Menu</span>
            </button>
            <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
              {quickLinks.map((l) => (
                <MenuLink
                  key={l.href}
                  href={l.href}
                  external={l.external}
                  className="border-b border-transparent py-1 whitespace-nowrap hover:border-current"
                  activeClassName="border-current!"
                >
                  {l.label}
                </MenuLink>
              ))}
            </nav>
          </div>

          <Link href="/" aria-label={`${info.name} - home`} className="leading-none">
            {info.logo ? (
              <Image src={info.logo} alt="" width={605} height={412} priority className={`w-auto transition-all duration-300 ${scrolled ? "h-11" : "h-12 md:h-16"}`} />
            ) : (
              <span className="display-caps block text-[1.4rem] md:text-[1.7rem]">{info.shortName}</span>
            )}
          </Link>

          <a
            href={info.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="justify-self-end whitespace-nowrap border border-current px-4 py-2.5 font-semibold hover:border-golden-blue hover:bg-golden-blue
            transit hover:text-white md:px-7"
          >
            Book now
          </a>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} info={info} nav={nav} social={social} />
    </>
  );
}
