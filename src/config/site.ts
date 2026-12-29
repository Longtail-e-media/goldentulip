import { NavItem } from "@/types/content";

/**
 * ============================================================================
 *  SITE CONFIG — the single source of truth for this property's identity.
 *  Metadata, JSON-LD schema, robots, sitemap, and footer/contact UI all read
 *  from here.
 *
 *  Name, contact, address, menus and social links now come live from the CMS
 *  (`siteregulars`, `menu`, `social` — see getSiteInfo/getMenus/getSocial in
 *  src/lib/data/siteregulars.ts, menu.ts, social.ts). The values below are only the FALLBACK used when the CMS
 *  is unreachable or a field is empty, plus the things the CMS has no field
 *  for (SEO copy, schema type, business facts).
 * ============================================================================
 */

/** Canonical public origin (no trailing slash). Driven by env so staging/prod
 *  differ without code edits; the literal below is only a build-time fallback. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mayurstay.com/hoteltulip"
).replace(/\/$/, "");

export const site = {
  name: "Golden Tulip Bhairahawa",
  shortName: "Golden Tulip",
  /** Appended to the (CMS) name to form the default page title. */
  tagline: "Modern Comfort, Local Charm",
  description:
    "Golden Tulip Bhairahawa is a 4-star hotel in Padsari, near Gautam Buddha International Airport and Lumbini, with rooms and suites, dining, event halls, a pool, spa and fitness centre.",
  keywords: "Golden Tulip Bhairahawa, hotel in Bhairahawa, hotel near Lumbini, Gautam Buddha International Airport hotel, event hall Bhairahawa",
  locale: "en_US",
  /** Schema.org @type(s) describing the business. */
  schemaType: ["Hotel", "LodgingBusiness"] as readonly string[],
} as const;

export const contact = {
  /** Human-readable, shown in the UI. */
  phone: "+977 9801773600",
  phones: ["+977 9801773600", "+977 71 591100"],
  /** Digits only, for https://wa.me/<number>. */
  whatsapp: "9779801773600",
  email: "gm@goldentulipbhairahawanepal.com",
};

/** Physical location — feeds PostalAddress JSON-LD. The CMS holds one free-text address, so
 *  city/region/postal code stay here and only line1 + country are overridden from it. */
export const address = {
  line1: "Thutipipal, Padsari 5",
  city: "Bhairahawa",
  region: "Lumbini Province",
  postalCode: "",
  /** ISO 3166-1 alpha-2. */
  country: "NP",
  // a name search, not a pinned place: replace with the hotel's own "Embed a map" link
  mapEmbedUrl: "https://www.google.com/maps?q=Golden+Tulip+Bhairahawa,+Padsari,+Nepal&output=embed",
  /** Set once known — omitted from JSON-LD GeoCoordinates while null. */
  geo: null as { latitude: number; longitude: number } | null,
};

/** Operational facts surfaced in LodgingBusiness structured data. */
export const business = {
  priceRange: "$$",
  currency: "USD",
  checkinTime: "14:00",
  checkoutTime: "12:00",
  amenities: ["Free Wi-Fi", "Restaurant", "Bar", "Swimming Pool", "Spa", "Fitness Centre", "Event Halls", "Room Service", "24-Hour Front Desk"],
  /**
   * Aggregate review rating for rich results.
   * ⚠ Only set this once it reflects REAL, visible reviews — fabricated or
   *   unverifiable ratings risk a structured-data manual action from Google.
   *   Real Tripadvisor/Booking.com reviews now exist (see getTestimonials),
   *   but an aggregate figure needs the true rating/count from those
   *   platforms, not a count of testimonial entries — left unset.
   */
  aggregateRating: null as {
    ratingValue: string;
    reviewCount: string;
    bestRating: string;
    worstRating: string;
  } | null,
};

export const links = {
  /** Booking-engine page on the PHP backend. It loads Rojai's script, which reads `hotel_code`,
   *  `hotel_check_in` and `hotel_check_out` from the URL. The CMS's siteregulars.booking_code value
   *  (.../hoteltulip/result.php) returns 404 - the page lives under /backend/. */
  bookingEngine: "https://www.mayurstay.com/hoteltulip/backend/result.php",
  /** From siteregulars.booking_code - sent as a hidden field because a GET form drops any ?query in `action`. */
  hotelCode: "YAwleg9",
};

// Fallback menus, used only when the CMS `menu` endpoint is unreachable or empty (see getMenus).
export const quickNav: NavItem[] = [
  { label: "Rooms", href: "/rooms" },
  { label: "Facilities", href: "/facilities" },
  { label: "Offers", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
];

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "The Hotel", href: "/about" },
  {
    label: "Rooms",
    href: "/rooms",
    children: [
      { label: "Superior Twin Room", href: "/rooms/superior-twin-room" },
      { label: "Superior Double Room", href: "/rooms/superior-double-room" },
      { label: "Deluxe Pool View Room", href: "/rooms/deluxe-pool-view-room" },
      { label: "Executive Suite Room", href: "/rooms/executive-suite-room" },
      { label: "Presidential Suite", href: "/rooms/presidential-suite" },
    ],
  },
  { label: "Dining & Bar", href: "/dining" },
  { label: "Meeting & Event", href: "/events" },
  { label: "Facilities", href: "/facilities" },
  { label: "Offers", href: "/offers" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
