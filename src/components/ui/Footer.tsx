import MenuLink from "@/components/ui/MenuLink";
import SocialLinks from "@/components/ui/SocialLinks";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { getMenus, getSiteInfo, getSocial } from "@/lib/data";

// Dark closing band in the manner of the reference's "Sales Office" section: three tiny-label
// info blocks, a row of big condensed links, and a giant wordmark.
export default async function Footer() {
  const year = new Date().getFullYear();
  const [{ name, contact, address }, menus, { social, ota }] = await Promise.all([getSiteInfo(), getMenus(), getSocial()]);
  // The big headline sets the last word of the name in the script accent ("Hotel Superior" + "Inn").
  const words = name.split(" ");
  const accent = words.length > 1 ? words.pop() : "";

  return (
    // pb-16: clear the phone bottom bar, when the CMS has one
    <footer className={`theme-ink overflow-hidden ${menus.mobile.length > 0 ? "pb-16 md:pb-0" : ""}`}>
      <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw] pt-24 md:pt-32">
        <div className="text-center">
          <p className="section-label opacity-60 mb-6">Stay with us</p>

        </div>

        {ota.length > 0 && (
          <div className="mt-10 md:mt-14 flex flex-wrap items-center justify-center gap-3">
            <span className="section-label text-base! opacity-50 mr-2">Book Us on</span>
            {ota.map((l) => (
              // The logos are opaque PNGs on white, so each sits on its own white chip.
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.title}
                className="relative grid h-9 w-28 place-items-center overflow-hidden rounded-md bg-white text-golden-blue hover:opacity-80 transition-opacity"
              >
                {l.image ? (
                  <PhotoFrame src={l.image} alt={l.title} fill sizes="112px" className="object-contain p-1.5" />
                ) : (
                  <span className="section-label text-base!">{l.title}</span>
                )}
              </a>
            ))}
          </div>
        )}

        <div className="mt-16 md:mt-24 grid sm:grid-cols-3 gap-10 text-center section-label text-base! leading-relaxed tracking-[0.16em]!">
          <div>
            <p className="opacity-50 mb-2">Address</p>
            <p>
              {address.line1}
              <br />
              {address.city}, {address.country}
            </p>
          </div>
          <div>
            <p className="opacity-50 mb-2">Talk to us</p>
            <a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} className="hover:opacity-60 transition-opacity block">
              {contact.phone}
            </a>
            <a href={`https://wa.me/${contact.whatsapp}`} className="hover:opacity-60 transition-opacity block mt-1">
              WhatsApp
            </a>
          </div>
          <div>
            <p className="opacity-50 mb-2">Write us</p>
            <a href={`mailto:${contact.email}`} className="hover:opacity-60 transition-opacity normal-case tracking-normal text-base">
              {contact.email}
            </a>
          </div>
        </div>

        <nav aria-label="Footer" className="mt-16 md:mt-24 pt-10 border-t border-white/15 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {menus.footer.map((item) => (
            <MenuLink key={item.href} href={item.href} external={item.external} className="display-caps text-[1.6rem] hover:opacity-60 transition-opacity">
              {item.label}
            </MenuLink>
          ))}
        </nav>

        <SocialLinks links={social} className="my-12 justify-center" />

      </div>

      {/* Closing wordmark */}


      <div className="border-t border-white/15">
        <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw] py-6 flex flex-col sm:flex-row items-center justify-between gap-3 section-label text-sm! tracking-[0.1em]! opacity-60">
          <p>
            &copy; {year} {name}. All Rights Reserved. Developed by <a href="https://longtail.info">Longtail e-media</a>.
          </p>
          <p>We accept: Visa &middot; Mastercard &middot; Cash</p>
        </div>
      </div>
    </footer>
  );
}
