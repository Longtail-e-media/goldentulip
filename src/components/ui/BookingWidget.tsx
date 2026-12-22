"use client";

import { useState } from "react";
import DateRangePicker from "@/components/ui/DateRangePicker";
import { links } from "@/config/site";

interface BookingWidgetProps {
  className?: string;
  floating?: boolean;
}

export default function BookingWidget({ className = "", floating = false }: BookingWidgetProps) {
  const [guests, setGuests] = useState(2);

  return (
    <form
      action={links.bookingEngine}
      method="GET"
      target="_blank"
      rel="noopener noreferrer"
      className={`relative ${
        floating
          ? "theme-ivory"
          : "theme-sand"
      } rounded-3xl md:rounded-full p-5 md:py-3 md:pl-10 md:pr-3 flex flex-col md:flex-row items-stretch md:items-center gap-4 md:gap-8 ${className}`}
    >
      <input type="hidden" name="hotel_code" value={links.hotelCode} />
      <DateRangePicker placement={floating ? "above" : "below"} />
      <label className="w-full md:w-28 flex flex-col gap-1">
        <span className="section-label text-[0.6rem] text-brand-muted">Guests</span>
        <input
          type="number"
          aria-label="Guests"
          // No `name`: the booking engine has no guests parameter, so this is informational only.
          min={1}
          max={10}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className="border-b border-brand-divider bg-transparent py-2 text-sm text-brand-charcoal outline-none focus:border-gold"
        />
      </label>
      <button type="submit" className="btn-primary justify-center whitespace-nowrap">
        Check Availability
      </button>
    </form>
  );
}
