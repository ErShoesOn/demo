import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
} from "lucide-react";
import { PackageCard, ServiceCard } from "@/components/cards";
import { CtaBand } from "@/components/cta-band";
import { FaqList } from "@/components/faq-list";
import { GoogleReviewsSection } from "@/components/google-reviews-section";
import { JsonLd } from "@/components/json-ld";
import { QuickInquiryCard } from "@/components/quick-inquiry-card";
import { SectionHeading } from "@/components/section-heading";
import { homepageFaqs } from "@/data/faqs";
import { tourPackages } from "@/data/packages";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { faqSchema, howToSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Majestic Rentals | professionally-Driven Car Rentals in Nepal",
  description: siteConfig.description,
  path: "/",
  absoluteTitle: true,
});

const pillars = [
  {
    image: "/images/pillar-chauffeur.svg",
    imageAlt: "Professional chauffeur driving a luxury car through Kathmandu streets, Nepal",
    imageCaption: "Chauffeur-driven car service in Kathmandu, Nepal.",
    title: "Chauffeur-Driven Only",
    text: "Every vehicle is arranged with a driver. We do not offer self-drive rentals.",
  },
  {
    image: "/images/pillar-quotation.svg",
    imageAlt: "Written quotation document with pen on desk, professional car rental paperwork",
    imageCaption: "Written quotation with clear terms.",
    title: "A Written Quotation",
    text: "You receive the route, vehicle category, inclusions and price before anything is confirmed.",
  },
  {
    image: "/images/pillar-kathmandu.svg",
    imageAlt: "Kathmandu valley landscape with mountains and temples, Nepal travel destination",
    imageCaption: "Kathmandu and beyond — intercity travel across Nepal.",
    title: "Kathmandu and Beyond",
    text: "City travel, airport transfers and selected intercity journeys across Nepal on request.",
  },
];

const steps = [
  {
    number: "01",
    title: "Send the details",
    text: "Share your dates, pickup point, destination, passengers and luggage. If plans are still forming, tell us what you know.",
  },
  {
    number: "02",
    title: "We check availability",
    text: "Our team reviews the route and vehicle options for your dates. We tell you honestly if something is not practical.",
  },
  {
    number: "03",
    title: "Receive a quotation",
    text: "You get a written quotation with the vehicle category, inclusions and any conditions that apply.",
  },
  {
    number: "04",
    title: "Confirm in writing",
    text: "Your journey is confirmed only after you accept the quotation and we confirm the arrangement with you.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-sky relative isolate overflow-hidden">
        <h1 className="sr-only">
          Private, professionally-driven car rentals across Nepal
        </h1>
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-[62%] lg:block"
        >
          <Image
            src="/images/hero-road.jpg"
            alt=""
            fill
            sizes="62vw"
            className="object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#F0F8FF] via-[#F0F8FF]/90 to-[#F0F8FF]/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F0F8FF]/75 via-transparent to-[#F0F8FF]/40" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-8 pt-6 sm:px-8 lg:pb-10 lg:pt-8">
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,600px)_minmax(0,450px)] lg:justify-between">
            <QuickInquiryCard />

            <div className="mx-auto w-full max-w-[450px] pt-2">
              <p className="text-center text-[1.35rem] font-bold text-[#143A77]">
                Why Travel with Majestic Rentals?
              </p>
              <ul className="mt-4 space-y-2.5">
                {[
                  {
                    title: "Written Quotations",
                    text: "Know the route, vehicle and included terms upfront.",
                  },
                  {
                    title: "Kathmandu and Beyond",
                    text: "Private intercity travel across Nepal on request.",
                  },
                  {
                    title: "Professional Drivers",
                    text: "Every vehicle is arranged with a professional driver.",
                  },
                  {
                    title: "Verified Reviews Only",
                    text: "We do not publish invented ratings or testimonials.",
                  },
                ].map(({ title, text }) => (
                  <li
                    key={title}
                    className="flex items-start gap-3 rounded-[10px] border border-white/90 bg-white/75 px-4 py-3 shadow-[0_6px_18px_-12px_rgba(20,58,119,0.45)] backdrop-blur-[3px]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#10B768] text-[13px] font-bold leading-none text-white shadow-[0_5px_12px_rgba(16,183,104,0.24)]"
                    >
                      ✓
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#143A77]">{title}</p>
                      <p className="mt-0.5 text-xs leading-5 text-[#5B6472]">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-5 grid divide-y divide-[#e3edf5] overflow-hidden rounded-lg border border-[#dbe8f2] bg-gradient-to-r from-white via-[#f9fcff] to-[#f3f9ff] shadow-[0_10px_28px_rgba(26,72,108,0.08)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {[
              {
                icon: ShieldCheck,
                title: "Book worry-free!",
                text: "Written quotation before confirmation",
                href: "/contact#inquiry",
              },
              {
                icon: MapPin,
                title: "Kathmandu & beyond",
                text: "Nationwide Nepal on request",
                href: "/destinations",
              },
              {
                icon: Star,
                title: "Honest reviews",
                text: "Verified reviews only",
                href: "/reviews",
              },
            ].map(({ icon: Icon, title, text, href }) => (
              <Link
                key={title}
                href={href}
                className="flex min-h-[74px] items-center justify-center gap-3 px-4 py-3 text-left transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#3476E1]"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e5f8ed] text-[#10B768]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="flex flex-col leading-tight">
                  <strong className="text-[0.95rem] font-bold text-[#102a43]">
                    {title}
                  </strong>
                  <span className="mt-1 text-xs font-medium text-[#60758a]">
                    {text}
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <GoogleReviewsSection />

      <section className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="A considered way to travel"
                title="Private transport, planned around your journey."
                description="Majestic Rentals arranges premium professionally-driven vehicles for travellers who want a calm, reliable way to move through Nepal. We keep the process simple: you share the plan, we check what is genuinely available and you receive a clear quotation."
              />
              <div className="mt-9 grid gap-5 sm:grid-cols-3">
                {pillars.map((pillar) => {
                  return (
                    <div
                      key={pillar.title}
                      className="rounded-2xl border border-navy-100 bg-white p-5"
                    >
                      <figure className="relative aspect-[4/3] overflow-hidden rounded-xl border border-navy-100 mb-4">
                        <Image
                          src={pillar.image}
                          alt={pillar.imageAlt}
                          fill
                          sizes="(min-width: 1024px) 28vw, 100vw"
                          className="object-cover"
                        />
                        <figcaption className="absolute bottom-0 left-0 right-0 p-2 bg-black/60 text-[10px] leading-4 text-white text-center">
                          {pillar.imageCaption}
                        </figcaption>
                      </figure>
                      <h2 className="text-sm font-bold text-navy-950">
                        {pillar.title}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {pillar.text}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="rounded-3xl border border-navy-100 bg-navy-50/70 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-700">
                At a glance
              </p>
              <dl className="mt-5 space-y-4 text-sm">
                {[
                  ["Base", siteConfig.hub],
                  ["Service model", "professionally-driven rentals only"],
                  ["Booking", "Inquiry-led; availability confirmed first"],
                  ["Fleet", "Vehicle categories confirmed per request"],
                  ["Coverage", "Kathmandu and nationwide Nepal on request"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-col gap-0.5 border-b border-navy-200/70 pb-4 last:border-0 last:pb-0"
                  >
                    <dt className="text-[11px] font-bold uppercase tracking-[0.14em] text-navy-500">
                      {label}
                    </dt>
                    <dd className="font-semibold text-navy-950">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href="/about"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 underline decoration-gold-400 decoration-2 underline-offset-4 hover:text-navy-950"
              >
                How we work
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Services"
              title="One team for the journeys that matter."
              description="From a single airport pickup to a multi-day itinerary, every service is arranged around the same principle: a private vehicle, a professional driver and a clear quotation."
            />
            <Link
              href="/services"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
            >
              All services
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <SectionHeading
              eyebrow="How it works"
              title="From inquiry to confirmed journey."
              description="No instant checkout and no surprise confirmation. We keep each step explicit so you know exactly what has been agreed."
            />
            <ol className="grid gap-5 sm:grid-cols-2">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-2xl border border-navy-100 bg-white p-5"
                >
                  <span className="text-xs font-bold tracking-[0.18em] text-gold-700">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-navy-950">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Tour packages"
              title="Start with a route. We will shape the detail."
              description="Indicative itineraries for travellers who want a starting point. Each one is adapted to your dates, pace and interests before it becomes a quotation."
            />
            <Link
              href="/tour-packages"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy-200 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
            >
              All tour packages
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tourPackages.map((tourPackage) => (
              <PackageCard
                key={tourPackage.slug}
                tourPackage={tourPackage}
              />
            ))}
          </div>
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
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-navy-950"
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
            name: "How to arrange a professionally-driven car rental in Nepal",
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
