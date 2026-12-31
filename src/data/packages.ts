import type { Faq } from "@/data/types";

export type TourPackage = {
  slug: string;
  name: string;
  duration: string;
  summary: string;
  intro: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  destinations: string[];
  bestFor: string[];
  itinerary: { day: string; title: string; text: string }[];
  included: string[];
  notIncluded: string[];
  notes: string[];
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
};

/**
 * These outlines are planning frameworks, not fixed products. The transport
 * base rate is confirmed at NPR 12,000 per day; each package's starting amount
 * is calculated as duration (days) x this daily rate. Final quotations are
 * confirmed in writing.
 */
export const TOUR_PACKAGE_DAILY_RATE_NPR = 12_000;

export function packageDays(duration: string): number {
  const match = duration.match(/^(\d+)\s*days?/i);
  return match ? Number(match[1]) : 1;
}

export function packageStartingPriceNpr(
  tourPackage: Pick<TourPackage, "duration">,
): number {
  return packageDays(tourPackage.duration) * TOUR_PACKAGE_DAILY_RATE_NPR;
}

export function formatNpr(amount: number): string {
  return `NPR ${amount.toLocaleString("en-US")}`;
}

export const tourPackages: TourPackage[] = [
  {
    slug: "kathmandu-valley-heritage",
    name: "Kathmandu Valley Heritage",
    duration: "3 days / 2 nights",
    summary:
      "A short private itinerary covering the valley's best-known heritage sites with a professional driver on hand.",
    intro: [
      "This three-day outline is designed for travellers who want a thoughtful introduction to the Kathmandu Valley without rushing between sites. It combines the old city, Boudhanath and the historic cities of Patan and Bhaktapur.",
      "The itinerary is indicative. We confirm timings, vehicle category and the final route with your quotation, and can adjust the pace to your interests.",
    ],
    image: "/images/kathmandu-durbar-square.jpg",
    imageAlt: "Temple architecture in Kathmandu Durbar Square",
    imageCaption:
      "Kathmandu Durbar Square. Photo: Vyacheslav Argenberg / UnpetitproleX, CC BY 4.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Patan", "Bhaktapur"],
    bestFor: [
      "First-time visitors to Nepal",
      "Short stopovers with two or three free days",
      "Travellers interested in art and architecture",
      "Guests who prefer a private vehicle and driver",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival and the old city",
        text: "Airport pickup, hotel check-in and a relaxed introduction to Kathmandu Durbar Square and the surrounding old-city lanes. The pace depends on your arrival time.",
      },
      {
        day: "Day 2",
        title: "Boudhanath and Patan",
        text: "Morning at Boudhanath Stupa, then continue to Patan Durbar Square and the surrounding craft districts. Your driver handles the cross-city movement and parking.",
      },
      {
        day: "Day 3",
        title: "Bhaktapur and departure",
        text: "A morning in Bhaktapur's historic core, followed by a return to your hotel or the airport. We build in a realistic buffer for departure traffic.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the agreed itinerary",
      "Airport pickup and drop-off as scheduled",
      "Fuel and driver allowance as stated in the quotation",
      "Pre-trip coordination and a written itinerary",
    ],
    notIncluded: [
      "Hotel accommodation and meals",
      "Monument entrance fees and guide services",
      "Personal expenses and travel insurance",
      "Anything not specifically listed in the quotation",
    ],
    notes: [
      "This is an indicative outline, not a fixed package.",
      "Opening hours, ticket prices and access rules can change.",
      "Traffic and festival days can affect the order of visits.",
      "Tell us about mobility needs so we can plan walking distances realistically.",
    ],
    faqs: [
      {
        question: "Can this itinerary be shortened to two days?",
        answer:
          "It can be adjusted if your time is limited. Tell us which sites matter most and we will propose a realistic two-day version.",
      },
      {
        question: "Are entrance tickets included?",
        answer:
          "No. Monument and site entrance fees are separate and should be confirmed at the time of travel.",
      },
      {
        question: "Can we add a guide?",
        answer:
          "Guiding is arranged separately from transport. Tell us the languages you need and we can discuss options with a qualified provider.",
      },
    ],
    seoTitle: "Kathmandu Valley Heritage Tour Package",
    seoDescription:
      "Request a private 3-day Kathmandu Valley heritage itinerary covering Durbar Square, Boudhanath, Patan and Bhaktapur with a professional driver.",
  },
  {
    slug: "kathmandu-nagarkot-escape",
    name: "Kathmandu & Nagarkot Escape",
    duration: "4 days / 3 nights",
    summary:
      "A short private getaway combining Kathmandu heritage with a hill-station sunrise and mountain-view break in Nagarkot.",
    intro: [
      "This four-day outline suits travellers who want Kathmandu's culture with a quiet hill escape nearby. It pairs valley sightseeing with a Nagarkot stay for sunrise views when weather allows.",
      "The itinerary is indicative. We confirm the route, stops, vehicle category and timing in your written quotation, and can adjust the pace to your arrival and departure.",
    ],
    image: "/images/boudhanath-stupa.jpg",
    imageAlt: "Boudhanath Stupa in Kathmandu Valley",
    imageCaption:
      "Boudha Stupa, Kathmandu. Photo: Nabin K. Sapkota, CC BY-SA 4.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Nagarkot"],
    bestFor: [
      "Short Nepal trips with a relaxed pace",
      "Couples and families",
      "Travellers who want sunrise views near Kathmandu",
      "Guests combining culture with a quiet hill stay",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kathmandu",
        text: "Airport pickup and hotel transfer. If time allows, enjoy a gentle introduction to nearby heritage areas at a comfortable pace.",
      },
      {
        day: "Day 2",
        title: "Kathmandu Valley sightseeing",
        text: "A private day visiting selected heritage sites such as Boudhanath, Pashupatinath area viewpoints from outside, Patan or Bhaktapur, planned around traffic and your interests.",
      },
      {
        day: "Day 3",
        title: "Drive to Nagarkot",
        text: "Travel to Nagarkot for a hill-station break. The evening is free to relax and enjoy the views when conditions are clear.",
      },
      {
        day: "Day 4",
        title: "Sunrise and departure",
        text: "Optional early sunrise viewpoint visit, then return to Kathmandu for hotel drop-off or airport transfer with a realistic time buffer.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the agreed itinerary",
      "Airport pickup and drop-off as scheduled",
      "Kathmandu–Nagarkot transfers as planned",
      "Pre-trip coordination and a written quotation",
    ],
    notIncluded: [
      "Hotel accommodation and meals",
      "Monument entrance fees and guide services",
      "Personal expenses and travel insurance",
      "Anything not specifically listed in the quotation",
    ],
    notes: [
      "Mountain views depend on weather and visibility.",
      "This is an indicative outline, not a fixed package.",
      "Road and traffic conditions can affect departure times.",
      "We can extend the trip with Bhaktapur or Dhulikhel on request.",
    ],
    faqs: [
      {
        question: "Is Nagarkot good for mountain views?",
        answer:
          "Nagarkot is known for sunrise and hill views, but visibility depends on weather and season. We plan timing realistically rather than guaranteeing views.",
      },
      {
        question: "Can we add Bhaktapur to this trip?",
        answer:
          "Yes. Bhaktapur fits well on the way to or from Nagarkot. Tell us your timing and we will suggest a practical route.",
      },
      {
        question: "Is this trip suitable for families?",
        answer:
          "Yes, it is a comfortable short trip with limited driving. We can suggest a suitable vehicle based on passenger and luggage needs.",
      },
    ],
    seoTitle: "Kathmandu and Nagarkot Tour Package",
    seoDescription:
      "Request a private 4-day Kathmandu and Nagarkot itinerary with a professional driver. Combine valley heritage with a hill-station sunrise escape near Kathmandu.",
  },
  {
    slug: "kathmandu-pokhara-escape",
    name: "Kathmandu & Pokhara Escape",
    duration: "5 days / 4 nights",
    summary:
      "A balanced private itinerary combining the Kathmandu Valley with lakeside Pokhara and the Annapurna views.",
    intro: [
      "This five-day outline pairs the cultural density of Kathmandu with the open landscape around Pokhara. It is a good fit for travellers who want a private road journey rather than a rushed domestic flight.",
      "The days are deliberately flexible. We confirm the road plan, vehicle and stops with your quotation, and can adjust the balance between sightseeing and rest.",
    ],
    image: "/images/pokhara-phewa-lake.jpg",
    imageAlt: "Phewa Lake in Pokhara with hills behind",
    imageCaption:
      "Phewa Lake, Pokhara. Photo: Vyacheslav Argenberg, CC BY 4.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Pokhara"],
    bestFor: [
      "Couples and families",
      "Travellers with about a week in Nepal",
      "Guests who want culture and mountain scenery",
      "Road travellers who prefer a private car",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kathmandu",
        text: "Airport pickup and hotel transfer, with a gentle introduction to the city depending on your arrival time.",
      },
      {
        day: "Day 2",
        title: "Kathmandu Valley highlights",
        text: "A private day covering selected heritage sites such as Boudhanath and Patan or Bhaktapur, paced around your interests.",
      },
      {
        day: "Day 3",
        title: "Drive to Pokhara",
        text: "An early departure for the scenic road journey, with planned rest stops. The evening is free by the lake.",
      },
      {
        day: "Day 4",
        title: "Pokhara at your pace",
        text: "A private local itinerary for sunrise viewpoints, lakeside areas or nearby natural attractions, subject to weather.",
      },
      {
        day: "Day 5",
        title: "Return or onward travel",
        text: "Choose a return drive to Kathmandu, a flight, or an extension to Chitwan or another destination. We confirm the plan in advance.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the agreed route",
      "Airport pickup and drop-off as scheduled",
      "Kathmandu–Pokhara road journey with planned stops",
      "Written itinerary and quotation before confirmation",
    ],
    notIncluded: [
      "Hotels, meals and activity fees",
      "Domestic flights, if you choose to fly one way",
      "Guides, permits and entrance tickets",
      "Travel insurance and personal expenses",
    ],
    notes: [
      "The road journey can take most of a day, depending on conditions.",
      "Pokhara activities depend on weather and seasonal visibility.",
      "A one-way flight can be discussed, subject to airline availability.",
      "This outline is a planning starting point, not a fixed product.",
    ],
    faqs: [
      {
        question: "Is the Kathmandu–Pokhara drive included?",
        answer:
          "Yes, the private road journey is part of this outline. The quotation will set out the exact route, stops and vehicle.",
      },
      {
        question: "Can we fly back from Pokhara instead?",
        answer:
          "A domestic flight can be a practical alternative. Flights are arranged separately and are subject to airline availability; tell us if you want us to plan around one.",
      },
      {
        question: "Can we add Chitwan?",
        answer:
          "Yes. We can extend the outline to include Chitwan, or plan a separate itinerary that flows from Pokhara to Chitwan and back to Kathmandu.",
      },
    ],
    seoTitle: "Kathmandu and Pokhara Tour Package",
    seoDescription:
      "Request a private 5-day Kathmandu and Pokhara itinerary with a professional driver. Combine valley heritage, a scenic road journey and lakeside time in Pokhara.",
  },
  {
    slug: "kathmandu-chitwan-tour",
    name: "Kathmandu & Chitwan Tour",
    duration: "4 days / 3 nights",
    summary:
      "A private culture-and-wildlife outline connecting Kathmandu with Chitwan's lowland national park area.",
    intro: [
      "This four-day outline is ideal for travellers who want to experience both Kathmandu's heritage and the natural side of Chitwan. It keeps the route simple while leaving room for lodge-arranged park activities.",
      "Transport is private and professionally-driven. Park activities, guides, permits and accommodation are arranged separately unless your written quotation states otherwise.",
    ],
    image: "/images/chitwan-rapti-river.jpg",
    imageAlt: "The Rapti River in Chitwan National Park",
    imageCaption:
      "Chitwan National Park, Rapti River. Photo: Silu0211, CC BY-SA 4.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Chitwan"],
    bestFor: [
      "Families and first-time visitors",
      "Travellers wanting culture and nature in a short trip",
      "Guests interested in a Chitwan wildlife stay",
      "Private road travellers who prefer flexible timing",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kathmandu",
        text: "Airport pickup and transfer to your hotel. The rest of the day can be kept light depending on arrival time.",
      },
      {
        day: "Day 2",
        title: "Drive to Chitwan",
        text: "Depart Kathmandu for Chitwan by private vehicle with planned breaks. After check-in near Sauraha, the evening is free for lodge-arranged activities.",
      },
      {
        day: "Day 3",
        title: "Chitwan and return journey",
        text: "Time for lodge-arranged park activities as available, then begin the return drive to Kathmandu or stay onward as planned in your itinerary.",
      },
      {
        day: "Day 4",
        title: "Kathmandu and departure",
        text: "A flexible Kathmandu buffer day for sightseeing or shopping before airport drop-off, depending on your flight schedule.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the agreed route",
      "Airport pickup and drop-off as scheduled",
      "Kathmandu–Chitwan road transfers as planned",
      "Written itinerary and quotation before confirmation",
    ],
    notIncluded: [
      "Hotels, meals and park activity packages",
      "National park permits, guides and entrance fees",
      "Personal expenses and travel insurance",
      "Anything not specifically listed in the quotation",
    ],
    notes: [
      "This is an indicative outline; the final rhythm depends on your dates and lodge schedule.",
      "Jungle activities and permits are arranged separately through licensed operators/lodges.",
      "Road travel times can vary with traffic and road conditions.",
      "Extra nights in Chitwan can be added for a slower pace.",
    ],
    faqs: [
      {
        question: "Are jungle safari activities included?",
        answer:
          "No. Safari activities, park permits and guides are arranged separately through your lodge or a licensed operator. We provide the private transport as agreed.",
      },
      {
        question: "How long is the drive to Chitwan?",
        answer:
          "Drive time depends on traffic, departure point and road conditions. We confirm a realistic plan in the quotation and recommend an early start.",
      },
      {
        question: "Can we add Pokhara after Chitwan?",
        answer:
          "Yes. Kathmandu, Chitwan and Pokhara is a common route and we can extend this outline into a longer itinerary.",
      },
    ],
    seoTitle: "Kathmandu and Chitwan Tour Package",
    seoDescription:
      "Request a private Kathmandu and Chitwan tour itinerary with a professional driver. Plan culture, road travel and a Chitwan wildlife stay with a written quotation.",
  },
  {
    slug: "kathmandu-chitwan-pokhara",
    name: "Kathmandu, Chitwan & Pokhara",
    duration: "7 days / 6 nights",
    summary:
      "A week-long private route through valley heritage, lowland wildlife and lakeside Pokhara.",
    intro: [
      "This seven-day outline connects three of Nepal's most established destinations in a logical loop. It suits travellers who want a broader first visit without the pressure of covering the whole country.",
      "Park activities, local guides and hotel choices are arranged separately. We focus on the private transport, route planning and the practical rhythm of the journey.",
    ],
    image: "/images/chitwan-rapti-river.jpg",
    imageAlt: "The Rapti River in Chitwan National Park",
    imageCaption:
      "Chitwan National Park, Rapti River. Photo: Silu0211, CC BY-SA 4.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Chitwan", "Pokhara"],
    bestFor: [
      "First-time visitors with a week",
      "Families and small groups",
      "Travellers interested in culture and wildlife",
      "Guests who prefer a private vehicle throughout",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kathmandu",
        text: "Airport transfer and a relaxed first evening, with a short orientation if time allows.",
      },
      {
        day: "Day 2",
        title: "Kathmandu Valley",
        text: "A private day of selected heritage sites, with time built in for traffic and unhurried visits.",
      },
      {
        day: "Day 3",
        title: "Drive to Chitwan",
        text: "Travel to the lowlands and check in near Sauraha. The remainder of the day is at your lodge's pace.",
      },
      {
        day: "Day 4",
        title: "Chitwan National Park",
        text: "A day for park activities arranged by your lodge or a licensed operator, with the driver available for local transfers as agreed.",
      },
      {
        day: "Day 5",
        title: "Drive to Pokhara",
        text: "Continue west through the lowlands and hills to Pokhara. The evening is free by the lake.",
      },
      {
        day: "Day 6",
        title: "Pokhara",
        text: "A private local itinerary for viewpoints, lakeside areas or nearby attractions, adjusted for weather.",
      },
      {
        day: "Day 7",
        title: "Return to Kathmandu or onward",
        text: "Return by road, take a domestic flight, or extend the journey. We confirm the final transfer in advance.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the confirmed route",
      "Airport pickup and drop-off as scheduled",
      "Intercity transfers between the listed destinations",
      "Written itinerary and quotation before confirmation",
    ],
    notIncluded: [
      "Hotels, meals and park activities",
      "Guides, permits and entrance fees",
      "Domestic flights and travel insurance",
      "Personal expenses and anything not listed in the quotation",
    ],
    notes: [
      "This is an indicative outline; the final route depends on your dates and pace.",
      "Park activities and permits are arranged separately.",
      "Road conditions can change the timing between destinations.",
      "Consider an extra night in Pokhara or Chitwan if you prefer a slower pace.",
    ],
    faqs: [
      {
        question: "Is seven days enough for all three destinations?",
        answer:
          "It gives you a useful introduction, but the trip involves several road journeys. If you prefer a slower pace, add a night or remove a destination.",
      },
      {
        question: "Are Chitwan safari activities included?",
        answer:
          "No. Park permits, guides and safari activities are arranged separately through your lodge or a licensed operator.",
      },
      {
        question: "Can the route run in the opposite direction?",
        answer:
          "Yes. We can plan the same destinations in a different order to suit your arrival and departure arrangements.",
      },
    ],
    seoTitle: "Kathmandu Chitwan Pokhara Tour Package",
    seoDescription:
      "Request a private 7-day Kathmandu, Chitwan and Pokhara itinerary with a professional driver. Plan valley heritage, wildlife and lakeside travel in one route.",
  },
  {
    slug: "kathmandu-pokhara-muktinath",
    name: "Kathmandu, Pokhara & Muktinath",
    duration: "7 days / 6 nights",
    summary:
      "A private road-and-pilgrimage outline combining Kathmandu, Pokhara and the Muktinath route with realistic travel pacing.",
    intro: [
      "This seven-day outline is designed for travellers who want to include Muktinath in a private road journey. It combines Kathmandu heritage, Pokhara's lakeside break and the mountain route toward Mustang.",
      "Muktinath travel depends on road conditions, weather, permits and local regulations. We confirm the practical route, vehicle and timing in a written quotation before any booking.",
    ],
    image: "/images/muktinath-temple.jpg",
    imageAlt: "Muktinath Temple in Mustang, Nepal",
    imageCaption:
      "Muktinath Temple, Mustang. Photo: Nepal Trek Adventures, CC BY 4.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Pokhara", "Muktinath"],
    bestFor: [
      "Pilgrimage travellers and families",
      "Guests planning a private Muktinath road trip",
      "Travellers who want Pokhara and Mustang in one route",
      "Visitors who prefer a professionally-driven journey",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kathmandu",
        text: "Airport pickup and hotel transfer. Use the day to rest and prepare for the road journey ahead.",
      },
      {
        day: "Day 2",
        title: "Drive to Pokhara",
        text: "Travel from Kathmandu to Pokhara by private vehicle with planned comfort stops. Evening free by the lakeside.",
      },
      {
        day: "Day 3",
        title: "Pokhara to Jomsom area",
        text: "Early departure toward the Mustang region. The route, overnight stop and vehicle choice depend on road conditions and local regulations.",
      },
      {
        day: "Day 4",
        title: "Muktinath visit",
        text: "Visit Muktinath Temple area as conditions allow, then return to the planned overnight stop. Timing is kept flexible for weather and road conditions.",
      },
      {
        day: "Day 5",
        title: "Return to Pokhara",
        text: "Drive back to Pokhara. Rest and recover after the mountain-road section of the trip.",
      },
      {
        day: "Day 6",
        title: "Pokhara sightseeing",
        text: "A lighter day in Pokhara for sunrise viewpoints or lakeside time, depending on weather and your energy.",
      },
      {
        day: "Day 7",
        title: "Return to Kathmandu or onward",
        text: "Drive back to Kathmandu or continue with an onward plan. Final transfer timing is confirmed in advance.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the agreed route",
      "Airport pickup and drop-off as scheduled",
      "Intercity transfers as listed in the confirmed itinerary",
      "Written itinerary and quotation before confirmation",
    ],
    notIncluded: [
      "Hotels, meals and personal expenses",
      "Permits, entrance fees and local taxes where applicable",
      "Flights, jeep transfers required by local rules, or guide services unless quoted",
      "Travel insurance and anything not listed in the quotation",
    ],
    notes: [
      "Muktinath road access can change due to weather, landslides or local regulations.",
      "Vehicle type may need to change for mountain sections; we confirm this in advance.",
      "This is an indicative outline, not a guaranteed departure or fixed package.",
      "Carry required ID and permit documents as advised for your travel dates.",
    ],
    faqs: [
      {
        question: "Can Muktinath be done by road from Pokhara?",
        answer:
          "It is possible in suitable conditions, but the route can require local vehicle changes and depends on weather and regulations. We confirm the practical plan before quoting.",
      },
      {
        question: "Is this package suitable for elderly travellers?",
        answer:
          "It can be planned carefully, but road travel to the Muktinath area can be long and bumpy. Share health and comfort needs so we can advise a realistic pace.",
      },
      {
        question: "Are permits included?",
        answer:
          "Permits and local fees are not included unless specifically written in your quotation. We will tell you what may be required for your route.",
      },
    ],
    seoTitle: "Kathmandu Pokhara Muktinath Tour Package",
    seoDescription:
      "Request a private Kathmandu, Pokhara and Muktinath road itinerary with a professional driver. Get a realistic route plan and written quotation before confirmation.",
  },
  {
    slug: "kathmandu-pokhara-lumbini",
    name: "Kathmandu, Pokhara & Lumbini",
    duration: "7 days / 6 nights",
    summary:
      "A private route combining Kathmandu heritage, Pokhara scenery and the sacred birthplace of Buddha in Lumbini.",
    intro: [
      "This seven-day outline connects Nepal's cultural capital, lakeside Pokhara and Lumbini's peaceful pilgrimage zone. It's a good option for travellers who want a meaningful route without rushing.",
      "The plan is indicative and transport-focused. We confirm vehicle category, road timing and the final sequence in a written quotation.",
    ],
    image: "/images/lumbini-maya-devi.jpg",
    imageAlt: "Maya Devi Temple area in Lumbini, Nepal",
    imageCaption:
      "Maya Devi Temple, Lumbini. Photo: Rangan Datta Wiki, CC BY-SA 4.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Pokhara", "Lumbini"],
    bestFor: [
      "Pilgrimage and culture-focused travellers",
      "Families looking for a balanced Nepal route",
      "Visitors wanting Pokhara and Lumbini together",
      "Guests who prefer private, professionally-driven travel",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kathmandu",
        text: "Airport pickup and hotel transfer, with time to rest after arrival.",
      },
      {
        day: "Day 2",
        title: "Kathmandu heritage day",
        text: "A private sightseeing day covering selected Kathmandu Valley heritage sites at a comfortable pace.",
      },
      {
        day: "Day 3",
        title: "Drive to Pokhara",
        text: "Travel to Pokhara by road with planned breaks. Evening free around Phewa Lake.",
      },
      {
        day: "Day 4",
        title: "Pokhara sightseeing",
        text: "A private local day for sunrise viewpoints, lakeside areas and nearby attractions, adjusted for weather.",
      },
      {
        day: "Day 5",
        title: "Drive to Lumbini",
        text: "Depart Pokhara for Lumbini. After check-in, visit the peaceful monastic zone as time and energy allow.",
      },
      {
        day: "Day 6",
        title: "Lumbini and return toward Kathmandu",
        text: "Visit Maya Devi Temple area and key Lumbini sites, then begin the return journey or break the drive as planned.",
      },
      {
        day: "Day 7",
        title: "Arrival in Kathmandu / departure",
        text: "Complete the return to Kathmandu and transfer to your hotel or airport as scheduled.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the agreed route",
      "Airport pickup and drop-off as scheduled",
      "Intercity transfers between Kathmandu, Pokhara and Lumbini",
      "Written itinerary and quotation before confirmation",
    ],
    notIncluded: [
      "Hotels, meals and activity fees",
      "Entrance fees, guide services and local permits",
      "Domestic flights and travel insurance",
      "Personal expenses and anything not listed in the quotation",
    ],
    notes: [
      "This is an indicative outline and can be reversed or paced differently.",
      "Road travel days can be long; we can add nights for a slower trip.",
      "Site opening times and ticket rules should be checked before travel.",
      "Tell us your departure city/airport so we can plan the final leg realistically.",
    ],
    faqs: [
      {
        question: "Can we visit Lumbini before Pokhara?",
        answer:
          "Yes. The route can be planned in a different order depending on your arrival point, road preferences and available time.",
      },
      {
        question: "Is this trip suitable for a pilgrimage group?",
        answer:
          "Yes. We can suggest a suitable vehicle or multiple vehicles based on group size, luggage and comfort needs.",
      },
      {
        question: "How much time is needed in Lumbini?",
        answer:
          "Many travellers spend one night and a half-day to full day in Lumbini. We can adjust the pace based on your interests.",
      },
    ],
    seoTitle: "Kathmandu Pokhara Lumbini Tour Package",
    seoDescription:
      "Request a private Kathmandu, Pokhara and Lumbini itinerary with a professional driver. Plan heritage, lakeside scenery and a Lumbini pilgrimage visit by road.",
  },
  {
    slug: "kathmandu-chitwan-pokhara-lumbini",
    name: "Kathmandu, Chitwan, Pokhara & Lumbini",
    duration: "9 days / 8 nights",
    summary:
      "A fuller private Nepal circuit covering heritage, wildlife, lakeside Pokhara and Lumbini's sacred sites.",
    intro: [
      "This nine-day outline is a classic Nepal circuit for travellers who want variety in one trip: Kathmandu Valley culture, Chitwan's lowlands, Pokhara's scenery and Lumbini's pilgrimage atmosphere.",
      "It is an indicative transport plan, not a fixed group departure. We confirm route order, vehicle, timing and inclusions in writing before confirmation.",
    ],
    image: "/images/pokhara-phewa-lake.jpg",
    imageAlt: "Phewa Lake in Pokhara with hills behind",
    imageCaption:
      "Phewa Lake, Pokhara. Photo: Vyacheslav Argenberg, CC BY 4.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Chitwan", "Pokhara", "Lumbini"],
    bestFor: [
      "First-time visitors wanting a complete Nepal route",
      "Families and small private groups",
      "Travellers interested in culture, nature and pilgrimage",
      "Guests with 9–10 days in Nepal",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kathmandu",
        text: "Airport pickup and hotel transfer. Rest or take a light evening walk depending on arrival time.",
      },
      {
        day: "Day 2",
        title: "Kathmandu Valley sightseeing",
        text: "Private heritage sightseeing in Kathmandu Valley with a realistic pace and planned transfers.",
      },
      {
        day: "Day 3",
        title: "Drive to Chitwan",
        text: "Travel to Chitwan by private vehicle. Check in near Sauraha and keep the evening flexible.",
      },
      {
        day: "Day 4",
        title: "Chitwan to Pokhara",
        text: "Time for lodge-arranged activities as planned, then continue by road to Pokhara.",
      },
      {
        day: "Day 5",
        title: "Pokhara sightseeing",
        text: "Enjoy Pokhara's viewpoints and lakeside areas with private local transport, weather permitting.",
      },
      {
        day: "Day 6",
        title: "Drive to Lumbini",
        text: "Travel from Pokhara to Lumbini. Visit the monastic zone in the evening if time allows.",
      },
      {
        day: "Day 7",
        title: "Lumbini visit",
        text: "Spend time at Maya Devi Temple and surrounding sites, then rest or begin the return journey as planned.",
      },
      {
        day: "Day 8",
        title: "Return to Kathmandu",
        text: "Drive back to Kathmandu with planned breaks. This is a longer road day, so we keep timing realistic.",
      },
      {
        day: "Day 9",
        title: "Departure",
        text: "Transfer to the airport or your next destination in Kathmandu as scheduled.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the agreed route",
      "Airport pickup and drop-off as scheduled",
      "Intercity transfers across the confirmed itinerary",
      "Written itinerary and quotation before confirmation",
    ],
    notIncluded: [
      "Hotels, meals and park activities",
      "Permits, entrance fees and guide services",
      "Domestic flights and travel insurance",
      "Personal expenses and anything not listed in the quotation",
    ],
    notes: [
      "This route involves several long drives; extra nights can make it more comfortable.",
      "The order of destinations can be changed to match flights and preferences.",
      "Park activities and local guides are arranged separately.",
      "This is an indicative outline, not a fixed package or guaranteed departure.",
    ],
    faqs: [
      {
        question: "Can this 9-day route be made shorter?",
        answer:
          "Yes. We can remove one destination or use a domestic flight on selected legs, depending on your schedule and budget planning needs.",
      },
      {
        question: "Is this a group tour?",
        answer:
          "No. It is a private, inquiry-led itinerary outline. Vehicle, driver and route are arranged for your group only as confirmed in writing.",
      },
      {
        question: "Can we add Nagarkot or Bandipur?",
        answer:
          "Yes. Extra stops can be added if you have more days. Share your dates and priorities and we’ll suggest a realistic route.",
      },
    ],
    seoTitle: "Kathmandu Chitwan Pokhara Lumbini Tour Package",
    seoDescription:
      "Request a private 9-day Kathmandu, Chitwan, Pokhara and Lumbini itinerary with a professional driver. A flexible Nepal circuit with written quotation before confirmation.",
  },
  {
    slug: "kathmandu-pokhara-manang",
    name: "Kathmandu, Pokhara & Manang",
    duration: "8 days / 7 nights",
    summary:
      "A private high-mountain road itinerary linking Kathmandu, lakeside Pokhara and the Manang valley with realistic time for the approach and altitude.",
    intro: [
      "This eight-day outline combines Kathmandu's heritage, Pokhara's lakeside break and the high valley of Manang on the Annapurna Circuit. It is designed for travellers who want to reach the Manang area by road without compressing the journey into an unrealistic day.",
      "The road from Pokhara via Besisahar and Chame into Manang is a demanding mountain route where landslides, weather and maintenance can change timing. We confirm the vehicle, overnight stops and practical route for your dates before giving a written quotation.",
    ],
    image: "/images/manang-valley.webp",
    imageAlt: "Aerial view of the Manang valley and surrounding Himalayan peaks",
    imageCaption:
      "Manang Valley. Photo: Samir.giri, CC BY-SA 3.0, via Wikimedia Commons.",
    destinations: ["Kathmandu", "Pokhara", "Manang"],
    bestFor: [
      "Travellers wanting a private road journey into the Annapurna high valley",
      "Guests acclimatising before trekking around Manang",
      "Mountain photography and high-altitude village visits",
      "Visitors comfortable with long, rough mountain roads",
    ],
    itinerary: [
      {
        day: "Day 1",
        title: "Arrival in Kathmandu",
        text: "Airport pickup and hotel transfer. Use the day to rest and prepare for the changing altitudes ahead.",
      },
      {
        day: "Day 2",
        title: "Kathmandu Valley highlights",
        text: "A private day of selected heritage sites around the valley, paced around traffic and your interests.",
      },
      {
        day: "Day 3",
        title: "Drive to Pokhara",
        text: "Travel by road to Pokhara with planned stops. The evening is free by Phewa Lake.",
      },
      {
        day: "Day 4",
        title: "Pokhara at your pace",
        text: "A flexible local day for viewpoints, lakeside areas or nearby attractions, adjusted for weather.",
      },
      {
        day: "Day 5",
        title: "Toward Manang via Besisahar and Chame",
        text: "Begin the mountain-road section toward Manang. The exact overnight stop depends on road conditions and departure timing; we keep the day unhurried rather than rushing the climb.",
      },
      {
        day: "Day 6",
        title: "Manang village and acclimatisation",
        text: "Time in and around Manang village to acclimatise, visit local monasteries and enjoy views of the surrounding Annapurna and Gangapurna ridges when skies are clear.",
      },
      {
        day: "Day 7",
        title: "Return drive toward Pokhara",
        text: "Descend the Marsyangdi valley by road, with the option to break the journey at a suitable stop if conditions require it.",
      },
      {
        day: "Day 8",
        title: "Return to Kathmandu or onward travel",
        text: "Drive back to Kathmandu for your hotel or airport transfer, or continue with an onward plan arranged in advance.",
      },
    ],
    included: [
      "Private professionally-driven vehicle for the agreed route",
      "Airport pickup and drop-off as scheduled",
      "Intercity transfers between Kathmandu, Pokhara and the Manang road corridor",
      "Written itinerary and quotation before confirmation",
    ],
    notIncluded: [
      "Hotels, meals and accommodation along the route",
      "Trekking permits, TIMS where applicable, guides and entrance fees",
      "Activities beyond the road itinerary, including Tilicho Lake and Thorong La",
      "Travel insurance and personal expenses",
    ],
    notes: [
      "The Besisahar–Chame–Manang mountain road can be rough and slow; travel times are estimates, not guarantees.",
      "Monsoon landslides and winter snow can close or delay the road; check current conditions before departure.",
      "Manang sits at high altitude. Plan time to acclimatise and seek medical advice if you have health concerns.",
      "Trekking beyond the road requires permits and a licensed guide and is arranged separately from transport.",
      "March–May and September–November are generally the more practical travel windows.",
      "This is an indicative outline, not a fixed package or guaranteed departure.",
    ],
    faqs: [
      {
        question: "Can a private car reach Manang?",
        answer:
          "Road access to Manang exists via Besisahar and Chame, but it is a demanding mountain road subject to landslides and weather. We confirm vehicle suitability, overnight stops and current road practicality for your dates before quoting.",
      },
      {
        question: "Is Manang suitable as a day trip from Pokhara?",
        answer:
          "No. The distance and road conditions make it a multi-day journey. Plan overnight stops and allow flexibility for delays.",
      },
      {
        question: "Are Tilicho Lake or Thorong La part of this itinerary?",
        answer:
          "No. This outline covers private road transport to the Manang area and back. Trekking beyond the road requires national park or conservation area permits, TIMS where applicable, and a licensed guide arranged separately.",
      },
    ],
    seoTitle: "Kathmandu Pokhara Manang Tour Package",
    seoDescription:
      "Request a private 8-day Kathmandu, Pokhara and Manang road itinerary with a professional driver. Realistic mountain-road planning, altitude notes and a written quotation before confirmation.",
  },
];

export function getTourPackage(slug: string) {
  return tourPackages.find((tourPackage) => tourPackage.slug === slug);
}
