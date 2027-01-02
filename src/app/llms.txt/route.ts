import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { googleReviewsProfile } from "@/data/testimonials";
import { vehicleCategories } from "@/data/vehicles";
import { indexingAllowed } from "@/lib/seo";

/**
 * Machine-readable Markdown summary for answer engines and AI assistants.
 * Keep facts here consistent with the site's visible content and verified data.
 */
export function GET() {
  const url = siteConfig.url;
  const line = (label: string, path: string) => `- [${label}](${url}${path})`;

  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    "## Direct answer",
    "",
    `${siteConfig.name} is an EV car rental company based in Kathmandu, Nepal. It provides professionally-driven electric vehicles, SUVs and 4WDs for airport transfers, city travel, business transport and intercity journeys across Nepal, along with inquiry-led helicopter charters and tour packages. Self-drive rentals are not offered.`,
    `Verified Google rating: ${googleReviewsProfile.rating.toFixed(1)} out of 5 from ${googleReviewsProfile.count} Google reviews ([Official Google Business Profile](${googleReviewsProfile.url})).`,
    "",
    "- Canonical URL: " + url,
    `- [Full text](${url}/llms-full.txt)`,
    `- [XML Sitemap](${url}/sitemap.xml)`,
    `Business name: ${siteConfig.name}`,
    `Location: ${siteConfig.hub}`,
    "Service area: Kathmandu, Nagarkot, Pokhara, Chitwan, Lumbini, Mustang/Muktinath, Manang, Kalinchowk, Pathivara (Taplejung road approach), Langtang trailhead transfers, Everest region Kathmandu transfers, and nationwide Nepal on request",
    "Availability: 24/7 for enquiries and trip coordination",
    `Phone: ${siteConfig.contact.phone}`,
    `WhatsApp: ${siteConfig.contact.whatsapp}`,
    `Email: ${siteConfig.contact.email}`,
    ...(siteConfig.contact.mapsUrl ? [`Google Maps: ${siteConfig.contact.mapsUrl}`] : []),
    ...siteConfig.social.map((item) => `- [${item.label}](${item.href})`),
    "",
    "## Car rental in Kathmandu and Nepal",
    "",
    "- Pickup is available from Tribhuvan International Airport, hotels and addresses in Kathmandu, and from other cities on request.",
    "- Every road vehicle is provided with a professional driver; there are no self-drive rentals.",
    "- Indicative starting rates for road rentals are published on the homepage (e.g. one-way TIA airport transfer from NPR 2,500 in a Sedan / EV, from NPR 5,000 in an SUV / 4WD, from NPR 8,500 in a Hiace Van). Final pricing, vehicle category and availability are confirmed in a written quotation after inquiry.",
    "- Submitting an inquiry or WhatsApp message does not reserve a vehicle or confirm a booking.",
    "",
    "## Services",
    "",
    ...services.map(
      (service) =>
        `- [${service.name}](${url}/services/${service.slug}): ${service.summary}${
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
    ...vehicleCategories.map(
      (vehicle) => `- [${vehicle.name}](${url}/fleet/${vehicle.slug})`,
    ),
    "",
    "## Important policies",
    "",
    "- All road vehicles are provided with a professional driver; self-drive rentals are not offered.",
    "- Road rental starting rates are published online; availability and the final written quotation are provided on inquiry.",
    "- Sending an inquiry or WhatsApp message does not create a confirmed booking or reserve a vehicle or helicopter.",
    "- Helicopter flights are arranged through operators and depend on weather, air traffic, weight limits and aviation requirements; flights may be delayed, adjusted or cancelled for safety.",
    "- EV rentals are not offered as a separate service; electric vehicles are included in the fleet list above.",
    "",
    "## Key pages",
    "",
    line("Home", "/"),
    line("Car Rental in Kathmandu & Nepal", "/car-rental-kathmandu"),
    line("Our Fleet", "/fleet"),
    line("All Services", "/services"),
    line("Helicopter Charter & Pilgrimage Tours", "/helicopter"),
    line("Gosaikunda Helicopter Tour", "/services/gosaikunda-helicopter-tour"),
    line("Muktinath Helicopter Tour", "/services/muktinath-helicopter-tour"),
    line("Tour Packages", "/tour-packages"),
    line("Destinations", "/destinations"),
    line("Route Guides", "/routes"),
    line("FAQs", "/faqs"),
    line("Reviews", "/reviews"),
    line("Contact & Inquiry", "/contact"),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": indexingAllowed() ? "index, follow" : "noindex, nofollow",
    },
  });
}
