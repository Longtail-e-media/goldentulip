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
      {/* Transparent over the hero (sits inside its glass frame); turns into a dark-glass bar once the page scrolls. */}
      <header className={`fixed inset-x-0 top-0 z-40 px-4 md:px-8 transition-all duration-500 ${
          scrolled ? "bg-white shadow-sm pt-1 pb-1" : "pointer-events-none pt-3 md:pt-5"
        }`}
      >
        <div
          className={`pointer-events-auto mx-auto flex max-w-[88rem] items-center justify-between gap-6 py-2 pl-2 pr-3 md:pr-4 transition-all duration-500 ${
            scrolled ? "text-golden-blue" : overDark ? "text-tulip-white" : "text-golden-blue"
          }`}
        >
          <Link href="/" aria-label={`${info.name} - home`} className="leading-none shrink-0">
            {info.logo ? (
              <span className="flex items-center justify-center px-3 py-1">
                <Image src={info.logo} alt="" width={605} height={412} priority className="h-11 md:h-14 w-auto" />
              </span>
            ) : (
              <span className="block display-caps text-[1.4rem] md:text-[1.7rem] pl-4">{info.shortName}</span>
            )}
          </Link>

          <div className="flex items-center gap-3 md:gap-6">
            <nav aria-label="Primary" className="hidden lg:flex items-center gap-8 mr-2">
              {quickLinks.map((l) => (
                <MenuLink
                  key={l.href}
                  href={l.href}
                  external={l.external}
                  className={`text-base font-medium opacity-80 hover:opacity-100 transition-all ${scrolled ? "" : "hover:text-tulip-yellow-light"}`}
                  activeClassName={`opacity-100! ${scrolled ? "text-golden-blue font-semibold" : "text-tulip-yellow-light"}`}
                >
                  {l.label}
                </MenuLink>
              ))}
            </nav>
            <Link
              href="/rooms"
              className="whitespace-nowrap rounded-lg bg-golden-blue px-5 py-2.5 text-base font-semibold text-tulip-white transition-colors hover:bg-golden-blue-alt"
            >
              Book now
            </Link>
            <button
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="grid gap-[6px] w-10 h-10 place-content-center justify-items-end rounded-lg bg-golden-blue text-tulip-white hover:bg-golden-blue-alt transition-colors"
            >
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-3 rounded-full bg-current" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} info={info} nav={nav} social={social} />
    </>
  );
}
