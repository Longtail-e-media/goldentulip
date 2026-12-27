import { getSiteInfo } from "@/lib/data";

export default async function MapEmbed() {
  const { address } = await getSiteInfo();
  return (
    <div className="h-96 w-full bg-mist-deep md:h-[32rem]">
      <iframe
        src={address.mapEmbedUrl}
        title="Hotel location map"
        className="h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
