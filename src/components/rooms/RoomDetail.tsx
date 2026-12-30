"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import PhotoFrame from "@/components/ui/PhotoFrame";
import { Room } from "@/types/content";

interface RoomDetailProps {
  room: Room;
  otherRooms: Room[];
  /** Booking-engine page (from the CMS `booking_code`). */
  bookingUrl: string;
}

// Calm, compact room page: photo viewer beside the booking facts, then story and amenities. Nothing moves on its own.
export default function RoomDetail({ room, otherRooms, bookingUrl }: RoomDetailProps) {
  const [active, setActive] = useState(0);
  const facts = [
    { label: "Occupancy", value: room.occupancy },
    { label: "Room Size", value: room.rooms_Size },
  ].filter((fact) => fact.value);

  return (
    <section className="theme-ivory pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto px-6 lg:px-[5vw]">
        <div className="grid gap-10 lg:grid-cols-[4fr_2fr] lg:grid-rows-[auto_1fr] lg:gap-x-14">
          <div className="min-w-0">
            <div className="relative aspect-4/3">
              <PhotoFrame src={room.images[active]} alt={room.title} fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" priority />
            </div>
            {room.images.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-3">
                {room.images.map((src, i) => (
                  <button
                    key={src}
                    type="button"
                    aria-label={`Show photo ${i + 1}`}
                    aria-current={i === active}
                    onClick={() => setActive(i)}
                    className={`relative h-16 w-20 border-2 ${i === active ? "border-golden-blue" : "border-transparent opacity-60"}`}
                  >
                    <Image src={src} alt="" fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-28">
              <h1 className="section-title ">{room.title}</h1>
              {room.price > 0 && (
                // a hotel key tag: pointed end, punched hole, price in large figures
                <p className="relative mt-6 inline-flex items-center gap-4 bg-tulip-yellow py-4 pr-7 pl-14 text-golden-blue [clip-path:polygon(2rem_0,100%_0,100%_100%,2rem_100%,0_50%)]">
                  <span aria-hidden="true" className="absolute left-6 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-tulip-white" />
                  <span className="font-display text-lg italic leading-tight">
                    Starting
                    <br />
                    from
                  </span>
                  <span className="display-caps text-5xl tabular-nums">${room.price}</span>
                  <span className="border-l-2 border-dashed border-golden-blue/40 pl-4 leading-tight">
                    per
                    <br />
                    night
                  </span>
                </p>
              )}
              <dl className="mt-8 border-t border-golden-blue/15">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex justify-between gap-6 border-b border-golden-blue/15 py-4">
                    <dt className="opacity-70">{fact.label}</dt>
                    <dd className="font-semibold">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="mt-8 block bg-golden-blue py-4 text-center font-semibold text-tulip-white">
                Book Now
              </a>
            </div>
          </div>

          {/* after the booking facts on phones, under the photos on desktop */}
          <div className="min-w-0 lg:col-start-1">
          <div className="border-t border-golden-blue/15 pt-12">
            <h2 className="display-caps mb-6 text-3xl">About this room</h2>
            <div className="cms-content subtitle max-w-3xl" dangerouslySetInnerHTML={{ __html: room.description }} />
          </div>

          {room.amenities.length > 0 && (
            <div className="mt-12">
              <h2 className="display-caps mb-6 text-3xl">Amenities</h2>
              <ul className="list-unstyled grid grid-cols-2 border-l border-t border-golden-blue/15 sm:grid-cols-3">
                {room.amenities.map((amenity) => (
                  <li key={amenity} className="flex flex-col justify-between gap-4 border-b border-r border-golden-blue/15 p-4 leading-snug md:p-5">
                    {room.amenityIcons[amenity] ? (
                      <Image src={room.amenityIcons[amenity]} alt="" width={36} height={36} className="h-9 w-9 object-contain" />
                    ) : (
                      <Check className="h-9 w-9 p-2" aria-hidden="true" />
                    )}
                    {amenity}
                  </li>
                ))}
              </ul>
            </div>
          )}
          </div>
        </div>

        {otherRooms.length > 0 && (
          <div className="mt-20 border-t border-golden-blue/15 pt-12">
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2 className="display-caps text-3xl">Other rooms</h2>
              <Link href="/rooms" className="underline underline-offset-4">
                All rooms
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {otherRooms.map((r) => (
                <Link key={r.slug} href={`/rooms/${r.slug}`} className="block">
                  <div className="relative aspect-4/3">
                    <PhotoFrame src={r.images[0]} alt={r.title} fill sizes="(min-width: 640px) 22rem, 100vw" className="object-cover" />
                  </div>
                  <h3 className="display-caps mt-4 text-xl">{r.title}</h3>
                  {r.price > 0 && <p className="mt-1 opacity-70">From ${r.price} / night</p>}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
