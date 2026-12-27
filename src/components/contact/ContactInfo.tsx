import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteInfo } from "@/lib/data";

// Navy panel beside the form: address, phones and email as large rows, WhatsApp at the foot.
export default async function ContactInfo() {
  const { contact, address } = await getSiteInfo();
  const rows = [
    { label: "Visit us", Icon: MapPin, links: [{ text: `${address.line1}, ${address.city}, ${address.country}` }] },
    { label: "Call us", Icon: Phone, links: contact.phones.map((p) => ({ text: p, href: `tel:${p.replace(/[^\d+]/g, "")}` })) },
    { label: "Email us", Icon: Mail, links: [{ text: contact.email, href: `mailto:${contact.email}` }] },
  ];

  return (
    <div className="flex min-w-0 flex-col bg-golden-blue p-8 text-tulip-white md:p-12">
      <h2 className="section-title mb-10 text-[clamp(2rem,3.5vw,3.25rem)]!">Get in touch</h2>

      <ul className="list-unstyled">
        {rows.map(({ label, Icon, links }) => (
          <li key={label} className="flex gap-5 border-t border-tulip-white/20 py-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center bg-tulip-yellow text-golden-blue">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 break-words">
              <p className="font-display mb-1 text-xl  text-tulip-yellow">{label}</p>
              {links.map((link) =>
                "href" in link ? (
                  <a key={link.text} href={link.href} className="block hover:underline">
                    {link.text}
                  </a>
                ) : (
                  <p key={link.text}>{link.text}</p>
                )
              )}
            </div>
          </li>
        ))}
      </ul>

      <a
        href={`https://wa.me/${contact.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary-light mt-auto w-full"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        Chat on WhatsApp
      </a>
    </div>
  );
}
