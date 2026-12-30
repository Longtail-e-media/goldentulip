// CMS endpoint: `subpackage` - the hotel's ROOMS, DINING and EVENT halls (the CMS calls all of them "sub packages"),
// told apart by their group's parent_id.
import { fetchAPI } from "@/lib/api";
import { Room, Dining, EventHall } from "@/types/content";
import { Raw, str, num, imageList, excerpt, groupItems } from "./helpers";

function flattenAmenities(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((group) => {
    const items = (group as Raw)?.items;
    return Array.isArray(items) ? items.map((item) => str((item as Raw)?.title)).filter(Boolean) : [];
  });
}

function amenityIcons(raw: unknown): Record<string, string> {
  return Object.fromEntries(
    groupItems(Array.isArray(raw) ? (raw as Raw[]) : [])
      .filter((item) => str(item.img))
      .map((item) => [str(item.title), str(item.img)])
  );
}

/** Rough capacity/beds guess from the real room-type naming convention
 *  (Twin/Triple/Family) — the CMS's subpackage model doesn't expose
 *  explicit capacity/beds fields for rooms. */
function guessOccupancy(title: string): { capacity: number; beds: number } {
  const t = title.toLowerCase();
  if (t.includes("family")) return { capacity: 4, beds: 2 };
  if (t.includes("triple")) return { capacity: 3, beds: 3 };
  if (t.includes("twin")) return { capacity: 2, beds: 2 };
  return { capacity: 2, beds: 1 };
}

function mapRoom(raw: Raw): Room {
  const title = str(raw.title).replace(/\s+/g, " ").trim();
  const { capacity, beds } = guessOccupancy(title);
  return {
    slug: str(raw.slug),
    title,
    images: imageList(raw),
    price: num(raw.price),
    size: raw.size ? str(raw.size) : "",
    rooms_Size: str(raw.rooms_Size),
    occupancy: str(raw.occupancy),
    capacity: num(raw.occupancy) || capacity,
    beds,
    summary: excerpt(str(raw.description)),
    description: str(raw.description),
    amenities: flattenAmenities(raw.amenities),
    amenityIcons: amenityIcons(raw.amenities),
  };
}

const ROOM_GROUP = "15";
const DINING_GROUP = "7";
const EVENT_GROUP = "6";

async function groupOf(parentId: string): Promise<Raw[]> {
  const groups = (await fetchAPI<Raw[]>("subpackage")) ?? [];
  return groupItems(groups.filter((group) => str(group.parent_id) === parentId));
}

export async function getRooms(): Promise<Room[]> {
  return (await groupOf(ROOM_GROUP)).map(mapRoom);
}

export async function findRoomBySlug(slug: string): Promise<Room | undefined> {
  const rooms = await getRooms();
  return rooms.find((room) => room.slug === slug);
}

function mapDining(raw: Raw): Dining {
  return {
    slug: str(raw.slug),
    title: str(raw.title).replace(/\s+/g, " ").trim(),
    images: imageList(raw),
    summary: excerpt(str(raw.description)),
    description: str(raw.description),
    amenities: flattenAmenities(raw.amenities),
    breakfast: str(raw.breakfast),
    lunch: str(raw.lunch),
    dinner: str(raw.dinner),
  };
}

export async function getDining(): Promise<Dining[]> {
  return (await groupOf(DINING_GROUP)).map(mapDining);
}

export async function findDiningBySlug(slug: string): Promise<Dining | undefined> {
  const dining = await getDining();
  return dining.find((item) => item.slug === slug);
}

function mapEvent(raw: Raw): EventHall {
  return {
    slug: str(raw.slug),
    title: str(raw.title).replace(/\s+/g, " ").trim(),
    images: imageList(raw),
    summary: excerpt(str(raw.description)),
    description: str(raw.description),
    amenities: flattenAmenities(raw.amenities),
    setups: [
      { label: "Hall size", value: str(raw.size) },
      { label: "Theatre", value: str(raw.theater) },
      { label: "Classroom", value: str(raw.class_room_style) },
      { label: "U shape", value: str(raw.u_shape) },
      { label: "Reception", value: str(raw.round_table) },
      { label: "Pre-function", value: str(raw.cover) },
    ].filter((setup) => setup.value),
  };
}

export async function getEvents(): Promise<EventHall[]> {
  return (await groupOf(EVENT_GROUP)).map(mapEvent);
}

export async function findEventBySlug(slug: string): Promise<EventHall | undefined> {
  const events = await getEvents();
  return events.find((event) => event.slug === slug);
}
