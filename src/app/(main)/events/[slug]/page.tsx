import { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/metadata";
import { getEvents, findEventBySlug, getSiteInfo } from "@/lib/data";
import { buildBreadcrumbSchema } from "@/lib/schema";
import JsonLd from "@/components/seo/JsonLd";
import EventDetail from "@/components/events/EventDetail";

interface EventPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const events = await getEvents();
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await findEventBySlug(slug);
  if (!event) return buildMetadata("events", {}, `/events/${slug}`);
  return buildMetadata(
    "events",
    { title: event.title, description: event.summary, image: event.images[0] },
    `/events/${slug}`
  );
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = await findEventBySlug(slug);
  if (!event) notFound();

  const { contact } = await getSiteInfo();

  return (
    <main id="main-content">
      <JsonLd
        schema={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Events", path: "/events" },
            { name: event.title, path: `/events/${slug}` },
          ]),
        ]}
      />
      <EventDetail event={event} whatsapp={contact.whatsapp} />
    </main>
  );
}
