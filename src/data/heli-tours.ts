import type { Service } from "@/data/services";
import type { Faq } from "@/data/types";

type HeliTourInput = {
  slug: string;
  name: string;
  navLabel?: string;
  summary: string;
  intro: string;
  highlights: string[];
  suitedTo?: string[];
  /** Indicative starting price shown on cards and in structured data. */
  priceLabel?: string;
  priceAmount?: string;
  /** Full price context, including any per-person and per-helicopter options. */
  priceNote?: string;
  seoDescription?: string;
};

const standardIncluded = [
  "Coordination of your helicopter charter request",
  "Review of departure point, route, passenger count and baggage",
  "Confirmation of flight plan, landing points and operator conditions",
  "A written quotation stating exactly what is included once confirmed",
];

const standardGoodToKnow = (priceSentence?: string) => [
  ...(priceSentence ? [priceSentence] : []),
  "Indicative prices are starting prices only. Taxes, permits, landing charges, meals, guides and ground transfers are confirmed in your written quotation and may be separate.",
  "Flight times, routes and stops depend on weather, air traffic and operator safety requirements; flights may be delayed, adjusted or cancelled for safety.",
  "Passenger count, total weight and baggage limits are set by the operator and checked before confirmation.",
  "Submitting an inquiry does not reserve an aircraft or confirm a flight; availability and final pricing are confirmed in writing.",
];

function makeHeliService(input: HeliTourInput): Service {
  const priceFaq: Faq[] = input.priceLabel
    ? [
        {
          question: `How much does the ${input.name} cost?`,
          answer: `${input.priceLabel} is the indicative ${input.priceLabel.includes("per person") ? "starting per-person shared-charter" : "starting private charter"} price. ${input.priceNote ?? ""} Final pricing, inclusions and operator availability are confirmed in a written quotation before booking.`,
        },
      ]
    : [];

  const faqs: Faq[] = [
    ...priceFaq,
    {
      question: "Is this a scheduled departure or a private charter?",
      answer:
        "These are inquiry-led helicopter arrangements rather than guaranteed scheduled departures. Where a per-person shared-charter price is listed, it applies only when places on a shared flight are available; private helicopter charters can be requested and quoted separately.",
    },
    {
      question: "What is included in the final quotation?",
      answer:
        "Your written quotation sets out the flight plan, passenger and baggage allowances, and exactly which taxes, permits, landing charges, meals or ground transfers are included. Nothing is confirmed until you receive that written quotation.",
    },
    {
      question: "Can you arrange a chauffeur-driven car with the flight?",
      answer:
        "Yes. Mention your airport or hotel transfer requirements in the inquiry and we will coordinate a professionally-driven car alongside the helicopter arrangement where available.",
    },
  ];

  return {
    slug: input.slug,
    name: input.name,
    navLabel: input.navLabel ?? input.name,
    icon: "helicopter",
    summary: input.summary,
    intro: input.intro,
    image: "/images/fleet/helicopter-service-cutout.webp",
    imageAlt: `Helicopter for ${input.name} inquiries`,
    imageCaption:
      "Flight plan, operator availability and written quotation are confirmed on request.",
    imageAspect: "aspect-[4/3]",
    imageFit: "object-contain object-center",
    imageCutout: true,
    priceLabel: input.priceLabel,
    priceAmount: input.priceAmount,
    priceNote: input.priceNote,
    highlights: input.highlights,
    included: standardIncluded,
    suitedTo: input.suitedTo ?? [
      "Travellers with limited time in Nepal",
      "Private groups and families",
      "Guests combining a flight with road travel",
    ],
    goodToKnow: standardGoodToKnow(
      input.priceNote
        ? `Indicative price: ${input.priceNote.split(".")[0]}.`
        : undefined,
    ),
    faqs,
    seoTitle: `${input.name} in Nepal | Helicopter Charter Inquiry`,
    seoDescription:
      input.seoDescription ??
      `Inquire about the ${input.name} with Majestic Rentals.${
        input.priceLabel ? ` Indicative price: ${input.priceLabel}.` : ""
      } Flight plan, availability and written quotation confirmed on request.`,
  };
}

export const heliTours: Service[] = [
  makeHeliService({
    slug: "everest-base-camp-helicopter-tour",
    name: "Everest Base Camp Helicopter Tour",
    navLabel: "Everest Base Camp Heli Tour",
    summary:
      "A helicopter tour from Kathmandu toward Everest Base Camp, with shared-seat and private charter inquiries.",
    intro:
      "See the Everest region from the air without the multi-day trek. This inquiry-led helicopter tour flies from Kathmandu toward Everest Base Camp and the surrounding Himalayan peaks, with views of the Khumbu icefall and high valleys. Share your preferred date, group size and whether you want a private helicopter or shared-seat places, and we will check availability and send a written quotation.",
    highlights: [
      "Kathmandu to the Everest Base Camp region",
      "Aerial views of the Khumbu valley and high Himalaya",
      "Shared-seat and private charter inquiries",
      "Can be paired with a chauffeur-driven airport transfer",
    ],
    suitedTo: [
      "Travellers with limited time in Nepal",
      "Guests who cannot undertake the Everest Base Camp trek",
      "Small private groups, families and photographers",
    ],
    priceLabel: "Private from US$ 5,299 per helicopter",
    priceAmount: "5299",
    priceNote:
      "Indicative private charter from US$ 5,299 per helicopter; shared-seat places from US$ 1,399 per person when available. Typical duration around 5 hours, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "everest-helicopter-tour-kala-patthar-landing",
    name: "Everest Helicopter Tour with Kala Patthar Landing",
    navLabel: "Everest Heli Tour with Kala Patthar Landing",
    summary:
      "An Everest region helicopter tour with a landing at Kala Patthar, weather and operations permitting.",
    intro:
      "This Everest region flight includes a proposed landing at Kala Patthar, one of the best-known viewpoints for close-up views of Mount Everest, alongside the Khumbu valley and Everest Base Camp area. Landing at this altitude depends on weather, air traffic and operator safety limits. Send your date and group details for a private charter or shared-seat quotation.",
    highlights: [
      "Proposed Kala Patthar landing, conditions permitting",
      "Views of Mount Everest, Nuptse, Lhotse and the Khumbu region",
      "Shared-seat and private charter inquiries",
      "Flight plan and landing confirmed before travel",
    ],
    suitedTo: [
      "Travellers seeking a close Himalayan viewpoint by air",
      "Photographers and small private groups",
      "Guests with limited time for trekking",
    ],
    priceLabel: "Private from US$ 5,299 per helicopter",
    priceAmount: "5299",
    priceNote:
      "Indicative private charter from US$ 5,299 per helicopter; shared-seat places from US$ 1,599 per person when available. Typical duration around 4 hours, subject to weather and landing conditions.",
  }),
  makeHeliService({
    slug: "helicopter-to-everest-view-hotel",
    name: "Helicopter to Everest View Hotel",
    navLabel: "Everest View Hotel Helicopter",
    summary:
      "A helicopter flight from Kathmandu to the Everest View Hotel area in the Khumbu region.",
    intro:
      "Fly from Kathmandu toward the Everest View Hotel near Namche Bazaar, a well-known high-altitude viewpoint for Everest and the surrounding peaks. This is an inquiry-led flight; hotel access, landing arrangements, passenger weight and weather conditions are checked with the operator before any confirmation.",
    highlights: [
      "Kathmandu to the Everest View Hotel area",
      "Views of Everest, Ama Dablam and the Khumbu peaks",
      "Hotel visits and landing permissions checked on inquiry",
      "Ground transfer coordination available on request",
    ],
    suitedTo: [
      "Guests wanting Himalayan views with minimal trekking",
      "Small groups and couples",
      "Travellers combining the flight with a Namche or Lukla itinerary",
    ],
    priceLabel: "From US$ 1,400 per person",
    priceAmount: "1400",
    priceNote:
      "Indicative shared-seat price from US$ 1,400 per person; private charter pricing can be requested and quoted separately. Typical duration around 5 hours, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "everest-base-camp-and-gokyo-lake-helicopter-tour",
    name: "Everest Base Camp and Gokyo Lake Helicopter Tour",
    navLabel: "EBC & Gokyo Lake Heli Tour",
    summary:
      "A combined Everest Base Camp and Gokyo Lake helicopter tour from Kathmandu.",
    intro:
      "See two iconic Everest region landscapes in one flight: Everest Base Camp and the high-altitude Gokyo Lakes area, with views of the Ngozumpa glacier and surrounding peaks. Timings and landing stops are set by the operator on the day according to weather and air traffic. Send your group details for a private charter quotation.",
    highlights: [
      "Everest Base Camp and Gokyo Lake region in one itinerary",
      "Aerial views of the Ngozumpa glacier and Himalayan peaks",
      "Private helicopter charter inquiry",
      "Flight plan and stops confirmed in writing",
    ],
    suitedTo: [
      "Travellers wanting a broader Everest region aerial tour",
      "Small private groups and photographers",
      "Guests with limited time in the mountains",
    ],
    priceLabel: "From US$ 5,500 per helicopter",
    priceAmount: "5500",
    priceNote:
      "Indicative private charter price from US$ 5,500 per helicopter. Typical duration around 6 hours, subject to weather, air traffic and landing conditions.",
  }),
  makeHeliService({
    slug: "everest-photography-tour",
    name: "Everest Photography Tour",
    navLabel: "Everest Photography Heli Tour",
    summary:
      "A helicopter photography flight in the Everest region for mountain views from the air.",
    intro:
      "Designed around photography in the Everest region, this inquiry-led helicopter tour focuses on aerial views of the high Himalaya, glaciers and valleys. Camera and baggage allowances, seating and flight timing are checked with the operator before confirmation. Share your date, group size and equipment needs for a quotation.",
    highlights: [
      "Everest region aerial photography",
      "Views of high peaks, glaciers and the Khumbu valley",
      "Baggage and equipment limits reviewed before confirmation",
      "Shared-seat inquiry; private charter request available",
    ],
    suitedTo: ["Photographers", "Small private groups", "Guests seeking a specialised aerial trip"],
    priceLabel: "From US$ 7,000 per person",
    priceAmount: "7000",
    priceNote:
      "Indicative shared-seat photography flight price from US$ 7,000 per person; private charter pricing can be requested separately. Typical duration around 5 hours, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "luxury-helicopter-tour-in-nepal",
    name: "Luxury Helicopter Tour in Nepal",
    navLabel: "Luxury Helicopter Tour",
    summary:
      "A full-day luxury helicopter experience in the Himalayas, arranged on inquiry.",
    intro:
      "For guests who want a full-day Himalayan flight with a premium itinerary, we arrange luxury helicopter tour inquiries covering iconic mountain scenery and stops set around your schedule. The exact route, inclusions, landing points and aircraft availability are confirmed in writing before travel.",
    highlights: [
      "Full-day premium helicopter itinerary",
      "Customisable route and stops subject to operator conditions",
      "Ground transfer coordination in Kathmandu or Pokhara",
      "Written quotation before confirmation",
    ],
    suitedTo: ["Couples and private groups", "Celebrations and special occasions", "Guests seeking a premium aerial experience"],
    priceLabel: "From US$ 14,000 per person",
    priceAmount: "14000",
    priceNote:
      "Indicative shared-seat luxury tour price from US$ 14,000 per person; private charter options can be requested and quoted separately. Typical duration around 1 day, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "annapurna-base-camp-helicopter-tour",
    name: "Annapurna Base Camp Helicopter Tour",
    navLabel: "Annapurna Base Camp Heli Tour",
    summary:
      "A short helicopter tour from Pokhara to the Annapurna Base Camp region.",
    intro:
      "Fly from Pokhara toward Annapurna Base Camp for close views of the Annapurna massif and the surrounding glacial valley, without the multi-day trek. This inquiry-led flight can be arranged as a shared-seat place or a private helicopter charter, subject to operator availability and mountain weather.",
    highlights: [
      "Departure from Pokhara",
      "Views of Annapurna Base Camp, Machhapuchhre and the Annapurna range",
      "Shared-seat and private charter inquiries",
      "Can be combined with a Pokhara hotel or airport transfer",
    ],
    suitedTo: [
      "Travellers based in Pokhara",
      "Guests with limited time for the Annapurna trek",
      "Small private groups and photographers",
    ],
    priceLabel: "Private from US$ 2,300 per helicopter",
    priceAmount: "2300",
    priceNote:
      "Indicative private charter from US$ 2,300 per helicopter; shared-seat places from US$ 550 per person when available. Typical flight duration around 1 hour, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "langtang-helicopter-tour",
    name: "Langtang Helicopter Tour",
    navLabel: "Langtang Heli Tour",
    summary:
      "A helicopter tour to the Langtang valley and mountain landscapes north of Kathmandu.",
    intro:
      "Explore the Langtang region from the air on an inquiry-led helicopter charter, with views of the Langtang valley, snow peaks and alpine terrain. Landing points, flight time and passenger limits are checked with the operator before we send your written quotation.",
    highlights: [
      "Aerial views of Langtang valley and surrounding peaks",
      "Private helicopter charter inquiry",
      "Short half-day outing, subject to conditions",
      "Ground transfers in Kathmandu can be arranged",
    ],
    suitedTo: [
      "Travellers wanting a short mountain flight near Kathmandu",
      "Small private groups and families",
      "Guests combining the flight with Kathmandu sightseeing",
    ],
    priceLabel: "From US$ 2,200 per helicopter",
    priceAmount: "2200",
    priceNote:
      "Indicative private charter price from US$ 2,200 per helicopter. Typical duration around 2 hours, subject to weather, air traffic and landing conditions.",
  }),
  makeHeliService({
    slug: "damodar-kunda-darshan",
    name: "Damodar Kunda Darshan",
    navLabel: "Damodar Kunda Darshan",
    summary:
      "An inquiry-led helicopter darshan flight to Damodar Kunda in the northern Himalaya.",
    intro:
      "Damodar Kunda is a sacred high-altitude pilgrimage site in the northern Himalaya. We arrange inquiry-led helicopter darshan flights from Kathmandu, checking landing and pilgrimage conditions with the operator before confirming any itinerary and written quotation.",
    highlights: [
      "Kathmandu to Damodar Kunda pilgrimage flight",
      "High-altitude sacred lake darshan",
      "Shared-seat inquiry; private charter on request",
      "Permits, landing conditions and timings confirmed on inquiry",
    ],
    suitedTo: ["Pilgrims", "Small private groups", "Travellers with limited time for high-altitude travel"],
    priceLabel: "From US$ 6,500 per person",
    priceAmount: "6500",
    priceNote:
      "Indicative shared-seat price from US$ 6,500 per person; private charter pricing can be requested separately. Typical duration around 2 hours, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "kailash-manasarovar-yatra",
    name: "Kailash Manasarovar Yatra",
    navLabel: "Kailash Manasarovar Yatra",
    summary:
      "Helicopter yatra inquiries to Kailash and Lake Manasarovar, arranged around permits and weather.",
    intro:
      "We handle inquiry-led helicopter arrangements for the Kailash Manasarovar Yatra. Because this is a high-altitude cross-border pilgrimage, routes, permits, flight windows, passenger requirements and pricing are checked case by case and set out in a written quotation before confirmation.",
    highlights: [
      "Inquiry-led helicopter yatra coordination",
      "Route, permits and flight windows checked case by case",
      "Passenger and baggage limits confirmed before booking",
      "Written quotation before any commitment",
    ],
    suitedTo: ["Pilgrims planning a Kailash Manasarovar yatra", "Small private groups"],
  }),
  makeHeliService({
    slug: "rara-lake-helicopter-tour",
    name: "Rara Lake Helicopter Tour",
    navLabel: "Rara Lake Heli Tour",
    summary:
      "A private helicopter charter inquiry to Rara Lake in far-western Nepal.",
    intro:
      "Rara Lake in Karnali is one of Nepal's most remote high-altitude lakes. Reach it by private helicopter charter from Kathmandu without the multi-day journey, with landing points, park permits, weather and aircraft availability confirmed in writing before travel.",
    highlights: [
      "Kathmandu to Rara Lake private charter",
      "Views of Rara Lake and the Karnali hills",
      "Permits and landing points confirmed on inquiry",
      "Suitable for small private groups",
    ],
    suitedTo: ["Travellers visiting remote Nepal", "Nature photographers", "Small private groups"],
    priceLabel: "From US$ 10,700 per helicopter",
    priceAmount: "10700",
    priceNote:
      "Indicative private charter price from US$ 10,700 per helicopter. Typical duration around 6 hours, subject to weather, permits and flight operations.",
  }),
  makeHeliService({
    slug: "kathmandu-to-lukla-helicopter",
    name: "Kathmandu to Lukla Helicopter",
    navLabel: "Kathmandu to Lukla Helicopter",
    summary:
      "Helicopter flight inquiries from Kathmandu to Lukla for Everest region access.",
    intro:
      "Arrange a helicopter flight from Kathmandu to Lukla, the gateway to the Everest region. Lukla's mountain airstrip is weather-sensitive, so flight times and landing slots are confirmed with the operator before travel. Ask about shared-seat places or a private helicopter charter.",
    highlights: [
      "Kathmandu to Lukla by helicopter",
      "Useful for Everest trek start or tight connections",
      "Shared-seat and private charter inquiries",
      "Weather and airport slot confirmed before travel",
    ],
    suitedTo: ["Trekkers heading to the Everest region", "Travellers on tight schedules", "Small private groups"],
    priceLabel: "From US$ 480 per person",
    priceAmount: "480",
    priceNote:
      "Indicative shared-seat price from US$ 480 per person; private charter pricing can be requested separately. Typical flight time around 50 minutes, subject to weather and air traffic at Lukla.",
  }),
  makeHeliService({
    slug: "lukla-to-namche",
    name: "Lukla to Namche Helicopter",
    navLabel: "Lukla to Namche Helicopter",
    summary:
      "A short private helicopter hop from Lukla to Namche Bazaar.",
    intro:
      "Skip the steep first day of the Everest trek with a private helicopter flight from Lukla to the Namche Bazaar area. Landing points, passenger weight and baggage limits are checked with the operator before confirmation.",
    highlights: [
      "Lukla to Namche Bazaar area by helicopter",
      "Private charter inquiry",
      "Short flight saving trekking time and ascent",
      "Baggage and landing limits checked in advance",
    ],
    suitedTo: ["Everest trekkers", "Small private groups", "Guests with limited trekking time"],
    priceLabel: "From US$ 750 per helicopter",
    priceAmount: "750",
    priceNote:
      "Indicative private charter price from US$ 750 per helicopter. Typical flight time around 30 minutes, subject to weather and landing conditions.",
  }),
  makeHeliService({
    slug: "lukla-to-base-camp-helicopter",
    name: "Lukla to Base Camp Helicopter",
    navLabel: "Lukla to Everest Base Camp Helicopter",
    summary:
      "A private helicopter transfer from Lukla toward Everest Base Camp.",
    intro:
      "Fly from Lukla toward Everest Base Camp by private helicopter charter, reducing the trekking days between the airstrip and the Base Camp region. Landing points and flight timing depend on weather, altitude and operator safety rules.",
    highlights: [
      "Lukla to Everest Base Camp region",
      "Private helicopter charter inquiry",
      "Baggage and weight limits reviewed before confirmation",
      "Useful for shortened Everest itineraries",
    ],
    suitedTo: ["Everest trekkers", "Small private groups", "Guests on a compressed schedule"],
    priceLabel: "From US$ 2,200 per helicopter",
    priceAmount: "2200",
    priceNote:
      "Indicative private charter price from US$ 2,200 per helicopter. Typical flight time around 25 minutes, subject to weather and landing conditions.",
  }),
  makeHeliService({
    slug: "gorakshep-to-lukla-helicopter",
    name: "Gorakshep to Lukla Helicopter",
    navLabel: "Gorakshep to Lukla Helicopter",
    summary:
      "Helicopter exit flight inquiries from Gorakshep to Lukla after an Everest trek.",
    intro:
      "Arrange an exit flight from Gorakshep to Lukla after visiting Everest Base Camp or Kala Patthar. Choose a shared-seat place when available or request a private helicopter charter. Timing depends on weather and Lukla air traffic.",
    highlights: [
      "Gorakshep to Lukla helicopter exit",
      "Shared-seat and private charter inquiries",
      "Helps avoid retracing the trek to Lukla",
      "Baggage limits checked before confirmation",
    ],
    suitedTo: ["Everest trekkers returning to Lukla", "Small private groups"],
    priceLabel: "Private from US$ 1,700 per helicopter",
    priceAmount: "1700",
    priceNote:
      "Indicative private charter from US$ 1,700 per helicopter; shared-seat places from US$ 600 per person when available. Typical flight time around 20 minutes, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "gokyo-to-lukla-helicopter",
    name: "Gokyo to Lukla Helicopter",
    navLabel: "Gokyo to Lukla Helicopter",
    summary:
      "Helicopter exit flight inquiries from the Gokyo valley to Lukla.",
    intro:
      "Fly out from the Gokyo area to Lukla by helicopter after touring the Gokyo Lakes and Cho La route. Shared-seat places and private charter requests are handled on inquiry, subject to landing conditions, weather and passenger weight.",
    highlights: [
      "Gokyo valley to Lukla helicopter exit",
      "Shared-seat and private charter inquiries",
      "Reduces the return trek after Gokyo",
      "Landing points and weight limits checked in advance",
    ],
    suitedTo: ["Gokyo and Everest region trekkers", "Small private groups"],
    priceLabel: "Private from US$ 1,700 per helicopter",
    priceAmount: "1700",
    priceNote:
      "Indicative private charter from US$ 1,700 per helicopter; shared-seat places from US$ 650 per person when available. Typical flight time around 40 minutes, subject to weather and landing conditions.",
  }),
  makeHeliService({
    slug: "dingboche-to-lukla-helicopter-flight",
    name: "Dingboche to Lukla Helicopter Flight",
    navLabel: "Dingboche to Lukla Helicopter",
    summary:
      "Helicopter exit flight inquiries from Dingboche to Lukla.",
    intro:
      "Shorten your Everest region return journey with a helicopter flight from Dingboche to Lukla. Places and private charter options are checked on inquiry, along with weather, landing conditions and baggage limits.",
    highlights: [
      "Dingboche to Lukla helicopter exit",
      "Shared-seat inquiry; private charter on request",
      "Saves trekking days on the return leg",
      "Confirmed in writing before travel",
    ],
    suitedTo: ["Everest trekkers", "Small private groups"],
    priceLabel: "From US$ 500 per person",
    priceAmount: "500",
    priceNote:
      "Indicative shared-seat price from US$ 500 per person; private charter pricing can be requested separately. Typical flight time around 40 minutes, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "lobuche-to-lukla-helicopter-flight",
    name: "Lobuche to Lukla Helicopter Flight",
    navLabel: "Lobuche to Lukla Helicopter",
    summary:
      "Helicopter exit flight inquiries from Lobuche to Lukla.",
    intro:
      "Arrange a helicopter flight from Lobuche back to Lukla, with shared-seat places when available or a private helicopter charter. Weather, air traffic and passenger weight are reviewed with the operator before confirmation.",
    highlights: [
      "Lobuche to Lukla helicopter exit",
      "Shared-seat and private charter inquiries",
      "Useful after an Everest Base Camp itinerary",
      "Baggage and weight limits checked in advance",
    ],
    suitedTo: ["Everest trekkers", "Small private groups"],
    priceLabel: "Private from US$ 1,600 per helicopter",
    priceAmount: "1600",
    priceNote:
      "Indicative private charter from US$ 1,600 per helicopter; shared-seat places from US$ 550 per person when available. Typical flight time around 25 minutes, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "gorakshep-to-kathmandu-helicopter-flight",
    name: "Gorakshep to Kathmandu Helicopter Flight",
    navLabel: "Gorakshep to Kathmandu Helicopter",
    summary:
      "Direct helicopter flight inquiries from Gorakshep back to Kathmandu.",
    intro:
      "Fly directly from Gorakshep to Kathmandu after completing your Everest Base Camp or Kala Patthar visit, avoiding the return trek and Lukla connection. Shared-seat places and private charter options are confirmed on inquiry.",
    highlights: [
      "Gorakshep directly to Kathmandu",
      "Shared-seat and private charter inquiries",
      "Avoids retracing the trek to Lukla",
      "Weather and high-altitude limits checked before confirmation",
    ],
    suitedTo: ["Everest trekkers returning to Kathmandu", "Travellers on tight schedules", "Small private groups"],
    priceLabel: "Private from US$ 4,800 per helicopter",
    priceAmount: "4800",
    priceNote:
      "Indicative private charter from US$ 4,800 per helicopter; shared-seat places from US$ 1,250 per person when available. Typical flight time around 1 hour, subject to weather and flight operations.",
  }),
  makeHeliService({
    slug: "pheriche-to-kathmandu-by-helicopter",
    name: "Pheriche to Kathmandu by Helicopter",
    navLabel: "Pheriche to Kathmandu Helicopter",
    summary:
      "Helicopter flight inquiries from Pheriche back to Kathmandu.",
    intro:
      "Arrange a direct helicopter flight from Pheriche to Kathmandu on your return from the Everest region. Ask about shared-seat availability or a private helicopter charter; landing conditions, weather and baggage allowances are checked before confirmation.",
    highlights: [
      "Pheriche directly to Kathmandu",
      "Shared-seat and private charter inquiries",
      "Shortens the return from the Khumbu valley",
      "Written quotation before travel",
    ],
    suitedTo: ["Everest trekkers", "Travellers with limited time", "Small private groups"],
    priceLabel: "Private from US$ 4,300 per helicopter",
    priceAmount: "4300",
    priceNote:
      "Indicative private charter from US$ 4,300 per helicopter; shared-seat places from US$ 1,050 per person when available. Typical flight time around 1 hour, subject to weather and flight operations.",
  }),
];
