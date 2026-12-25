import type { Metadata } from "next";
import { ArrowRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { ContactEnquiryForm } from "@/components/contact-enquiry-form";
import { JsonLd } from "@/components/json-ld";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { services } from "@/data/services";
import {
  emailHref,
  hasPublicContactDetails,
  phoneHref,
  siteConfig,
} from "@/data/site";
import { vehicleCategories } from "@/data/vehicles";
import { breadcrumbSchema, howToSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const WHATSAPP_NUMBER = "9779801085455";

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Send an enquiry to Majestic Rentals for chauffeur-driven car rental in Nepal. Share your trip details and we will follow up on WhatsApp with availability and a written quotation.",
  path: "/contact",
});

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": absoluteUrl("/contact#webpage"),
  url: absoluteUrl("/contact"),
  name: "Contact Majestic Rentals",
  description:
    "Send an enquiry to Majestic Rentals for chauffeur-driven car rental, airport transfer, and private travel in Nepal.",
  isPartOf: { "@id": absoluteUrl("/#website") },
  about: { "@id": absoluteUrl("/#localbusiness") },
};

export default function ContactPage() {
  const phone = phoneHref();
  const email = emailHref();
  const whatsappUrl = buildWhatsAppUrl(
    "Hello Majestic Rentals, I would like to inquire about a professionally-driven rental.\n\nTravel date:\nPickup location:\nDestination:\nPassengers:\nLuggage:\n\nPlease check availability and send a quotation.",
  );

  const serviceOptions = services.map((service) => ({
    value: service.name,
    label: service.name,
  }));
  const vehicleOptions = vehicleCategories.map((category) => ({
    value: category.name,
    label: category.name,
  }));

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Send your enquiry. We are available 24x7."
        description="Share your travel details and we will follow up on WhatsApp with availability and a written quotation. Every journey is professionally driven and confirmed in writing before it is finalised."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        image={{
          src: "/images/kathmandu-durbar-square.jpg",
          alt: "Kathmandu Durbar Square, a common starting point for travel in Nepal",
          caption:
            "Illustrative image: Kathmandu Durbar Square. Photography credited on our photography credits page.",
        }}
        actions={
          <>
            <ButtonLink href={whatsappUrl} variant="gold" size="lg">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message on WhatsApp
            </ButtonLink>
            {phone ? (
              <ButtonLink href={phone} variant="light" size="lg">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Us
              </ButtonLink>
            ) : null}
          </>
        }
      />

      <section id="inquiry" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Enquiry form"
                title="Tell us about your trip."
                description="Fill in the details below and submit. Your enquiry will open in WhatsApp with the information ready to send."
              />

              <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-800">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-60" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" />
                </span>
                Available 24/7 for enquiries and trip support
              </div>

              <div className="mt-8 rounded-3xl border border-navy-100 bg-white p-5 shadow-card sm:p-8">
                <ContactEnquiryForm
                  serviceOptions={serviceOptions}
                  vehicleOptions={vehicleOptions}
                />
              </div>
            </div>

            <aside className="space-y-6 lg:sticky lg:top-28">
              <div className="rounded-3xl border border-navy-100 bg-navy-50/70 p-6 sm:p-7">
                <h2 className="text-lg font-bold text-navy-950">
                  Contact our team
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Send your enquiry any time. We are available 24x7 to assist
                  with bookings, availability checks, and travel questions.
                </p>

                <div className="mt-5 space-y-3 text-sm">
                  {phone ? (
                    <a
                      href={phone}
                      className="flex items-center gap-3 rounded-xl border border-navy-200 bg-white px-4 py-3 font-semibold text-navy-950 transition-colors hover:border-navy-950"
                    >
                      <Phone
                        className="h-4 w-4 text-gold-700"
                        aria-hidden="true"
                      />
                      {siteConfig.contact.phone}
                    </a>
                  ) : null}
                  {email ? (
                    <a
                      href={email}
                      className="flex items-center gap-3 rounded-xl border border-navy-200 bg-white px-4 py-3 font-semibold text-navy-950 transition-colors hover:border-navy-950"
                    >
                      <Mail
                        className="h-4 w-4 text-gold-700"
                        aria-hidden="true"
                      />
                      {siteConfig.contact.email}
                    </a>
                  ) : null}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-navy-200 bg-white px-4 py-3 font-semibold text-navy-950 transition-colors hover:border-navy-950"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-gold-700"
                      aria-hidden="true"
                    />
                    Message on WhatsApp
                  </a>
                  <div className="flex items-start gap-3 rounded-xl border border-navy-200 bg-white px-4 py-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-navy-950">
                        {siteConfig.contact.address || siteConfig.hub}
                      </p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-500">
                        {siteConfig.contact.address
                          ? "Verified business address"
                          : "Service hub. Full address will be published when verified."}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl border border-navy-200 bg-white px-4 py-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-gold-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-navy-950">Availability</p>
                      <p className="mt-0.5 text-xs leading-5 text-slate-500">
                        We are available 24x7 for enquiries, booking support,
                        and trip coordination.
                      </p>
                    </div>
                  </div>
                </div>

                {!hasPublicContactDetails() ? (
                  <div className="mt-5">
                    <Notice title="Contact details being verified">
                      The phone, email and full address are not published yet.
                      WhatsApp is available now; direct contact links will
                      appear here once verified.
                    </Notice>
                  </div>
                ) : null}

                {siteConfig.contact.mapsUrl ? (
                  <a
                    href={siteConfig.contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 underline decoration-gold-400 decoration-2 underline-offset-4"
                  >
                    Open location in Google Maps
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}

                {siteConfig.social.length > 0 ? (
                  <div className="mt-6">
                    <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-navy-500 mb-3">
                      Follow us
                    </h3>
                    <div className="flex gap-3">
                      {siteConfig.social.map((social) => (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-navy-200 bg-white px-4 py-3 font-semibold text-navy-950 transition-colors hover:border-navy-950 hover:text-gold-700"
                        >
                          {social.label === "Google" ? (
                            <span className="text-gold-700">G</span>
                          ) : (
                            <span className="text-[#1877f2]">f</span>
                          )}
                          {social.label}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-7">
                <h2 className="text-lg font-bold text-navy-950">
                  What happens next
                </h2>
                <ol className="mt-5 space-y-4">
                  {[
                    "Send your travel details using the enquiry form.",
                    "We check vehicle and driver availability for your route.",
                    "You receive a written quotation with the vehicle category, inclusions and price.",
                    "Confirm in writing, and your journey is arranged.",
                  ].map((item, index) => (
                    <li key={item} className="flex gap-3 text-sm leading-6">
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-950 text-[11px] font-bold text-white">
                        {index + 1}
                      </span>
                      <span className="text-slate-600">{item}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-5 border-t border-navy-100 pt-4 text-xs leading-5 text-slate-500">
                  A message is a request, not a confirmed booking. Availability
                  and terms are confirmed in writing before anything is
                  finalised.
                </p>
              </div>


            </aside>
          </div>
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Quick answers"
            title="Common questions about renting a car in Nepal."
            description="Direct answers to the questions travellers ask most often."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl border border-navy-100 bg-white p-5">
              <h3 className="text-sm font-bold text-navy-950">
                Is a driver always included?
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Yes. Majestic Rentals is professionally driven only. We do not
                offer self-drive rentals.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white p-5">
              <h3 className="text-sm font-bold text-navy-950">
                How is the price decided?
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                We provide a written quotation based on vehicle category, route,
                duration and waiting time. The price is confirmed before your
                trip.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-100 bg-white p-5">
              <h3 className="text-sm font-bold text-navy-950">
                Is a message a confirmed booking?
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                No. Sending an enquiry starts the process. Availability and
                terms are confirmed in writing before anything is finalised.
              </p>
            </div>
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          contactPageSchema,
          howToSchema({
            name: "How to contact Majestic Rentals",
            description:
              "Send an enquiry to check availability and receive a written quotation.",
            steps: [
              {
                title: "Send your enquiry",
                text: "Fill in the enquiry form with your travel date, pickup point, destination, and group details.",
              },
              {
                title: "We check availability",
                text: "Our team reviews your route and vehicle options for your dates and confirms what can be arranged.",
              },
              {
                title: "Receive a quotation",
                text: "You get a written quotation with the vehicle category, inclusions and price before anything is confirmed.",
              },
              {
                title: "Confirm your journey",
                text: "Accept the quotation in writing and we confirm the arrangement with you.",
              },
            ],
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
    </>
  );
}
