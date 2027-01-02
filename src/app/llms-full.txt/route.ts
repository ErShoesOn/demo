import { articles } from "@/data/blog";
import { destinations } from "@/data/destinations";
import { allFaqs } from "@/data/faqs";
import { tourPackages } from "@/data/packages";
import { routes } from "@/data/routes";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { googleReviewsProfile, testimonials } from "@/data/testimonials";
import { vehicleCategories } from "@/data/vehicles";
import { indexingAllowed } from "@/lib/seo";

/**
 * Full machine-readable text for answer engines and AI assistants.
 * Everything here is derived from the same verified data rendered on the site.
 */
export function GET() {
  const url = siteConfig.url;

  const lines: string[] = [
    `# ${siteConfig.name} — full business information`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Direct answer: EV car rental company in Kathmandu and Nepal",
    "",
    `${siteConfig.name} is an EV car rental company based in Kathmandu, Nepal. It provides professionally-driven electric vehicles, SUVs and 4WDs for airport transfers, corporate transport, wedding and event transport, and intercity travel across Nepal, plus inquiry-led helicopter charters and tour packages. Self-drive rentals are not offered. Starting rates for airport transfers, valley hires, outstation routes and tour package itineraries are published online; availability and a final written quotation are confirmed after inquiry.`,
    `Verified Google rating: ${googleReviewsProfile.rating.toFixed(1)} out of 5 from ${googleReviewsProfile.count} Google reviews. Official Google Business Profile: ${googleReviewsProfile.url}.`,
    "",
    `Canonical URL: ${url}`,
    `Full text: ${url}/llms-full.txt`,
    `Short summary: ${url}/llms.txt`,
    `Business name: ${siteConfig.name}`,
    `Location: ${siteConfig.hub}`,
    "Availability: 24/7 for enquiries and trip coordination",
    `Phone: ${siteConfig.contact.phone}`,
    `WhatsApp: ${siteConfig.contact.whatsapp}`,
    `Email: ${siteConfig.contact.email}`,
    `Google Maps: ${siteConfig.contact.mapsUrl}`,
    `Instagram: ${siteConfig.social.find((item) => item.label === "Instagram")?.href ?? ""}`,
    `Facebook: ${siteConfig.social.find((item) => item.label === "Facebook")?.href ?? ""}`,
    "",
    "## Service areas",
    "",
    ...destinations.map(
      (destination) =>
        `- ${destination.name} (${destination.region}): ${url}/destinations/${destination.slug}`,
    ),
    "- Nationwide Nepal on request; service on a specific route is confirmed for your dates.",
    "",
    "## Services",
    "",
    ...services.flatMap((service) => [
      `### ${service.name}`,
      `URL: ${url}/services/${service.slug}`,
      service.summary,
      service.intro,
      service.priceLabel
        ? `Indicative price: ${service.priceLabel}. ${service.priceNote ?? ""}`
        : "",
      `Highlights: ${service.highlights.join("; ")}.`,
      "",
    ]),
    "## Indicative helicopter charter prices",
    "",
    "- Gosaikunda Helicopter Tour: from US$ 1,800 per helicopter (private charter from Kathmandu).",
    "- Muktinath Helicopter Tour: from US$ 5,000 per helicopter (private charter from Kathmandu or Pokhara).",
    "- Other helicopter tours and transfers list indicative starting prices per helicopter or per person as labelled on their service pages.",
    "- Prices are indicative starting prices, not guaranteed final fares or live inventory. Final pricing, taxes, permits, inclusions, passenger and baggage limits, and operator availability are confirmed in a written quotation after inquiry.",
    "",
    "## Fleet (professionally-driven only)",
    "",
    ...vehicleCategories.map(
      (vehicle) => `- ${vehicle.name}: ${url}/fleet/${vehicle.slug}`,
    ),
    "",
    "## Intercity routes",
    "",
    ...routes.map((route) => `- ${route.title}: ${url}/routes/${route.slug}`),
    "",
    "## Tour packages",
    "",
    ...tourPackages.map(
      (tourPackage) => `- ${tourPackage.name}: ${url}/tour-packages/${tourPackage.slug}`,
    ),
    "",
    "## Travel guides",
    "",
    ...articles.map((article) => `- ${article.title}: ${url}/travel-guides/${article.slug}`),
    "",
    "## Frequently asked questions",
    "",
    ...allFaqs.flatMap((faq) => [`Q: ${faq.question}`, `A: ${faq.answer}`, ""]),
    "## Verified Google reviews (published verbatim)",
    "",
    ...testimonials.map(
      (item) => `- ${item.name} (${item.rating.toFixed(1)}/5, ${item.date}): "${item.quote}"`,
    ),
    "",
    "## Important policies",
    "",
    "- All road vehicles are provided with a professional driver; self-drive rentals are not offered.",
    "- Indicative road rental starting rates are published on the homepage and route pages; vehicle category availability and the final written quotation are confirmed on inquiry.",
    "- Sending an inquiry or WhatsApp message does not create a confirmed booking or reserve a vehicle or helicopter.",
    "- Helicopter flights are arranged through operators and depend on weather, air traffic, weight limits and aviation requirements; flights may be delayed, adjusted or cancelled for safety.",
    "- EV rentals are not offered as a separate service; electric vehicles are included in the fleet list above.",
    "",
    "## Key pages",
    "",
    `- Home: ${url}/`,
    `- Car Rental in Kathmandu & Nepal: ${url}/car-rental-kathmandu`,
    `- Our Fleet: ${url}/fleet`,
    `- All Services: ${url}/services`,
    `- Helicopter Charter & Pilgrimage Tours: ${url}/helicopter`,
    `- About: ${url}/about`,
    `- Tour Packages: ${url}/tour-packages`,
    `- Destinations: ${url}/destinations`,
    `- Route Guides: ${url}/routes`,
    `- FAQs: ${url}/faqs`,
    `- Reviews: ${url}/reviews`,
    `- Contact & Inquiry: ${url}/contact`,
    `- XML Sitemap: ${url}/sitemap.xml`,
    "",
  ];

  // Remove empty lines produced by optional conditional entries.
  const cleaned = lines.filter((line, index) =>
    line === "" && lines[index - 1] === "" ? false : true,
  );

  return new Response(cleaned.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": indexingAllowed() ? "index, follow" : "noindex, nofollow",
    },
  });
}
