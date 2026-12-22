import Link from "next/link";
import { ReactNode } from "react";
import NavLink from "./NavLink";

interface MenuLinkProps {
  href: string;
  /** CMS link type 1 = another site: opens in a new tab. Type 0 (default) = a page of this site. */
  external?: boolean;
  className?: string;
  /** Applied when the link is the current page. Ignored for external links. */
  activeClassName?: string;
  onClick?: () => void;
  children: ReactNode;
}

// One link for every CMS menu (header, drawer, footer, bottom bar), so internal/external is
// handled the same way everywhere.
export default function MenuLink({ href, external, className = "", activeClassName, onClick, children }: MenuLinkProps) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  if (activeClassName !== undefined) {
    return (
      <NavLink href={href} className={className} activeClassName={activeClassName} onClick={onClick}>
        {children}
      </NavLink>
    );
  }
  return (
    <Link href={href} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}
