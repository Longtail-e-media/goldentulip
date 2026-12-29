import { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import { getRooms } from "@/lib/data";
import Breadcrumb from "@/components/ui/Breadcrumb";
import RoomsList from "@/components/rooms/RoomsList";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata("rooms", { title: "Rooms & Suites" }, "/rooms");
}

export default async function RoomsPage() {
  const rooms = await getRooms();

  return (
    <main id="main-content">
      <Breadcrumb title="ROOMS & SUITES" subtitle="Modern comfort in the heart of Bhairahawa" />
      <RoomsList rooms={rooms} />
    </main>
  );
}
