import type { Metadata } from "next";
import { Mail, MessageCircle, Phone } from "lucide-react";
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
import { breadcrumbSchema, faqSchema, howToSchema } from "@/lib/schema";
import { absoluteUrl, pageMetadata } from "@/lib/seo";

const WHATSAPP_NUMBER = "9779801085455";

function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const metadata: Metadata = pageMetadata({
  title: "Contact Our Kathmandu Car Rental Team",
  description:
    "Contact Majestic Rentals, a car rental company in Kathmandu, Nepal, for professionally-driven cars, airport transfers and intercity travel. Share your trip details for a written quotation.",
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

const contactFaqs = [
  {
    question: "Is a driver always included?",
    answer:
      "Yes. Majestic Rentals is professionally driven only. We do not offer self-drive rentals.",
  },
  {
    question: "How is the price decided?",
    answer:
      "We provide a written quotation based on vehicle category, route, duration and waiting time. The price is confirmed before your trip.",
  },
  {
    question: "Is a message a confirmed booking?",
    answer:
      "No. Sending an enquiry starts the process. Availability and terms are confirmed in writing before anything is finalised.",
  },
];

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
        crumbs={[{ label: "Contact" }]}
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



                {!hasPublicContactDetails() ? (
                  <div className="mt-5">
                    <Notice title="Contact details being verified">
                      The phone, email and full address are not published yet.
                      WhatsApp is available now; direct contact links will
                      appear here once verified.
                    </Notice>
                  </div>
                ) : null}

                <div className="mt-6">
                  <div className="flex flex-wrap gap-3">
                    {phone ? (
                      <a
                        href={phone}
                        aria-label="Call us"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 bg-white text-navy-900 transition-colors hover:border-navy-950 hover:text-gold-700"
                      >
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </a>
                    ) : null}
                    {email ? (
                      <a
                        href={email}
                        aria-label="Email us"
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 bg-white text-navy-900 transition-colors hover:border-navy-950 hover:text-gold-700"
                      >
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </a>
                    ) : null}
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="WhatsApp"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 bg-white text-[#25a05a] transition-colors hover:border-navy-950"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </a>
                    {siteConfig.social.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-navy-200 bg-white text-navy-900 transition-colors hover:border-navy-950 hover:text-gold-700"
                      >
                        {social.label === "Instagram" ? (
                          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="3" width="18" height="18" rx="5" />
                            <circle cx="12" cy="12" r="4.2" />
                            <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
                          </svg>
                        ) : social.label === "Facebook" ? (
                          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="currentColor">
                            <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47H15.2c-1.24 0-1.63.78-1.63 1.58v1.88h2.78l-.44 2.91h-2.34V20A10 10 0 0 0 22 12.06Z" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="currentColor">
                            <path d="M21.35 11.1H12.18v2.96h5.27c-.23 1.5-1.8 4.4-5.27 4.4-3.17 0-5.76-2.62-5.76-5.86s2.59-5.86 5.76-5.86c1.8 0 3.01.77 3.7 1.43l2.52-2.43C16.78 4.2 14.73 3.2 12.18 3.2 7.32 3.2 3.4 7.16 3.4 12s3.92 8.8 8.78 8.8c5.07 0 8.44-3.56 8.44-8.58 0-.58-.06-1.02-.14-1.46l-.13.34Z" />
                          </svg>
                        )}
                      </a>
                    ))}
                  </div>
                </div>

                {siteConfig.contact.mapsEmbedUrl ? (
                  <div className="mt-6 overflow-hidden rounded-2xl border border-navy-200 bg-white">
                    <iframe
                      src={siteConfig.contact.mapsEmbedUrl}
                      title="Majestic Rentals location on Google Maps"
                      className="h-[220px] w-full"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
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
            {contactFaqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-navy-100 bg-white p-5"
              >
                <h3 className="text-sm font-bold text-navy-950">{faq.question}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{faq.answer}</p>
              </div>
            ))}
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
          faqSchema(contactFaqs),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
    </>
  );
}
