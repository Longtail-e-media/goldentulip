"use client";

import PhotoFrame from "@/components/ui/PhotoFrame";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import SpecList from "@/components/ui/SpecList";
import { Room } from "@/types/content";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface RoomDetailProps {
  room: Room;
  otherRooms: Room[];
  /** Digits only (from the CMS), for the wa.me link. */
  whatsapp: string;
}

export default function RoomDetail({ room, otherRooms, whatsapp }: RoomDetailProps) {
  const whatsappHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    `Hi, I'd like to book the ${room.title}.`
  )}`;

  return (
    <>
      {/* Full-bleed gallery; the fixed chrome switches to ivory over it. The swiper theme colour
          is set here so arrows/bullets match the palette instead of Swiper's default blue. */}
      <div
        data-chrome="light"
        className="relative h-[60vh] md:h-[80vh] w-full bg-brand-dark [--swiper-theme-color:var(--brand-ivory)] [--swiper-navigation-size:1.5rem]"
      >
        {room.images.length > 0 ? (
          <Swiper modules={[Navigation, Pagination]} navigation pagination={{ clickable: true }} className="h-full w-full text-brand-ivory">
            {room.images.map((src) => (
              <SwiperSlide key={src} className="relative">
                <PhotoFrame src={src} alt={room.title} fill sizes="100vw" className="object-cover" priority />
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <PhotoFrame alt={room.title} fill sizes="100vw" className="object-cover" priority />
        )}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-linear-to-b from-black/45 to-transparent z-10" />
      </div>

      <section className="theme-ivory pt-20 md:pt-32 pb-24 md:pb-40">
        <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
          <div className="text-center mb-16 md:mb-24">
            <p className="section-label mb-6 opacity-70">Rooms &amp; Suites</p>
            <h1 className="section-title text-[clamp(3rem,9.5vw,9rem)]!">{room.title}</h1>
            <SpecList
              className="mt-10 justify-center"
              specs={[
                { label: "Size", value: room.size },
                { label: "Guests", value: room.capacity },
                { label: "Beds", value: room.beds },
                { label: "Per night", value: room.price ? `$${room.price}` : "" },
              ]}
            />
          </div>

          <div className="grid md:grid-cols-3 gap-14 md:gap-[6vw]">
            <div className="md:col-span-2 cms-content subtitle opacity-80" dangerouslySetInnerHTML={{ __html: room.description }} />

            <aside className="md:sticky md:top-28 h-fit">
              {room.amenities.length > 0 && (
                <>
                  <h2 className="section-label mb-5 opacity-70">Room Amenities</h2>
                  <ul className="list-unstyled border-t border-brand-dark/15 mb-10">
                    {room.amenities.map((amenity) => (
                      <li key={amenity} className="section-label text-[0.62rem]! py-3.5 border-b border-brand-dark/15">
                        {amenity}
                      </li>
                    ))}
                  </ul>
                </>
              )}
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Book via WhatsApp
              </a>
            </aside>
          </div>
        </div>
      </section>

      {otherRooms.length > 0 && (
        <section className="theme-sand py-24 md:py-40">
          <div className="max-w-[88rem] mx-auto px-6 lg:px-[9vw]">
            <div className="text-center mb-14 md:mb-24">
              <p className="section-label mb-6 opacity-70">Continue</p>
              <h2 className="section-title text-[clamp(2.75rem,8vw,8rem)]!">Other Rooms</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-14 md:gap-10">
              {otherRooms.map((r) => (
                <Link key={r.slug} href={`/rooms/${r.slug}`} className="block text-center">
                  <div className="frame-window img-zoom relative aspect-video">
                    <PhotoFrame src={r.images[0]} alt={r.title} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                  </div>
                  <h3 className="display-caps text-[clamp(1.6rem,2.3vw,2.2rem)] mt-6">{r.title}</h3>
                  {r.price > 0 && <p className="section-label text-[0.6rem]! opacity-60 mt-2">From ${r.price} / night</p>}
                </Link>
              ))}
            </div>
            <div className="text-center mt-16 md:mt-24">
              <Link href="/rooms" className="btn-primary">
                All Rooms
              </Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
