import {
  Accessibility, ArrowUpDown, BedDouble, BellRing, CircleCheck, CircleParking, ConciergeBell, CreditCard,
  Banknote, FireExtinguisher, Luggage, Map, Mountain, Newspaper, Plane, Shield, Sofa, Sparkles,
  Stethoscope, Utensils, Vault, WashingMachine, Wifi, Zap,
} from "lucide-react";
import Image from "next/image";
import { Facility } from "@/types/content";

interface FacilitiesListProps {
  facilities: Facility[];
}

// Picked from the facility's name; a name that matches nothing gets a tick.
const ICONS: [RegExp, typeof Wifi][] = [
  [/airport/i, Plane],
  [/wi-?fi|internet/i, Wifi],
  [/housekeep|clean/i, Sparkles],
  [/room service/i, BellRing],
  [/restaurant|dining|breakfast/i, Utensils],
  [/laundry/i, WashingMachine],
  [/concierge|reception/i, ConciergeBell],
  [/doctor|nurse|medical/i, Stethoscope],
  [/elevator|lift/i, ArrowUpDown],
  [/parking/i, CircleParking],
  [/luggage/i, Luggage],
  [/fire/i, FireExtinguisher],
  [/card/i, CreditCard],
  [/safe|locker/i, Vault],
  [/newspaper/i, Newspaper],
  [/power/i, Zap],
  [/security/i, Shield],
  [/wheelchair|accessib/i, Accessibility],
  [/lobby|lounge/i, Sofa],
  [/money|exchange|currency/i, Banknote],
  [/hik|trek/i, Mountain],
  [/travel|tour/i, Map],
  [/room|bed/i, BedDouble],
];

// An open list: small icon beside each name, hairlines between rows, plenty of space.
export default function FacilitiesList({ facilities }: FacilitiesListProps) {
  if (facilities.length === 0) {
    return (
      <section className="theme-ivory pb-24 md:pb-40">
        <p className="section-label text-center px-6 opacity-70">No facilities are listed right now &mdash; check back soon.</p>
      </section>
    );
  }

  return (
    <section className="pb-24 md:pb-40">
      <div className="mx-auto max-w-6xl px-6">
        <ul className="list-unstyled grid gap-x-16 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((facility) => {
            const Icon = ICONS.find(([name]) => name.test(facility.title))?.[1] ?? CircleCheck;
            return (
              <li key={facility.slug} className="flex min-w-0 items-center gap-6 border-b border-golden-blue/10 py-8 text-golden-blue">
                {facility.images[0] ? (
                  <Image src={facility.images[0]} alt="" width={32} height={32} className="h-8 w-8 shrink-0 object-contain" />
                ) : (
                  <Icon className="h-8 w-8 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                )}
                <div>
                  <h2 className="font-display text-xl leading-snug">{facility.title}</h2>
                  {facility.tagline && <p className="mt-1 text-sm opacity-75">{facility.tagline}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
