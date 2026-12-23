"use client";

import { useState } from "react";
import DateRangePicker from "@/components/ui/DateRangePicker";
import { links } from "@/config/site";

// Frosted-glass booking card for the hero (dark glass, light text), like a floating reservation panel.
export default function BookingWidget({ className = "" }: { className?: string }) {
  const [guests, setGuests] = useState(2);

  return (
    <form
      action={links.bookingEngine}
      method="GET"
      target="_blank"
      rel="noopener noreferrer"
      className={`relative rounded-[1.75rem] border border-white/15 bg-black/35 p-6 text-white backdrop-blur-xl flex flex-col gap-5 ${className}`}
    >
      <input type="hidden" name="hotel_code" value={links.hotelCode} />
      <div>
        <p className="section-label text-base! tracking-[0.28em]! text-tulip-yellow-light mb-2">Reservations</p>
        <p className="text-2xl font-light leading-tight">Book your stay</p>
      </div>
      <div className="flex gap-4">
        <DateRangePicker placement="above" />
      </div>
      <label className="flex flex-col gap-1">
        <span className="section-label text-base opacity-60">Guests</span>
        <input
          type="number"
          aria-label="Guests"
          // No `name`: the booking engine has no guests parameter, so this is informational only.
          min={1}
          max={10}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="border-b border-white/25 bg-transparent py-2 text-base outline-none focus:border-white"
        />
      </label>
      <button
        type="submit"
        className="rounded-full bg-white py-3.5 text-base font-medium uppercase tracking-[0.2em] text-golden-blue transition-colors hover:bg-tulip-yellow-light"
      >
        Check Availability
      </button>
    </form>
  );
}
