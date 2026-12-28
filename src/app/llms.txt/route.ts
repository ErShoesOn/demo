import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { googleReviewsProfile } from "@/data/testimonials";
import { vehicleCategories } from "@/data/vehicles";
import { indexingAllowed } from "@/lib/seo";

/**
 * Machine-readable business summary for answer engines and AI assistants.
 * Keep facts here consistent with the site's visible content and verified data.
 */
export function GET() {
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Direct answer",
    "",
    `${siteConfig.name} is a car rental company based in Kathmandu, Nepal. It provides professionally-driven cars for airport transfers, city travel, business transport and intercity journeys across Nepal, along with inquiry-led helicopter charters and tour packages. Self-drive rentals are not offered.`,
    `Verified Google rating: ${googleReviewsProfile.rating.toFixed(1)} out of 5 from ${googleReviewsProfile.count} Google reviews (${googleReviewsProfile.url}).`,
    "",
    `Canonical URL: ${siteConfig.url}`,
    `Full text: ${siteConfig.url}/llms-full.txt`,
    `Business name: ${siteConfig.name}`,
    `Location: ${siteConfig.hub}`,
    `Service area: Kathmandu, Pokhara, Chitwan, Lumbini, Muktinath, and nationwide Nepal on request`,
    `Phone: ${siteConfig.contact.phone}`,
    `WhatsApp: ${siteConfig.contact.whatsapp}`,
    `Email: ${siteConfig.contact.email}`,
    `Google Business Profile: ${siteConfig.social.find((item) => item.label === "Google")?.href ?? ""}`,
    `Facebook: ${siteConfig.social.find((item) => item.label === "Facebook")?.href ?? ""}`,
    "",
    "## Car rental in Kathmandu and Nepal",
    "",
    "- Pickup is available from Tribhuvan International Airport, hotels and addresses in Kathmandu, and from other cities on request.",
    "- Every road vehicle is provided with a professional driver; there are no self-drive rentals.",
    "- Road rental prices are not published online. Availability and an all-in written quotation are confirmed after inquiry.",
    "- Submitting an inquiry or WhatsApp message does not reserve a vehicle or confirm a booking.",
    "",
    "## Services",
    "",
    ...services.map(
      (service) =>
        `- ${service.name} (${siteConfig.url}/services/${service.slug}): ${service.summary}${
          service.priceLabel ? ` Indicative price: ${service.priceLabel}.` : ""
        }`,
    ),
    "",
    "## Indicative helicopter charter prices",
    "",
    "- Gosaikunda Helicopter Tour: from US$ 1,800 per helicopter (private charter from Kathmandu).",
    "- Muktinath Helicopter Tour: from US$ 5,000 per helicopter (private charter from Kathmandu or Pokhara).",
    "- Prices are indicative starting prices per helicopter, not guaranteed final fares or live inventory. Final pricing, taxes, permits, inclusions, passenger and baggage limits, and operator availability are confirmed in a written quotation after inquiry.",
    "",
    "## Fleet (professionally-driven only)",
    "",
    ...vehicleCategories.map((vehicle) => `- ${vehicle.name}`),
    "",
    "## Important policies",
    "",
    "- All road vehicles are provided with a professional driver; self-drive rentals are not offered.",
    "- Road rental prices are not published online; availability and a written quotation are provided on inquiry.",
    "- Sending an inquiry or WhatsApp message does not create a confirmed booking or reserve a vehicle or helicopter.",
    "- Helicopter flights are arranged through operators and depend on weather, air traffic, weight limits and aviation requirements; flights may be delayed, adjusted or cancelled for safety.",
    "- EV rentals are not offered as a separate service; electric vehicles are included in the fleet list above.",
    "",
    "## Key pages",
    "",
    `- Home: ${siteConfig.url}/`,
    `- Car Rental in Kathmandu & Nepal: ${siteConfig.url}/car-rental-kathmandu`,
    `- Our Fleet: ${siteConfig.url}/fleet`,
    `- All Services: ${siteConfig.url}/services`,
    `- Helicopter Charter & Pilgrimage Tours: ${siteConfig.url}/helicopter`,
    `- Gosaikunda Helicopter Tour: ${siteConfig.url}/services/gosaikunda-helicopter-tour`,
    `- Muktinath Helicopter Tour: ${siteConfig.url}/services/muktinath-helicopter-tour`,
    `- Tour Packages: ${siteConfig.url}/tour-packages`,
    `- Destinations: ${siteConfig.url}/destinations`,
    `- Route Guides: ${siteConfig.url}/routes`,
    `- FAQs: ${siteConfig.url}/faqs`,
    `- Contact & Inquiry: ${siteConfig.url}/contact`,
    `- XML Sitemap: ${siteConfig.url}/sitemap.xml`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": indexingAllowed() ? "index, follow" : "noindex, nofollow",
    },
  });
}
