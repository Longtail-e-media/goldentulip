"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import DateRangePicker from "@/components/ui/DateRangePicker";
import { links } from "@/config/site";

const STEP =
  "grid h-11 w-11 place-items-center rounded-full border border-white/25 transition-colors enabled:hover:border-white enabled:hover:bg-white enabled:hover:text-golden-blue disabled:opacity-30";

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
      {/* a div, not a <label>: a label would forward clicks on its text to the first button */}
      <div className="flex items-center justify-between gap-4 border-b border-white/25 pb-2 focus-within:border-white">
        <span className="section-label text-base opacity-60">Guests</span>
        <div className="flex items-center gap-1">
          <button type="button" aria-label="Remove a guest" disabled={guests <= 1} onClick={() => setGuests(guests - 1)} className={STEP}>
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <input
            type="number"
            aria-label="Guests"
            // No `name`: the booking engine has no guests parameter, so this is informational only.
            min={1}
            max={10}
            value={guests}
            onChange={(e) => setGuests(Math.min(10, Math.max(1, Math.trunc(Number(e.target.value)) || 1)))}
            // the -/+ buttons replace the browser's spinner arrows
            className="w-10 bg-transparent text-center text-lg tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <button type="button" aria-label="Add a guest" disabled={guests >= 10} onClick={() => setGuests(guests + 1)} className={STEP}>
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <button
        type="submit"
        className="rounded-full bg-white py-3.5 text-base font-medium uppercase tracking-[0.2em] text-golden-blue transition-colors hover:bg-tulip-yellow-light"
      >
        Check Availability
      </button>
    </form>
  );
}
