"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

// Dates are plain local "YYYY-MM-DD" strings (they sort correctly as text). toISOString() would
// be UTC, which is yesterday for Nepal between 00:00 and 05:45.
const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (s: string, n: number) => {
  const d = parse(s);
  d.setDate(d.getDate() + n);
  return iso(d);
};
// `s` is always a 1st of the month where this is used, so setMonth never overflows.
const addMonths = (s: string, n: number) => {
  const d = parse(s);
  d.setMonth(d.getMonth() + n);
  return d;
};
const nightsBetween = (a: string, b: string) => Math.round((parse(b).getTime() - parse(a).getTime()) / 86_400_000);
const fmt = (s: string) => parse(s).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

// "Today" is only known in the browser; the server snapshot is "" so hydration matches, then the
// client snapshot fills the real date in.
const noopSubscribe = () => () => {};
const clientToday = () => iso(new Date());

type Field = "in" | "out";

interface MonthProps {
  first: Date;
  today: string;
  start: string;
  end: string;
  /** Last day of the range as shown: the hovered day while choosing a check-out. */
  shownEnd: string;
  onPick: (day: string) => void;
  onHover: (day: string | null) => void;
}

function Month({ first, today, start, end, shownEnd, onPick, onHover }: MonthProps) {
  const y = first.getFullYear();
  const m = first.getMonth();
  const lead = first.getDay(); // Sunday-first grid
  const days = new Date(y, m + 1, 0).getDate();
  const hasRange = shownEnd > start;

  return (
    <div className="flex-1 min-w-0">
      <p className="display-caps text-center text-[1.5rem] mb-4">
        {first.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}
      </p>
      <div className="grid grid-cols-7 text-center section-label text-base! opacity-50 mb-2">
        {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7" onMouseLeave={() => onHover(null)}>
        {Array.from({ length: lead }, (_, i) => (
          <span key={`b${i}`} />
        ))}
        {Array.from({ length: days }, (_, i) => {
          const s = iso(new Date(y, m, i + 1));
          const isStart = s === start;
          const isEnd = s === end;
          const past = s < today;
          const band =
            hasRange && s > start && s < shownEnd
              ? "bg-mist-deep"
              : hasRange && isStart
                ? "bg-mist-deep rounded-l-full"
                : hasRange && s === shownEnd
                  ? "bg-mist-deep rounded-r-full"
                  : "";
          return (
            <div key={s} className={`flex justify-center ${band}`}>
              <button
                type="button"
                disabled={past}
                onClick={() => onPick(s)}
                onMouseEnter={() => onHover(s)}
                aria-label={parse(s).toLocaleDateString("en-GB", { dateStyle: "full" })}
                aria-pressed={isStart || isEnd}
                className={`relative w-10 h-10 rounded-full text-base transition-colors ${
                  isStart || isEnd
                    ? "bg-golden-blue text-tulip-white"
                    : past
                      ? "opacity-25"
                      : "hover:bg-golden-blue/10"
                }`}
              >
                {i + 1}
                {s === today && !(isStart || isEnd) && (
                  <span className="absolute left-1/2 bottom-1.5 -translate-x-1/2 w-1 h-1 rounded-full bg-tulip-yellow" />
                )}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface DateRangePickerProps {
  /** Which side of the booking bar the calendar opens on. */
  placement?: "above" | "below";
}

/**
 * Check-in / check-out fields that open one shared range calendar. Check-in is chosen first and
 * the calendar then waits for the check-out; picking it closes the popover. The ISO values are
 * submitted as hidden `hotel_check_in` / `hotel_check_out` fields (what the booking engine reads).
 * The parent form must be `relative`. Not done: arrow-key movement between days (Tab works).
 */
export default function DateRangePicker({ placement = "below" }: DateRangePickerProps) {
  const today = useSyncExternalStore(noopSubscribe, clientToday, () => "");
  const [picked, setPicked] = useState<{ start: string; end: string } | null>(null);
  const [active, setActive] = useState<Field | null>(null);
  const [view, setView] = useState<string | null>(null); // first visible month, "YYYY-MM-01"
  const [hover, setHover] = useState<string | null>(null);

  const start = picked?.start ?? today;
  const end = picked?.end ?? (today ? addDays(today, 1) : "");
  const base = view ?? (start ? `${start.slice(0, 7)}-01` : "");
  const shownEnd = active === "out" && hover && hover > start ? hover : end;
  const nights = start && end ? nightsBetween(start, end) : 0;

  useEffect(() => {
    if (!active) return;
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest("[data-datepicker]")) setActive(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setActive(null);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [active]);

  const open = (field: Field) => {
    if (!today) return;
    setActive(field);
    setView(null);
    setHover(null);
  };

  const pick = (day: string) => {
    if (active === "out" && day > start) {
      setPicked({ start, end: day });
      setActive(null);
    } else {
      setPicked({ start: day, end: addDays(day, 1) });
      setActive("out");
    }
  };

  const shift = (delta: number) => setView(iso(addMonths(base, delta)));

  const fieldClass = (f: Field) =>
    `flex-1 min-w-0 flex flex-col gap-1 text-left ${active === f ? "[&>span:last-child]:border-current" : ""}`;
  const valueClass = "border-b border-current/25 py-2 text-base transition-colors";

  return (
    <>
      <input type="hidden" name="hotel_check_in" value={start} />
      <input type="hidden" name="hotel_check_out" value={end} />

      <button
        type="button"
        data-datepicker
        onClick={() => open("in")}
        aria-haspopup="dialog"
        aria-expanded={active === "in"}
        className={fieldClass("in")}
      >
        <span className="section-label text-base opacity-60">Check in</span>
        <span className={valueClass}>{start ? fmt(start) : "—"}</span>
      </button>
      <button
        type="button"
        data-datepicker
        onClick={() => open("out")}
        aria-haspopup="dialog"
        aria-expanded={active === "out"}
        className={fieldClass("out")}
      >
        <span className="section-label text-base opacity-60">Check out</span>
        <span className={valueClass}>{end ? fmt(end) : "—"}</span>
      </button>

      {active && base && (
        <div
          data-datepicker
          role="dialog"
          aria-label="Choose your dates"
          className={`theme-ivory absolute z-30 left-0 right-0 md:left-auto md:w-[44rem] text-golden-blue rounded-3xl border border-golden-blue/10 p-5 md:p-8 shadow-[0_24px_70px_-24px_rgba(29,54,73,0.5)] ${
            // "above" on desktop opens beside the card instead: stacked above it, the tall calendar runs under the navbar.
            placement === "above" ? "bottom-full mb-3 md:bottom-0 md:mb-0 md:right-full md:mr-3" : "top-full mt-3 md:right-0"
          }`}
        >
          <button
            type="button"
            onClick={() => shift(-1)}
            disabled={base <= `${today.slice(0, 7)}-01`}
            aria-label="Previous month"
            className="absolute left-4 top-4 md:left-6 md:top-7 grid place-items-center w-9 h-9 rounded-full border border-golden-blue/25 hover:bg-golden-blue/10 disabled:opacity-25 disabled:hover:bg-transparent"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => shift(1)}
            aria-label="Next month"
            className="absolute right-4 top-4 md:right-6 md:top-7 grid place-items-center w-9 h-9 rounded-full border border-golden-blue/25 hover:bg-golden-blue/10"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <div className="flex gap-10 px-10 md:px-8">
            <Month first={parse(base)} today={today} start={start} end={end} shownEnd={shownEnd} onPick={pick} onHover={setHover} />
            <div className="hidden md:block flex-1 min-w-0">
              <Month first={addMonths(base, 1)} today={today} start={start} end={end} shownEnd={shownEnd} onPick={pick} onHover={setHover} />
            </div>
          </div>

          <p className="mt-5 pt-4 border-t border-golden-blue/10 flex justify-between section-label text-base! opacity-70">
            <span>{active === "out" ? "Now choose your check-out" : "Choose your check-in"}</span>
            {nights > 0 && (
              <span>
                {nights} night{nights > 1 ? "s" : ""}
              </span>
            )}
          </p>
        </div>
      )}
    </>
  );
}

/** One date from the same calendar, for forms. `value` is "YYYY-MM-DD" or "". */
export function DatePicker({ value, onChange, className = "" }: { value: string; onChange: (day: string) => void; className?: string }) {
  const today = useSyncExternalStore(noopSubscribe, clientToday, () => "");
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const base = view ?? `${(value || today).slice(0, 7)}-01`;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    // capture + stopPropagation: inside a popup, Escape closes only the calendar, not the whole form
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey, true);
    };
  }, [open]);

  const arrow = "grid h-9 w-9 place-items-center border border-golden-blue/25 hover:bg-golden-blue/10 disabled:opacity-25";

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => {
          setView(null);
          setOpen(!open);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={`flex items-center justify-between gap-3 text-left ${className}`}
      >
        <span className={value ? "" : "opacity-60"}>{value ? fmt(value) : "Choose a date"}</span>
        <CalendarDays className="h-5 w-5 shrink-0" aria-hidden="true" />
      </button>

      {open && today && (
        <div role="dialog" aria-label="Choose a date" className="absolute left-0 top-full z-30 mt-2 w-[min(20rem,85vw)] border border-golden-blue/20 bg-tulip-white p-4 text-golden-blue shadow-xl">
          <div className="mb-2 flex justify-between">
            <button type="button" aria-label="Previous month" disabled={base <= `${today.slice(0, 7)}-01`} onClick={() => setView(iso(addMonths(base, -1)))} className={arrow}>
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button type="button" aria-label="Next month" onClick={() => setView(iso(addMonths(base, 1)))} className={arrow}>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <Month
            first={parse(base)}
            today={today}
            start={value}
            end={value}
            shownEnd={value}
            onPick={(day) => {
              onChange(day);
              setOpen(false);
            }}
            onHover={() => {}}
          />
        </div>
      )}
    </div>
  );
}
