import { getSiteInfo } from "@/lib/data";

export default async function MapEmbed() {
  const { address } = await getSiteInfo();
  return (
    <div className="h-80 md:h-full min-h-80 w-full bg-brand-sand">
      <iframe
        src={address.mapEmbedUrl}
        title="Hotel location map"
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
