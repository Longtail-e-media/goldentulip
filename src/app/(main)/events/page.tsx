import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getEvents } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import EventsList from "@/components/events/EventsList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("events", { title: "Events" }, "/events");
}

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <main id="main-content">
      <Breadcrumb title="GATHERINGS & EVENTS" subtitle="Thoughtfully hosted from boardrooms to banquets" />
      <EventsList events={events} />
    </main>
  );
}
