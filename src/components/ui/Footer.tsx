import { Mail, Phone } from "lucide-react";
import MenuLink from "@/components/ui/MenuLink";
import SocialLinks from "@/components/ui/SocialLinks";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { getMenus, getSiteInfo, getSocial } from "@/lib/data";

// Compact footer: name, menu and social on one line, contact details and booking below, then the legal line.
export default async function Footer() {
  const year = new Date().getFullYear();
  const [{ name, contact, address }, menus, { social, ota }] = await Promise.all([getSiteInfo(), getMenus(), getSocial()]);
  const link = "underline underline-offset-4 decoration-transparent transition-colors duration-300 hover:decoration-current";
  const iconLink = `inline-flex items-center gap-2 ${link}`;
  const icon = "h-4 w-4 shrink-0 text-tulip-yellow";

  return (
    // pb-16: clear the phone bottom bar, when the CMS has one
    <footer className={`theme-ink ${menus.mobile.length > 0 ? "pb-16 md:pb-0" : ""}`}>
      <div className="mx-auto mx-auto px-6 lg:px-[5vw] text-center lg:px-[5vw] lg:text-left">
        <div className="flex flex-col items-center gap-6 py-8 lg:flex-row lg:justify-between">
          <p className="display-caps text-2xl">{name}</p>
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {menus.footer.map((item) => (
              <MenuLink key={item.href} href={item.href} external={item.external} className={link}>
                {item.label}
              </MenuLink>
            ))}
          </nav>
          <SocialLinks links={social} className="justify-center" />
        </div>

        <div className="flex flex-col items-center gap-4 border-t border-white/15 py-6 lg:flex-row lg:justify-between">
          <address className="flex flex-wrap justify-center gap-x-6 gap-y-2 not-italic opacity-80">
            <span>
              {address.line1}, {address.city}, {address.country}
            </span>
            <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className={iconLink}>
              <Phone className={icon} aria-hidden="true" />
              {contact.phone}
            </a>
            <a href={`https://wa.me/${contact.whatsapp}`} className={iconLink}>
              <i className="fa-brands fa-whatsapp text-lg text-tulip-yellow" aria-hidden="true" />
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className={`break-all ${iconLink}`}>
              <Mail className={icon} aria-hidden="true" />
              {contact.email}
            </a>
          </address>

          {ota.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="mr-1 opacity-60">Book us on</span>
              {ota.map((l) => (
                // The logos are opaque PNGs on white, so each sits on its own white tile.
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={l.title}
                  className="relative grid h-8 w-24 place-items-center bg-white text-sm text-golden-blue hover:opacity-80"
                >
                  {l.image ? <PhotoFrame src={l.image} alt={l.title} fill sizes="96px" className="object-contain p-1" /> : <span>{l.title}</span>}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col items-center justify-between gap-2 border-t border-white/15 py-4 text-sm opacity-60 sm:flex-row">
          <p>
            &copy; {year} {name}. All Rights Reserved. Developed by <a href="https://longtail.info">Longtail e-media</a>.
          </p>
          <p>We accept: Visa, Mastercard and cash</p>
        </div>
      </div>
    </footer>
  );
}
