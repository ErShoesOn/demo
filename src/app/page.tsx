import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { GoogleReviewsSection } from "@/components/google-reviews-section";
import { FleetMarquee } from "@/components/fleet-marquee";
import { PackageMarquee } from "@/components/package-marquee";
import { JsonLd } from "@/components/json-ld";
import { QuickInquiryCard } from "@/components/quick-inquiry-card";
import { RateTables } from "@/components/rate-tables";
import { SectionHeading } from "@/components/section-heading";
import { TripAtAGlance } from "@/components/trip-at-a-glance";
import { homepageFaqs } from "@/data/faqs";
import { tourPackages } from "@/data/packages";
import { vehicleCategories } from "@/data/vehicles";
import { faqSchema, howToSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "EV Car Rental in Nepal with Driver | Majestic Rentals Kathmandu",
  description:
    "Book electric cars, EVs, SUVs & 4WDs with professional drivers in Kathmandu, Pokhara & Chitwan. Nepal's EV car rental company. 24/7 airport pickups. Get a fast quote today.",
  path: "/",
  absoluteTitle: true,
});

const steps = [
  {
    number: "01",
    title: "Select City & Travel Date",
    text: "Choose your pickup city, travel date, and time that suits your plan.",
    icon: "location",
  },
  {
    number: "02",
    title: "Choose Car",
    text: "Select the vehicle category that fits your route, passengers, and luggage.",
    icon: "car",
  },
  {
    number: "03",
    title: "Verify Yourself",
    text: "Share your contact and trip details so we can confirm the request.",
    icon: "verify",
  },
  {
    number: "04",
    title: "Make Payment",
    text: "Review the quotation and confirm your booking with the agreed payment.",
    icon: "payment",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <section className="relative isolate bg-[#0f2344]">
        <div aria-hidden="true" className="absolute inset-0">
          <Image
            src="/images/hero-section-v2.webp"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            quality={60}
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b1f3f]/55 via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b1f3f]/88 via-[#0f2f5f]/62 to-[#143a77]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f3f]/55 via-transparent to-[#0b1f3f]/10" />
        </div>

        <div className="relative mx-auto flex min-h-[85vh] max-w-7xl items-center px-5 py-32 sm:px-8 sm:py-48">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#cfe0ff]">
              Majestic Rentals
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-7xl">
              Nepal&apos;s EV Car Rental,
              <span className="block text-[#FFB088]">Driven With Care.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-white/86 sm:text-lg">
              Private chauffeur-driven electric vehicles, SUVs &amp; 4WDs for
              airport transfers, intercity travel and custom trips across Nepal.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full bg-[#cc3c00] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_rgba(204,60,0,0.28)] transition-colors hover:bg-[#b23300] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#143A77]"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <p className="mt-6 text-sm font-medium text-white/75">
              EV Rentals • Airport Transfers • SUV &amp; 4WD • Helicopter Services
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-2 sm:py-3">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="relative z-10 -mt-14 -mb-14 grid divide-y divide-[#e3edf5] overflow-hidden rounded-2xl border border-[#dbe8f2] bg-white shadow-[0_14px_34px_rgba(26,72,108,0.10)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Book worry-free!", text: "Written quotation before confirmation", href: "/contact#inquiry" },
              { icon: Clock, title: "Cancel easily", text: "Notify us 8 hours prior", href: "/contact#inquiry" },
              { icon: MapPin, title: "Kathmandu & beyond", text: "Nationwide Nepal on request", href: "/destinations" },
              { icon: Star, title: "Honest reviews", text: "Verified reviews only", href: "/reviews" },
            ].map(({ icon: Icon, title, text, href }) => (
              <Link key={title} href={href} className="flex min-h-[112px] items-center justify-center gap-4 px-6 py-6 text-left transition-colors hover:bg-[#f8fbff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3476E1]">
                <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#e5f8ed] text-[#10B768]">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-tight">
                  <strong className="text-[1.05rem] font-bold text-[#102a43]">{title}</strong>
                  <span className="mt-1.5 text-sm font-medium text-[#60758a]">{text}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F9FF] pb-10 pt-24 sm:pb-14 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">
              Start your journey
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-950 sm:text-[2rem]">
              Tell Us About Your Trip
            </h2>
            <p className="mt-3 text-[15px] leading-7 text-slate-600">
              Airport transfers from NPR 2,500, half-day Kathmandu Valley hire
              from NPR 5,500 and Pokhara transfers from NPR 14,000 — all with a
              professional driver and fuel. Pickups from Tribhuvan International
              Airport and hotels across the Kathmandu Valley, with outstation
              travel across Nepal on request.
            </p>
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,620px)_minmax(0,1fr)] lg:justify-between">
            <QuickInquiryCard />

            <div className="pt-2">
              <p className="text-[1.35rem] font-bold text-[#143A77]">
                Why Travel with Majestic Rentals?
              </p>
              <p className="mt-2 text-sm leading-6 text-[#5B6472]">
                <Link
                  href="/car-rental-kathmandu"
                  className="font-semibold text-[#143A77] underline decoration-[#FC4F01] decoration-2 underline-offset-2 hover:text-[#cc3c00]"
                >
                  Majestic Rentals is a Kathmandu-based EV car rental company in Nepal
                </Link>{" "}
                providing professionally-driven electric vehicles, SUVs and 4WDs
                for airport transfers, city travel and intercity journeys across
                the country.
              </p>
              <ul className="mt-5 space-y-3">
                {[
                  { title: "Published Starting Rates", text: "Airport, valley and outstation prices listed in NPR below." },
                  { title: "15 Fleet Vehicles", text: "Compact EVs, electric SUVs and 4WDs; 10–14 seater vans on request." },
                  { title: "24/7 Airport Pickups", text: "Tribhuvan International Airport and Kathmandu Valley hotels." },
                  { title: "Real Road Distances", text: "Pokhara approx. 200 km (6–8 hrs); Chitwan approx. 150 km (5–7 hrs)." },
                ].map(({ title, text }) => (
                  <li key={title} className="flex items-start gap-3 rounded-[10px] border border-[#dbe8f4] bg-white px-4 py-3 shadow-[0_6px_18px_-12px_rgba(20,58,119,0.35)]">
                    <span aria-hidden="true" className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0e7a49] text-[13px] font-bold leading-none text-white shadow-[0_5px_12px_rgba(14,122,73,0.24)]">✓</span>
                    <div>
                      <p className="text-sm font-bold text-[#143A77]">{title}</p>
                      <p className="mt-0.5 text-xs leading-5 text-[#5B6472]">{text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Our fleet"
              title="Vehicles available for your journey."
              description="Explore our cars and open a vehicle page for full details before enquiry."
            />
            <Link
              href="/fleet"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
            >
              View full fleet
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <FleetMarquee vehicles={vehicleCategories} />
        </div>
      </section>

<section className="overflow-hidden border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-950 sm:text-[2rem]">
              Book your ride in 4 simple steps
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-slate-600">
              From travel details to payment confirmation, the process stays clear and simple.
            </p>
          </div>

          <div className="relative mt-14">
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 220"
              className="pointer-events-none absolute left-0 top-10 hidden h-[220px] w-full lg:block"
              preserveAspectRatio="none"
            >
              <path
                d="M 60 150 C 160 150, 210 40, 320 60 S 470 170, 600 120 S 760 30, 860 70 S 1020 170, 1140 90"
                fill="none"
                stroke="#C9DAEE"
                strokeWidth="4"
                strokeDasharray="10 10"
                strokeLinecap="round"
              />
              <circle cx="60" cy="150" r="7" fill="#3476E1" />
              <circle cx="320" cy="60" r="7" fill="#3476E1" />
              <circle cx="600" cy="120" r="7" fill="#3476E1" />
              <circle cx="860" cy="70" r="7" fill="#3476E1" />
              <circle cx="1140" cy="90" r="7" fill="#FC4F01" />
              {/* car on path */}
              <g transform="translate(455 132) rotate(-18)">
                <rect x="0" y="10" width="46" height="18" rx="4" fill="#FC4F01" />
                <path d="M8 10 L14 1 H32 L38 10 Z" fill="#FF7A3D" />
                <rect x="15" y="3" width="7" height="6" rx="1.2" fill="#FFF3EE" />
                <rect x="24" y="3" width="7" height="6" rx="1.2" fill="#FFF3EE" />
                <circle cx="11" cy="30" r="5.5" fill="#1f2a44" />
                <circle cx="11" cy="30" r="2.3" fill="#9fb3d9" />
                <circle cx="35" cy="30" r="5.5" fill="#1f2a44" />
                <circle cx="35" cy="30" r="2.3" fill="#9fb3d9" />
              </g>
            </svg>

            <ol className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map((step, index) => {
                const offsets = ["lg:pt-28", "lg:pt-0", "lg:pt-20", "lg:pt-2"];
                const icons = {
                  location: (
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" />
                      <circle cx="12" cy="10" r="2.7" />
                    </svg>
                  ),
                  car: (
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 17h-.8A1.2 1.2 0 0 1 3 15.8V13l1.6-4.2A2 2 0 0 1 6.5 7.5h11a2 2 0 0 1 1.9 1.3L21 13v2.8a1.2 1.2 0 0 1-1.2 1.2H19" />
                      <path d="M7 17a2 2 0 1 0 0 .01V17Zm10 0a2 2 0 1 0 0 .01V17Z" />
                      <path d="M9 17h6M6.5 12h11" />
                    </svg>
                  ),
                  verify: (
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 3 19 6v5c0 5-3 7.5-7 10-4-2.5-7-5-7-10V6l7-3Z" />
                      <path d="m9 12 2 2 4-5" />
                    </svg>
                  ),
                  payment: (
                    <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="3" y="6" width="18" height="12" rx="2.5" />
                      <path d="M3 10h18M7 15h3" />
                    </svg>
                  ),
                } as const;
                return (
                  <li key={step.number} className={`relative ${offsets[index] ?? ""}`}>
                    <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
                      <div className="relative">
                        <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#3476E1] shadow-[0_12px_28px_rgba(20,58,119,0.10)] ring-1 ring-[#dbe7f5]">
                          {icons[step.icon]}
                        </span>
                      </div>
                      <h3 className="mt-6 text-lg font-bold text-navy-950">
                        {step.title}
                      </h3>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <RateTables className="border-y border-navy-100 bg-[#F5F9FF] py-16 sm:py-20">
        <TripAtAGlance showSampleTrips={false} />
      </RateTables>

      <GoogleReviewsSection />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Tour packages"
              title="Start with a route. We will shape the detail."
              description="Indicative itineraries for travellers who want a starting point. Each one is adapted to your dates, pace and interests before it becomes a written quotation."
            />
            <Link
              href="/tour-packages"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
            >
              All tour packages
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <PackageMarquee packages={tourPackages} />
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Questions"
                title="The answers that matter before you inquire."
                description="A few common questions about availability, drivers, quotations and how a request becomes a booking."
              />
              <div className="mt-8 rounded-2xl border border-navy-100 bg-navy-50/70 p-5">
                <p className="text-sm font-bold text-navy-950">
                  Still unsure what to ask for?
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Send the dates you have, even if the rest is flexible. We will
                  help you work out a realistic route and vehicle category.
                </p>
                <Link
                  href="/contact#inquiry"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-navy-950"
                >
                  Ask our team
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <Link
                href="/faqs"
                className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-navy-950"
              >
                <CheckCircle2 className="h-4 w-4 text-gold-700" aria-hidden="true" />
                Read all FAQs
              </Link>
            </div>
            <FaqList items={homepageFaqs} />
          </div>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={[
          howToSchema({
            name: "How to arrange a professionally-driven EV car rental in Nepal",
            description:
              "Send your travel details, receive a written quotation, and confirm your journey with Majestic Rentals.",
            steps: [
              {
                title: "Send your inquiry",
                text:
                  "Share your dates, pickup point, destination, passenger count and luggage using the inquiry form.",
              },
              {
                title: "We check availability",
                text:
                  "Our team reviews your route and vehicle options for your dates and confirms what can be arranged.",
              },
              {
                title: "Receive a quotation",
                text:
                  "You get a written quotation with the vehicle category, inclusions and price before anything is confirmed.",
              },
              {
                title: "Confirm your journey",
                text:
                  "Accept the quotation in writing and we confirm the arrangement with you.",
              },
            ],
          }),
          faqSchema(homepageFaqs),
        ]}
      />
    </>
  );
}
