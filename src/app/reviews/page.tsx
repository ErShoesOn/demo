import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BadgeCheck, MessageSquareQuote, Star } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { Notice } from "@/components/notice";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { googleReviewsProfile, reviewsNote, testimonials } from "@/data/testimonials";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Verified Google Reviews | Kathmandu EV Car Rental Company",
  description:
    "Read verified Google reviews of Majestic Rentals, an EV car rental company in Kathmandu, Nepal. We publish only genuine feedback and never invent names, quotes, ratings or dates.",
  path: "/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="Genuine feedback, published honestly."
        description="Genuine feedback from our official Google Business Profile, reproduced as published. Below are our review policy and the verified reviews we display."
        crumbs={[{ label: "Reviews" }]}
        actions={
          <a
            href={googleReviewsProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-br from-[#cc3c00] to-[#b23300] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_22px_-8px_rgba(252,79,1,0.55)] transition-transform hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143A77] focus-visible:ring-offset-2"
          >
            {googleReviewsProfile.rating.toFixed(1)} on Google (
            {googleReviewsProfile.count} reviews)
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        }
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {testimonials.length > 0 ? (
            <>
              <p className="mx-auto mb-8 max-w-2xl text-center text-sm leading-7 text-slate-600">
                {reviewsNote}{" "}
                <a
                  href={googleReviewsProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#0867b2] underline underline-offset-2 hover:text-[#064e87]"
                >
                  Read all {googleReviewsProfile.count} reviews on Google
                </a>
                .
              </p>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {testimonials.map((testimonial) => (
                  <article
                    key={`${testimonial.name}-${testimonial.date}`}
                    className="relative overflow-hidden rounded-2xl border border-navy-100 bg-white p-6 shadow-card"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#3476E1] to-[#FC4F01]"
                    />
                    <div
                      className="flex items-center gap-1 text-[#f5b400]"
                      aria-label={`${testimonial.rating.toFixed(1)} out of 5 stars`}
                    >
                      {Array.from({ length: testimonial.rating }).map(
                        (_, index) => (
                          <Star
                            key={index}
                            className="h-4 w-4 fill-current"
                            aria-hidden="true"
                          />
                        ),
                      )}
                      <span className="ml-1.5 text-xs font-semibold text-slate-500">
                        {testimonial.rating.toFixed(1)}
                      </span>
                    </div>
                    <blockquote className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-700">
                      “{testimonial.quote}”
                    </blockquote>
                    <footer className="mt-5 border-t border-navy-100 pt-4 text-xs text-slate-500">
                      <p className="font-bold text-navy-950">
                        {testimonial.name}
                      </p>
                      <p className="mt-0.5">
                        {[testimonial.location, testimonial.date, testimonial.source]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </footer>
                  </article>
                ))}
              </div>
            </>
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div>
                <div className="rounded-3xl border border-navy-100 bg-navy-50/70 p-8 text-center sm:p-12">
                  <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-navy-900 shadow-sm">
                    <MessageSquareQuote
                      className="h-6 w-6"
                      aria-hidden="true"
                    />
                  </span>
                  <h2 className="mt-5 text-2xl font-bold tracking-[-0.01em] text-navy-950">
                    No verified reviews published yet
                  </h2>
                  <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
                    {reviewsNote}
                  </p>
                  <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-600">
                    If you have travelled with us and would like to share
                    feedback, contact us. We will ask for your permission before
                    publishing anything, and we will not edit a quote to change
                    its meaning.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <ButtonLink href="/contact" variant="primary" size="md">
                      Share feedback
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </ButtonLink>
                    <ButtonLink href="/about" variant="secondary" size="md">
                      How we work
                    </ButtonLink>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <Notice title="Why this page is empty">
                  Publishing fabricated names, quotes or star ratings would
                  mislead you and break the trust the rest of this site is built
                  on. Verified feedback will be added here when it exists.
                </Notice>
                <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                  <div className="flex items-start gap-3">
                    <BadgeCheck
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-base font-bold text-navy-950">
                        What we publish
                      </h2>
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                        <li>Feedback from a customer we can identify.</li>
                        <li>Permission to publish the comment.</li>
                        <li>
                          The source or context of the feedback, where relevant.
                        </li>
                        <li>
                          A genuine date, shown alongside the comment.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-card">
                  <div className="flex items-start gap-3">
                    <Star
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-700"
                      aria-hidden="true"
                    />
                    <div>
                      <h2 className="text-base font-bold text-navy-950">
                        What we do not publish
                      </h2>
                      <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                        <li>Invented reviews or customer names.</li>
                        <li>Unverified star ratings or review counts.</li>
                        <li>Quotes edited to change their meaning.</li>
                        <li>
                          A review link or embed before an official profile is
                          confirmed.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-5 text-slate-500">
                  Read our{" "}
                  <Link
                    href="/privacy-policy"
                    className="font-semibold text-navy-900 underline decoration-gold-400 decoration-2 underline-offset-4"
                  >
                    privacy policy
                  </Link>{" "}
                  for how feedback and inquiry information are handled.
                </p>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="border-y border-navy-100 bg-navy-50/60 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Before you book"
            title="A clear process is better than a perfect score."
            description="We do not use ratings to imply a guarantee. What we can offer is a clear inquiry process, honest availability and a written quotation before you commit."
            align="center"
          />
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3">
            {[
              {
                title: "Ask",
                text: "Send your dates, route, passengers and luggage. We check what can realistically be arranged.",
              },
              {
                title: "Confirm",
                text: "You receive a written quotation with the vehicle category, inclusions and exclusions.",
              },
              {
                title: "Travel",
                text: "Once confirmed, we share the driver and pickup details. Changes are handled as openly as possible.",
              },
            ].map((step) => (
              <div
                key={step.title}
                className="rounded-2xl border border-navy-100 bg-white p-6 text-center shadow-card"
              >
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold-700">
                  {step.title}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Tell us how the journey went."
        description="If you have travelled with us, we welcome honest feedback. If you are planning a trip, send your questions and we will answer them clearly."
        primaryLabel="Contact us"
        primaryHref="/contact"
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Reviews", path: "/reviews" },
        ])}
      />
    </>
  );
}
