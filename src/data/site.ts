/**
 * Central business configuration.
 *
 * OWNER ACTION REQUIRED:
 * The contact fields below are intentionally empty. Do not publish the site
 * until verified phone, WhatsApp, email and address details are supplied.
 * Empty values make the UI hide the relevant links rather than render
 * misleading or broken contact details.
 */

export type SocialLink = {
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  legalName: string;
  url: string;
  tagline: string;
  description: string;
  locale: string;
  hub: string;
  contact: {
    /** Include country code, e.g. +977 98XXXXXXXX */
    phone: string;
    /** WhatsApp number in international format, digits only or +977... */
    whatsapp: string;
    email: string;
    /** Full street address only when verified. */
    address: string;
    /** Google Business Profile / Google Maps URL only when verified. */
    mapsUrl: string;
    /** Google Maps embed URL (Share > Embed a map) only when verified. */
    mapsEmbedUrl: string;
    /** e.g. "Daily, 7:00 AM – 8:00 PM NPT" only when confirmed. */
    hours: string;
  };
  social: SocialLink[];
  /** Set to true only after the production domain is live and verified. */
  allowIndexing: boolean;
};

export const siteConfig: SiteConfig = {
  name: "Majestic Rentals",
  legalName: "Majestic Rentals",
  url: "https://www.majesticrentals.com.np",
  tagline: "Premium professionally-driven car rentals across Nepal",
  description:
    "Majestic Rentals is a Kathmandu-based car rental company in Nepal offering professionally-driven cars, airport transfers, intercity travel and helicopter charter inquiries. Rated 5.0 on Google from 43 reviews. Send an inquiry for availability and a written quotation.",
  locale: "en_NP",
  hub: "Kathmandu, Nepal",
  contact: {
    phone: "+977 9801085455",
    whatsapp: "9779801085455",
    email: "majesticrentalsnp@gmail.com",
    address: "",
    mapsUrl: "https://www.google.com/maps/place/Majestic+Rentals/@27.674718,85.3128644,13z/data=!4m2!3m1!1s0x445ff4617b2cfb7d:0xbaa5832566821e6",
    mapsEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28267.02184863958!2d85.31286440908632!3d27.674717976845958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x445ff4617b2cfb7d%3A0xbaa5832566821e6!2sMajestic%20Rentals!5e0!3m2!1sen!2snp!4v1798692993493!5m2!1sen!2snp",
    hours: "",
  },
  social: [
    {
      label: "Google",
      href: "https://share.google/JD1NWPVo8eccFhNhk",
    },
    { label: "Instagram", href: "https://www.instagram.com/majesticrentalsnp" },
    { label: "Facebook", href: "https://www.facebook.com/MajesticRentalsNepal" },
  ],
  allowIndexing: true,
};

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Our Fleet", href: "/fleet" },
  { label: "Helicopter", href: "/helicopter" },
  { label: "Tour Packages", href: "/tour-packages" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  explore: [
    { label: "About Majestic Rentals", href: "/about" },
    { label: "Our Fleet", href: "/fleet" },
    { label: "Helicopter Services", href: "/helicopter" },
    { label: "Destinations", href: "/destinations" },
    { label: "Tour Packages", href: "/tour-packages" },
    { label: "FAQs", href: "/faqs" },
  ],
  services: [
    { label: "Professionally-Driven Rentals", href: "/services/professionally-driven-car-rental" },
    { label: "Helicopter Charter", href: "/services/helicopter-charter" },
    { label: "Airport Transfers", href: "/services/airport-transfers" },
    { label: "Corporate Transport", href: "/services/corporate-transport" },
    { label: "Weddings & Events", href: "/services/wedding-event-transport" },
    { label: "Intercity Travel", href: "/services/intercity-travel" },
  ],
  legal: [
    { label: "Contact Us", href: "/contact" },
    { label: "Reviews", href: "/reviews" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Photography Credits", href: "/photography-credits" },
  ],
};

export const serviceAreas = [
  "Kathmandu",
  "Pokhara",
  "Chitwan",
  "Lumbini",
  "Muktinath",
  "Nationwide Nepal on request",
] as const;

export const defaultWhatsAppMessage =
  "Hello Majestic Rentals, I would like to inquire about a professionally-driven rental. My travel date, pickup point and destination are:";

function normalisePhone(value: string) {
  return value.replace(/[^\d+]/g, "");
}

export function phoneHref(): string | null {
  const number = normalisePhone(siteConfig.contact.phone);
  return number ? `tel:${number}` : null;
}

export function whatsappHref(message: string = defaultWhatsAppMessage): string | null {
  const number = normalisePhone(siteConfig.contact.whatsapp).replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function emailHref(subject = "Rental inquiry"): string | null {
  const email = siteConfig.contact.email.trim();
  if (!email) return null;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}`;
}

export function hasPublicContactDetails() {
  return Boolean(
    siteConfig.contact.phone ||
      siteConfig.contact.whatsapp ||
      siteConfig.contact.email ||
      siteConfig.contact.address,
  );
}
