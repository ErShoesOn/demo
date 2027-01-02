import { heliTours } from "@/data/heli-tours";
import type { Faq } from "@/data/types";

export type ServiceIcon =
  | "professionally"
  | "helicopter"
  | "airport"
  | "corporate"
  | "wedding"
  | "intercity";

export type Service = {
  slug: string;
  name: string;
  navLabel: string;
  icon: ServiceIcon;
  summary: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageAspect?: string;
  imageFit?: string;
  imageCutout?: boolean;
  priceLabel?: string;
  priceAmount?: string;
  priceNote?: string;
  highlights: string[];
  included: string[];
  suitedTo: string[];
  goodToKnow: string[];
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
};

const coreServices: Service[] = [
  {
    slug: "professionally-driven-car-rental",
    name: "Professionally-Driven Car Rental",
    navLabel: "Professionally-Driven Rentals",
    icon: "professionally",
    summary:
      "A private vehicle and driver for city days, business travel, family trips and special occasions.",
    intro:
      "Majestic Rentals is a professionally-driven rental service. You choose the vehicle category and itinerary; we confirm availability and provide a quotation. Your driver handles the road while you focus on the reason for the journey.",
    image: "/images/fleet/deepal-s07-cutout.webp",
    imageAlt: "Deepal S07 electric SUV from Majestic Rentals fleet",
    imageCaption:
      "Deepal S07 from the Majestic Rentals fleet. Vehicle availability is confirmed on request.",
    imageAspect: "aspect-[4/3]",
    imageFit: "object-contain object-center",
    imageCutout: true,
    highlights: [
      "Private vehicle with a driver",
      "Plan by the day or by the trip",
      "Pickup from your hotel, home or the airport",
      "A written quotation before confirmation",
    ],
    included: [
      "Vehicle and professional driver for the agreed itinerary",
      "Fuel and driver allowance as stated in your quotation",
      "Pickup and drop-off within the agreed route",
      "Pre-trip coordination by phone or WhatsApp",
    ],
    suitedTo: [
      "Business travellers and visiting guests",
      "Families and small groups",
      "Couples and special occasions",
      "Visitors who prefer not to drive in Nepal",
    ],
    goodToKnow: [
      "Rates depend on the vehicle category, route, duration and waiting time.",
      "Availability is confirmed only after we review your dates and itinerary.",
      "Tell us about passengers, luggage and any accessibility needs so we can recommend a suitable category.",
      "Additional stops, overtime or changes to the route may change the quotation.",
    ],
    faqs: [
      {
        question: "Is a driver always included?",
        answer:
          "Yes. Majestic Rentals provides professionally-driven rentals only. We do not offer self-drive rentals.",
      },
      {
        question: "Can I book a car for a full day in Kathmandu?",
        answer:
          "Yes, full-day city assignments can be requested. Share your pickup location, timings and planned stops so we can quote accurately and confirm availability.",
      },
      {
        question: "How is the final price decided?",
        answer:
          "We provide a written quotation based on the vehicle category, travel dates, route, duration and any waiting or overnight requirements. The quoted price is confirmed before your trip.",
      },
      {
        question: "Can the itinerary change during the trip?",
        answer:
          "Small changes can often be accommodated, but additional distance, time or stops may affect the final charge. Speak to your driver and our team before making significant changes.",
      },
    ],
    seoTitle: "Professionally-Driven Car Rental in Kathmandu & Nepal",
    seoDescription:
      "Request a professionally-driven car rental in Kathmandu and Nepal for city travel, business trips, family journeys and special occasions. Private vehicle, driver and a written quotation.",
  },
  {
    slug: "helicopter-charter",
    name: "Helicopter Charter",
    navLabel: "Helicopter Charter",
    icon: "helicopter",
    summary:
      "Private helicopter charter requests for scenic flights, aerial transfers and custom itineraries in Nepal, arranged on inquiry.",
    intro:
      "For journeys where time or terrain makes flying the better option, we can help arrange a private helicopter charter. Share your dates, departure and landing requirements, passenger count and luggage, and we will check what is available and send a written quotation. Every charter is subject to operator availability, weather and applicable flight requirements.",
    highlights: [
      "Inquiry-led helicopter charter arrangements",
      "Passenger and luggage requirements reviewed upfront",
      "Availability and operating conditions checked before confirmation",
      "Written quotation provided before any booking",
    ],
    included: [
      "Coordination of your charter request",
      "Review of passenger count, baggage and timing requirements",
      "Confirmation of dates, flight plan and landing points before travel",
      "Written quotation setting out the agreed arrangements",
    ],
    suitedTo: [
      "Travellers with tight schedules",
      "Private aerial transfer requests",
      "Scenic and special-occasion flight inquiries",
      "Trips where road travel takes longer",
    ],
    goodToKnow: [
      "Helicopter charters depend on operator availability, weather and aviation requirements.",
      "Flight plans, landing points and timings are confirmed in writing before travel.",
      "Indicative starting prices for our Gosaikunda and Muktinath helicopter tours are published online; custom charter pricing and aircraft inventory are confirmed in a written quotation.",
      "Baggage limits, weight restrictions and cancellation terms are shared with your quotation.",
    ],
    faqs: [
      {
        question: "How do I request a helicopter charter?",
        answer:
          "Send your dates, departure and landing requirements, passenger count and luggage details through our contact form or WhatsApp. We will check availability and follow up with a written quotation.",
      },
      {
        question: "Is a helicopter charter confirmed straight away?",
        answer:
          "No. A request is not a confirmed booking. Flights depend on availability, weather and aviation requirements, and nothing is finalised until you receive written confirmation.",
      },
      {
        question: "Can I combine a helicopter flight with a car rental?",
        answer:
          "Yes. Mention both in your inquiry and we will discuss how to coordinate the ground and air parts of your itinerary.",
      },
      {
        question: "Do you list helicopter charter prices online?",
        answer:
          "No. The quotation depends on the flight plan, passenger and baggage load, and operator conditions. We provide a written quote after reviewing your request.",
      },
    ],
    image: "/images/fleet/helicopter-service-cutout.webp",
    imageAlt: "Helicopter for Majestic Rentals charter inquiries",
    imageCaption:
      "Helicopter charter availability, flight plan and quotation are confirmed on request.",
    imageAspect: "aspect-[4/3]",
    imageFit: "object-contain object-center",
    imageCutout: true,
    seoTitle: "Helicopter Charter in Nepal",
    seoDescription:
      "Request a private helicopter charter in Nepal with Majestic Rentals. Share your travel details for availability and a written quotation, subject to operator and weather conditions.",
  },
  {
    slug: "gosaikunda-helicopter-tour",
    name: "Gosaikunda Helicopter Tour",
    navLabel: "Gosaikunda Heli Tour",
    icon: "helicopter",
    summary:
      "An inquiry-led helicopter charter to sacred Gosaikunda Lake in Langtang National Park, starting and ending in Kathmandu.",
    intro:
      "Gosaikunda Lake sits at about 4,380 m (14,370 ft) in Langtang National Park, north of Kathmandu. A helicopter tour is a time-saving way to reach this sacred alpine lake without a multi-day trek: typical flight plans run Kathmandu to Gosaikunda Lake, allow roughly 20–30 minutes on the ground for photographs and the lake stop (subject to weather and safety), and return to Kathmandu, with aerial views of Langtang Valley, the surrounding peaks and the chain of high-altitude lakes. Some itineraries also include a short stop in Langtang Valley. Majestic Rentals arranges this as a private charter request: share your preferred date, passenger count and baggage, and we will check operator availability and flight conditions before sending a written quotation. Nothing is confirmed until you receive that written confirmation.",
    highlights: [
      "Kathmandu to Gosaikunda Lake and return by helicopter",
      "Brief stop at Gosaikunda Lake, weather and safety permitting",
      "Aerial views of Langtang Valley, holy lakes and Himalayan peaks",
      "Private charter inquiry coordinated around your group",
      "Can be combined with a chauffeur-driven Kathmandu transfer",
    ],
    included: [
      "Coordination of your Gosaikunda charter request",
      "Review of passenger count, baggage and preferred timing",
      "Confirmation of flight plan, landing points and operator conditions",
      "A written quotation stating exactly what is included once confirmed",
    ],
    suitedTo: [
      "Pilgrims visiting Gosaikunda, especially around Janai Purnima",
      "Travellers with limited time in Nepal",
      "Guests who cannot undertake the multi-day high-altitude trek",
      "Small private groups and photographers",
    ],
    goodToKnow: [
      "Typical tour duration is around 4–5 hours including the landing time, but timings depend on weather and air traffic.",
      "Weather at high altitude changes quickly; the landing at Gosaikunda may be shortened or cancelled for safety.",
      "Airport taxes, national park permits, guides, meals and hotel transfers are confirmed in your quotation and may be separate.",
      "Passenger count, total weight and baggage limits are set by the operator and checked before confirmation.",
      "Spring (March–May) and autumn (September–November) generally offer the clearest views; winter snow and wind or monsoon cloud can affect flights.",
      "The indicative private charter price is US$ 1,800 per helicopter. Final availability, inclusions and any taxes, permits or add-ons are confirmed in the written quotation; aircraft inventory is not guaranteed online.",
    ],
    faqs: [
      {
        question: "How much does the Gosaikunda helicopter tour cost?",
        answer:
          "The indicative private charter price is US$ 1,800 per helicopter for the Gosaikunda helicopter tour from Kathmandu. This is a starting price, not a guaranteed final fare: taxes, national park permits, passenger and baggage load, operator availability and any meals or transfers are confirmed in a written quotation before booking.",
      },
      {
        question: "How long does the Gosaikunda helicopter tour take?",
        answer:
          "Operator itineraries typically allow around 4–5 hours from Kathmandu and back, including a brief stop at Gosaikunda Lake. Actual timing depends on weather, air traffic and landing conditions on the day.",
      },
      {
        question: "How long do we stop at Gosaikunda Lake?",
        answer:
          "Commonly around 20–30 minutes, subject to weather, safety and flight operations. If conditions at this altitude are unfavourable, the stop may be shortened or the flight adjusted.",
      },
      {
        question: "How high is Gosaikunda Lake?",
        answer:
          "Gosaikunda Lake is approximately 4,380 m (14,370 ft) above sea level. High-altitude conditions and personal health should be considered before travel; your operator's safety briefing applies during the flight.",
      },
      {
        question: "Is the Gosaikunda helicopter tour confirmed when I send an inquiry?",
        answer:
          "No. An inquiry is not a confirmed booking. We check operator availability, passenger and baggage limits, and flight conditions, then send a written quotation and confirmation before travel.",
      },
      {
        question: "Can you arrange a car to the airport or hotel with the flight?",
        answer:
          "Yes. Mention your ground transfer requirements in the inquiry and we will coordinate the chauffeur-driven car and helicopter charter together where available.",
      },
    ],
    image: "/images/gosaikunda-lake.jpg",
    imageAlt: "Gosaikunda Lake in the Langtang region of Nepal",
    imageCaption:
      "Gosaikunda Lake. Charter availability, flight plan and quotation are confirmed on request.",
    priceLabel: "From US$ 1,800 per helicopter",
    priceAmount: "1800",
    priceNote:
      "Indicative private charter price per helicopter. Final quotation depends on date, passenger and baggage load, operator availability and what is included (such as taxes, permits, meals or transfers). Availability and flight conditions are confirmed before booking.",
    seoTitle: "Gosaikunda Helicopter Tour from Kathmandu | Charter Inquiry",
    seoDescription:
      "Inquire about a Gosaikunda helicopter tour from Kathmandu with Majestic Rentals. Private charter from US$ 1,800 per helicopter, subject to availability, weather and written quotation.",
  },
  {
    slug: "muktinath-helicopter-tour",
    name: "Muktinath Helicopter Tour",
    navLabel: "Muktinath Heli Tour",
    icon: "helicopter",
    summary:
      "An inquiry-led helicopter charter to Muktinath Temple in Mustang, departing from Kathmandu or Pokhara.",
    intro:
      "Muktinath Temple stands at about 3,710 m (12,171 ft) in the Mustang district, near the Thorong La Pass on the Annapurna Circuit. A helicopter tour reaches this sacred site in a few hours instead of a multi-day trek or long road journey, with aerial views of the Annapurna and Dhaulagiri ranges, the Kali Gandaki valley, Jomsom and Mustang's high desert landscapes. Typical itineraries allow around 30 minutes near the temple for Darshan, Pooja or Havan and the 108 water spouts, weather and flight operations permitting. Majestic Rentals arranges this as a private charter request from Kathmandu or Pokhara: share your preferred departure city, date, passenger count and baggage, and we will check operator availability and flight conditions before sending a written quotation.",
    highlights: [
      "Charter inquiries from Kathmandu or Pokhara",
      "Visit Muktinath Temple without the multi-day trek or long drive",
      "Aerial views of Annapurna, Dhaulagiri, Mustang and the Kali Gandaki valley",
      "Time at the temple for Darshan and rituals, conditions permitting",
      "Can be combined with a chauffeur-driven transfer in Kathmandu or Pokhara",
    ],
    included: [
      "Coordination of your Muktinath charter request",
      "Review of departure city, passenger count and baggage",
      "Confirmation of flight plan, landing points and operator conditions",
      "A written quotation stating exactly what is included once confirmed",
    ],
    suitedTo: [
      "Pilgrims visiting Muktinath Temple",
      "Travellers with limited time or physical constraints",
      "Small private groups and families",
      "Guests combining Muktinath with Pokhara or Mustang travel",
    ],
    goodToKnow: [
      "A typical tour is a half-day outing; exact flight time depends on whether you depart from Kathmandu or Pokhara, plus weather and air traffic.",
      "Time at Muktinath Temple is commonly around 30 minutes, subject to weather, safety and flight operations.",
      "Airport taxes, permits, temple rituals, meals and ground transfers are confirmed in your quotation and may be separate.",
      "Passenger count, total weight and baggage limits are set by the operator and checked before confirmation.",
      "Autumn (September–November) and spring (March–May) generally offer the clearest views; monsoon rain and winter wind can cause delays.",
      "The indicative private charter price is US$ 5,000 per helicopter. Final availability, inclusions and any taxes, permits or add-ons are confirmed in the written quotation; aircraft inventory is not guaranteed online.",
    ],
    faqs: [
      {
        question: "How much does the Muktinath helicopter tour cost?",
        answer:
          "The indicative private charter price is US$ 5,000 per helicopter for the Muktinath helicopter tour from Kathmandu or Pokhara. This is a starting price, not a guaranteed final fare: departure city, date, taxes, permits, passenger and baggage load, operator availability and any meals or transfers are confirmed in a written quotation before booking.",
      },
      {
        question: "Can the Muktinath helicopter tour depart from Pokhara as well as Kathmandu?",
        answer:
          "Yes. Both Kathmandu and Pokhara departures can be requested. Share your preferred starting city and we will check available flight plans and quote accordingly.",
      },
      {
        question: "How long do we spend at Muktinath Temple?",
        answer:
          "Itineraries commonly allow around 30 minutes for Darshan, Pooja or Havan and a brief visit to the temple area, subject to weather and flight operations.",
      },
      {
        question: "How high is Muktinath Temple?",
        answer:
          "Muktinath Temple is at approximately 3,710 m (12,171 ft). Mountain weather and high-altitude conditions apply, so the operator's safety instructions are followed throughout.",
      },
      {
        question: "Is the Muktinath helicopter tour confirmed when I inquire?",
        answer:
          "No. An inquiry is not a confirmed booking. We check operator availability, passenger and baggage limits, and flight conditions, then send a written quotation before travel.",
      },
      {
        question: "Can you arrange a car to the airport or hotel with the flight?",
        answer:
          "Yes. Mention your ground transfer needs in the inquiry and we will coordinate the chauffeur-driven car with the helicopter charter where available.",
      },
    ],
    image: "/images/muktinath-heli.jpg",
    imageAlt: "Muktinath Temple in Mustang, Nepal",
    imageCaption:
      "Muktinath Temple. Charter availability, flight plan and quotation are confirmed on request.",
    priceLabel: "From US$ 5,000 per helicopter",
    priceAmount: "5000",
    priceNote:
      "Indicative private charter price per helicopter. Final quotation depends on departure city, date, passenger and baggage load, operator availability and what is included (such as taxes, permits, meals or transfers). Availability and flight conditions are confirmed before booking.",
    seoTitle: "Muktinath Helicopter Tour from Kathmandu & Pokhara | Charter Inquiry",
    seoDescription:
      "Inquire about a Muktinath helicopter tour from Kathmandu or Pokhara with Majestic Rentals. Private charter from US$ 5,000 per helicopter, subject to availability, weather and written quotation.",
  },
  {
    slug: "airport-transfers",
    name: "Airport Transfers",
    navLabel: "Airport Transfers",
    icon: "airport",
    summary:
      "Private airport pickup and drop-off at Tribhuvan International Airport, coordinated around your flight.",
    intro:
      "Share your flight number, arrival time, passenger count and luggage, and we will confirm a vehicle and meeting arrangement. Airport traffic and flight delays can affect timing, so your driver's details and pickup instructions are shared once the transfer is confirmed.",
    image: "/images/fleet/vigo-upload-cutout.webp",
    imageAlt: "Dongfeng Nammi Vigo E2 electric vehicle from Majestic Rentals fleet",
    imageCaption:
      "Dongfeng Nammi Vigo E2 from the Majestic Rentals fleet. Vehicle availability is confirmed on request.",
    imageAspect: "aspect-[4/3]",
    imageFit: "object-contain object-center",
    imageCutout: true,
    highlights: [
      "Private arrival and departure transfers",
      "Flight details captured before travel",
      "Luggage considered when selecting the vehicle",
      "One-way and round-trip requests",
    ],
    included: [
      "Vehicle and professional driver for the confirmed transfer",
      "Pickup or drop-off at the agreed airport meeting point",
      "Flight and arrival-time coordination",
      "Written quotation including any waiting-time terms",
    ],
    suitedTo: [
      "International and domestic arrivals",
      "Business travellers",
      "Families with luggage",
      "Guests continuing directly to a hotel or another city",
    ],
    goodToKnow: [
      "Allow extra time during peak traffic and festival periods.",
      "Meet-and-greet arrangements depend on airport rules and the arrival terminal.",
      "Waiting time and late-night charges are confirmed in your quotation.",
      "Provide a reachable phone number for arrival coordination.",
    ],
    faqs: [
      {
        question: "Where will the driver meet me?",
        answer:
          "The meeting point depends on your terminal and arrival arrangements. Once your transfer is confirmed, we share the driver's details and clear pickup instructions.",
      },
      {
        question: "What if my flight is delayed?",
        answer:
          "Send us the updated flight information as soon as you can. We will coordinate with the driver. Waiting-time terms are set out in your quotation.",
      },
      {
        question: "Can you take me directly to Pokhara after landing?",
        answer:
          "Yes, this can be requested. Tell us your arrival time and final destination so we can plan the transfer and confirm the vehicle and quotation.",
      },
      {
        question: "Do you offer airport drop-off as well?",
        answer:
          "Yes. We arrange both airport pickups and drop-offs. For departures, we agree a pickup time based on your flight and the traffic conditions expected that day.",
      },
    ],
    seoTitle: "Kathmandu Airport Pickup & Transfer",
    seoDescription:
      "Reliable 24/7 Tribhuvan Airport (TIA) private transfers to Kathmandu, Lalitpur & Bhaktapur hotels. Clean cars, flight coordination & written quotations.",
  },
  {
    slug: "corporate-transport",
    name: "Corporate Transport",
    navLabel: "Corporate Transport",
    icon: "corporate",
    summary:
      "Private corporate transport with a professional driver for meetings, client visits, conferences and multi-day business itineraries.",
    intro:
      "Reliable movement is part of a productive business trip. We arrange private vehicles with drivers for single transfers, full-day assignments and multi-day corporate itineraries. Tell us the schedule and we will propose a practical plan.",
    image: "/images/fleet/toyota-prado-cutout.webp",
    imageAlt: "Toyota Land Cruiser Prado SUV from Majestic Rentals fleet",
    imageCaption:
      "Toyota Land Cruiser Prado from the Majestic Rentals fleet. Vehicle availability is confirmed on request.",
    imageAspect: "aspect-[4/3]",
    imageFit: "object-contain object-center",
    imageCutout: true,
    highlights: [
      "Full-day or multi-day assignments",
      "Coordinated pickups and schedules",
      "Quiet, professional travel",
      "One point of contact for the itinerary",
    ],
    included: [
      "Vehicle and professional driver for the agreed business schedule",
      "Pickup coordination for the named locations",
      "Pre-trip review of the itinerary and waiting time",
      "A written quotation before confirmation",
    ],
    suitedTo: [
      "Visiting executives and consultants",
      "Client and site visits",
      "Conference and event delegates",
      "Teams needing coordinated transport",
    ],
    goodToKnow: [
      "Share a full schedule so waiting time is included correctly.",
      "Multiple vehicles can be requested for larger groups.",
      "Invoicing requirements should be shared before confirmation.",
      "Availability is subject to vehicle and driver schedules.",
    ],
    faqs: [
      {
        question: "Can you support a multi-day corporate itinerary?",
        answer:
          "Yes. Share the dates, daily schedule and number of passengers. We will propose vehicle options and a quotation for the full assignment.",
      },
      {
        question: "Can you provide more than one vehicle?",
        answer:
          "Multiple vehicles can be requested for group movements, subject to availability. Tell us the passenger count and luggage so we can plan the right combination.",
      },
      {
        question: "Do you provide invoices?",
        answer:
          "Share your invoicing and billing requirements when you inquire. We will confirm what can be provided before you commit to the booking.",
      },
      {
        question: "Can the driver wait during meetings?",
        answer:
          "Waiting can be included in the arrangement, but it affects the quotation. Tell us the expected schedule so waiting time is priced clearly.",
      },
    ],
    seoTitle: "Corporate Car Rental in Kathmandu",
    seoDescription:
      "Corporate car rental with a professional driver in Kathmandu and across Nepal. Private vehicles for meetings, client visits, conferences and multi-day business itineraries.",
  },
  {
    slug: "wedding-event-transport",
    name: "Wedding & Event Transport",
    navLabel: "Weddings & Events",
    icon: "wedding",
    summary:
      "Private professionally-driven vehicles for weddings, receptions and special occasions, planned around your schedule.",
    intro:
      "Transport should make the day easier, not add to the list. We arrange vehicles and drivers for wedding parties, guest movement and event logistics. Share the schedule, number of guests and route, and we will confirm what is available.",
    image: "/images/boudhanath-stupa.jpg",
    imageAlt: "Boudhanath Stupa in Kathmandu",
    imageCaption:
      "Illustrative image: Kathmandu. Event transport availability is confirmed for your dates.",
    highlights: [
      "Event-day itinerary planning",
      "Multiple vehicles on request",
      "Driver coordination with your event team",
      "Decoration discussed as a separate requirement",
    ],
    included: [
      "Vehicle and professional driver for the agreed event schedule",
      "Coordination of pickup times and locations",
      "Pre-event review of the route and timing",
      "Written quotation covering the confirmed plan",
    ],
    suitedTo: [
      "Wedding parties and family guests",
      "Engagement and reception transport",
      "Special-occasion arrivals",
      "Guest movement between venues",
    ],
    goodToKnow: [
      "Decoration, ribbons and floral work are not included unless specifically quoted.",
      "Early pickup and late return may affect the quotation.",
      "Guest movement works best with a clear timetable.",
      "Book once your event timings are reasonably fixed.",
    ],
    faqs: [
      {
        question: "Can you arrange several cars for wedding guests?",
        answer:
          "Yes, multiple vehicles can be requested subject to availability. Share the guest count, pickup points and timetable so we can propose a workable plan.",
      },
      {
        question: "Is wedding decoration included?",
        answer:
          "Decoration is not included by default. If you need a decorated vehicle, tell us when you inquire and we will confirm whether it can be arranged and how it affects the quotation.",
      },
      {
        question: "Can the driver stay for the full event?",
        answer:
          "Waiting can usually be arranged as part of the event booking. The quotation will reflect the expected duration and any late return.",
      },
      {
        question: "How early should we book?",
        answer:
          "Earlier is better, especially during peak wedding and festival periods. Send your date and schedule and we will confirm availability.",
      },
    ],
    seoTitle: "Luxury Wedding Car Rental Kathmandu",
    seoDescription:
      "Arrive in style with chauffeur-driven luxury SUVs and premium vehicles for weddings and VIP events in Kathmandu Valley. Decor on request.",
  },
  {
    slug: "intercity-travel",
    name: "Intercity Travel",
    navLabel: "Intercity Travel",
    icon: "intercity",
    summary:
      "Private point-to-point travel between Kathmandu, Pokhara, Chitwan, Lumbini and other destinations in Nepal.",
    intro:
      "A private car gives you control over departure time, stops and luggage. We arrange professionally-driven intercity travel on routes we can genuinely serve, with a clear quotation based on your route and vehicle category. Road, weather and traffic conditions can change travel time.",
    image: "/images/fleet/scorpio-upload-cutout.webp",
    imageAlt: "Mahindra Scorpio SUV from Majestic Rentals fleet",
    imageCaption:
      "Mahindra Scorpio from the Majestic Rentals fleet. Vehicle availability is confirmed on request.",
    imageAspect: "aspect-[4/3]",
    imageFit: "object-contain object-center",
    imageCutout: true,
    highlights: [
      "Point-to-point or multi-stop journeys",
      "Departure time planned around you",
      "Luggage and passenger needs matched to the vehicle",
      "Route advice before you confirm",
    ],
    included: [
      "Vehicle and professional driver for the agreed route",
      "Pickup and drop-off at the confirmed locations",
      "Pre-trip route and timing discussion",
      "Written quotation including any overnight arrangements",
    ],
    suitedTo: [
      "Travellers moving between cities",
      "Families with luggage",
      "Guests combining several destinations",
      "Travellers who prefer not to fly or take a bus",
    ],
    goodToKnow: [
      "Travel times are estimates, not guarantees.",
      "Some routes are affected by seasonal road conditions.",
      "We confirm the route and any stops in writing before travel.",
      "Overnight driver arrangements are quoted when needed.",
    ],
    faqs: [
      {
        question: "Which intercity routes do you serve?",
        answer:
          "We list several routes on the website, including Kathmandu to Pokhara, Chitwan, Lumbini and Muktinath. Service on a route is confirmed for your dates before booking.",
      },
      {
        question: "Can we stop along the way?",
        answer:
          "Stops can usually be planned into the journey. Tell us where you would like to stop so the timing and quotation can reflect it.",
      },
      {
        question: "Is the travel time fixed?",
        answer:
          "No. Traffic, road works, weather and festival periods can change journey times. We plan realistically but cannot guarantee an exact arrival time.",
      },
      {
        question: "Can we travel one way and return later?",
        answer:
          "Yes. Tell us both dates and whether the vehicle should wait or return. We will quote the arrangement that fits your itinerary.",
      },
    ],
    seoTitle: "Intercity Car Travel in Nepal",
    seoDescription:
      "Private professionally-driven intercity travel in Nepal. Request a car between Kathmandu, Pokhara, Chitwan, Lumbini and other destinations with a clear written quotation.",
  },
];

export const services: Service[] = [...coreServices, ...heliTours];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}
