import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, ShieldCheck, Star } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CheckList } from "@/components/check-list";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { RateTables } from "@/components/rate-tables";
import { SectionHeading } from "@/components/section-heading";
import { TripAtAGlance } from "@/components/trip-at-a-glance";
import { destinations } from "@/data/destinations";
import { services } from "@/data/services";
import { googleReviewsProfile } from "@/data/testimonials";
import {
  breadcrumbSchema,
  faqSchema,
  serviceSchema,
} from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "EV Car Rental in Kathmandu & Nepal with Driver",
  description:
    "Hire a professionally-driven EV, SUV or 4WD in Kathmandu and across Nepal with Majestic Rentals. Airport transfers, city travel and intercity journeys with published starting rates and a written quotation. 5.0 on Google from 43 reviews.",
  path: "/car-rental-kathmandu",
});

const roadServices = services.filter((service) => service.icon !== "helicopter");

const kathmanduFaqs = [
  {
    question: "Which EV car rental company in Kathmandu and Nepal should I choose?",
    answer:
      "Majestic Rentals is a Kathmandu-based EV car rental company in Nepal that provides professionally-driven electric vehicles, SUVs and 4WDs for airport transfers, city travel and intercity journeys. Our official Google Business Profile has a 5.0 rating from 43 verified reviews. We confirm availability, vehicle category and a written quotation before any booking.",
  },
  {
    question: "Do you offer self-drive car rental in Kathmandu?",
    answer:
      "No. Every Majestic Rentals road vehicle is provided with a professional driver. We do not offer self-drive rentals anywhere in Nepal.",
  },
  {
    question: "Can I book an airport pickup at Tribhuvan International Airport?",
    answer:
      "Yes. Share your flight number, arrival time, passenger count and luggage. Once the arrangement is confirmed in writing, we share the driver and pickup details. Send updated flight information if your flight is delayed.",
  },
  {
    question: "How much does car rental cost in Kathmandu and Nepal?",
    answer:
      "Starting rates in Nepali rupees are published on our homepage for airport transfers, half-day and full-day Kathmandu Valley hires and popular outstation routes. Your final quotation depends on the vehicle category, exact pickup point, route, duration, season and inclusions such as fuel, driver allowance and waiting time. Send your travel details and we will confirm availability with a written quotation before anything is booked.",
  },
  {
    question: "Which destinations in Nepal can I travel to with a driver?",
    answer:
      "We are based in Kathmandu and accept requests for Pokhara, Chitwan, Lumbini, Muktinath and other destinations across Nepal on request. Service on a specific route is confirmed for your dates; we do not claim every vehicle is available everywhere.",
  },
  {
    question: "Is submitting an inquiry the same as confirming a booking?",
    answer:
      "No. An inquiry or WhatsApp message starts a conversation and does not reserve a vehicle, driver or price. Your booking is confirmed only after you accept the written quotation and we confirm the arrangement in writing.",
  },
];

const quickFacts = [
  {
    icon: MapPin,
    label: "Base",
    value: "Kathmandu, Nepal",
    text: "Our primary hub for city travel, airport transfers and departures across the country.",
  },
  {
    icon: ShieldCheck,
    label: "Driving",
    value: "Professionally-driven only",
    text: "Every road vehicle comes with a professional driver. Self-drive rentals are not offered.",
  },
  {
    icon: BadgeCheck,
    label: "Booking",
    value: "Written quotation first",
    text: "Availability, route, vehicle category and inclusions are confirmed in writing.",
  },
  {
    icon: Star,
    label: "Reviews",
    value: `${googleReviewsProfile.rating.toFixed(1)} on Google (${googleReviewsProfile.count} reviews)`,
    text: "Verified Google reviews from our official business profile.",
  },
];

export default function CarRentalKathmanduPage() {
  return (
    <>
      <PageHero
        eyebrow="Kathmandu & Nepal"
        title="EV Car Rental Company in Kathmandu & Nepal"
        description="Professionally-driven electric vehicles, SUVs and 4WDs from NPR 2,500 for airport transfers, valley day hires from NPR 5,500 and intercity road journeys across Nepal, with published starting rates and a 15-vehicle fleet."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Car Rental in Kathmandu" },
        ]}
        actions={
          <>
            <ButtonLink href="/contact#inquiry" variant="gold" size="lg">
              Request a car
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/fleet" variant="light" size="lg">
              View our fleet
            </ButtonLink>
          </>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Direct answer"
            title="Private, professionally-driven EV car rental from our Kathmandu base"
            description="We arrange a private EV, SUV or 4WD with a professional driver for travellers who want a clear plan and published starting rates. Pickups are available at Tribhuvan International Airport, hotels and addresses across Kathmandu Valley, and from Pokhara, Chitwan and Lumbini on request."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickFacts.map(({ icon: Icon, label, value, text }) => (
              <div
                key={label}
                className="rounded-2xl border border-navy-100 bg-navy-50/60 p-5"
              >
                <Icon className="h-5 w-5 text-gold-700" aria-hidden="true" />
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.14em] text-navy-600">
                  {label}
                </p>
                <p className="mt-1 text-base font-bold text-navy-950">{value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
                {label === "Reviews" ? (
                  <a
                    href={googleReviewsProfile.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0867b2] underline underline-offset-2 hover:text-[#064e87]"
                  >
                    Read reviews on Google
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Car rental services"
            title="Choose the journey you need"
            description="Every road service below is arranged with a professional driver and confirmed in writing. Open a service page for details, then send your dates and route for availability."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {roadServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group rounded-2xl border border-navy-100 bg-white p-6 shadow-card transition-colors hover:border-navy-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
              >
                <h3 className="text-lg font-bold text-navy-950">
                  {service.name}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {service.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900">
                  View service
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <RateTables className="border-y border-navy-100 bg-[#F5F9FF] py-16 sm:py-20">
        <TripAtAGlance />
      </RateTables>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Where we drive"
                title="Kathmandu and journeys across Nepal"
                description="Kathmandu is our base and the starting point for most itineraries. We also accept requests for journeys between cities and to pilgrimage and mountain destinations across Nepal."
              />
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {destinations.map((destination) => (
                  <Link
                    key={destination.slug}
                    href={`/destinations/${destination.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-navy-100 bg-white px-4 py-3.5 text-sm font-bold text-navy-950 transition-colors hover:border-navy-300 hover:bg-navy-50/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                  >
                    <span>{destination.name}</span>
                    <ArrowRight
                      className="h-4 w-4 text-navy-400 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
              <div className="mt-5">
                <Notice title="Nationwide requests" tone="light">
                  Routes beyond the destinations above can be requested. Service
                  on a specific route, vehicle and date is confirmed in writing
                  after we review your inquiry.
                </Notice>
              </div>
            </div>
            <div className="rounded-3xl border border-navy-100 bg-navy-50/70 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-700">
                Why a driver makes sense here
              </p>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-navy-950">
                Plan the day, not the traffic.
              </h2>
              <div className="mt-6">
                <CheckList
                  items={[
                    "Multiple stops across Kathmandu's historic core and business districts",
                    "Airport arrivals coordinated around your flight and luggage",
                    "Intercity travel with planned stops, without driving fatigue",
                    "Vehicle category matched to passengers, bags and road conditions",
                    "Written quotation stating the route and inclusions before confirmation",
                    "Verified Google reviews, with no invented ratings or testimonials",
                  ]}
                />
              </div>
              <p className="mt-6 text-sm leading-6 text-slate-600">
                Looking for a broader overview?{" "}
                <Link
                  href="/about"
                  className="font-bold text-navy-900 underline decoration-gold-400 decoration-2 underline-offset-4"
                >
                  About Majestic Rentals
                </Link>{" "}
                explains how we confirm availability and quotations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Car rental FAQs"
            title="Common questions about hiring a car in Kathmandu and Nepal"
            description="Direct answers on drivers, pricing, airport pickup, service areas and how a booking is confirmed."
          />
          <div className="mt-8">
            <FaqList items={kathmanduFaqs} />
          </div>
        </div>
      </section>

      <CtaBand
        title="Need a car in Kathmandu or elsewhere in Nepal?"
        description="Share your dates, pickup point, destination, passenger count and luggage. We will check availability and send a written quotation."
        primaryLabel="Send an inquiry"
        primaryHref="/contact#inquiry"
      />
      <JsonLd
        data={[
          serviceSchema({
            name: "EV Car Rental in Kathmandu and Nepal",
            description:
              "Professionally-driven EV, SUV and 4WD rental from Kathmandu for airport transfers, city travel and intercity journeys across Nepal, confirmed with a written quotation.",
            path: "/car-rental-kathmandu",
          }),
          faqSchema(kathmanduFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Car Rental in Kathmandu", path: "/car-rental-kathmandu" },
          ]),
        ]}
      />
    </>
  );
}
