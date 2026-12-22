import { getSiteInfo } from "@/lib/data";

// Hairline three-column block of tiny labels over small caps values - no icons, no boxes.
export default async function ContactInfo() {
  const { contact, address } = await getSiteInfo();
  const items = [
    { label: "Address", value: `${address.line1}, ${address.city}, ${address.country}` },
    { label: "Phone", values: contact.phones.map((p) => ({ text: p, href: `tel:${p.replace(/[^\d+]/g, "")}`, plain: false })) },
    { label: "Email", values: [{ text: contact.email, href: `mailto:${contact.email}`, plain: true }] },
  ];

  return (
    <div className="grid sm:grid-cols-3 border-t border-brand-dark/15 mb-20 md:mb-32">
      {items.map(({ label, value, values }) => (
        <div
          key={label}
          className="px-4 py-10 text-center border-b border-brand-dark/15 sm:border-b-0 sm:border-r sm:last:border-r-0"
        >
          <p className="section-label text-[0.6rem]! opacity-60 mb-3">{label}</p>
          {values ? (
            values.map((v) => (
              <a
                key={v.text}
                href={v.href}
                className={`block section-label hover:opacity-60 transition-opacity ${v.plain ? "normal-case! tracking-normal! text-[0.85rem]!" : "text-[0.72rem]! leading-loose"}`}
              >
                {v.text}
              </a>
            ))
          ) : (
            <p className="section-label text-[0.72rem]! leading-relaxed">{value}</p>
          )}
        </div>
      ))}
    </div>
  );
}
