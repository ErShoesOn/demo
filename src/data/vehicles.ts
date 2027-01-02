import type { Faq } from "@/data/types";

export type VehicleIcon = "sedan" | "hatchback" | "suv" | "premium" | "ev";

export type VehicleCategory = {
  slug: string;
  name: string;
  tagline: string;
  icon: VehicleIcon;
  summary: string;
  intro: string[];
  passengers: string;
  luggage: string;
  bestFor: string[];
  features: string[];
  considerations: string[];
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
  image?: string;
  imageAlt?: string;
};

export const fleetNote =
  "Vehicle details are shared for enquiry and planning. Final availability, inclusions, and trip confirmation are provided in writing before your journey.";

export const vehicleCategories: VehicleCategory[] = [
  {
    slug: "xpeng-g6",
    name: "XPeng G6",
    tagline: "Premium electric SUV for a refined ride",
    icon: "ev",
    summary: "A premium electric SUV suited for guests who want a quiet, modern, and comfortable journey.",
    intro: [
      "The XPeng G6 is available for professionally driven private travel with Majestic Rentals. It offers a refined electric ride for city and planned intercity trips.",
      "Share your travel date, route, and passenger details so we can confirm availability and provide a written quotation."
    ],
    passengers: "Comfortable for up to 4 passengers",
    luggage: "Suitable for medium luggage",
    bestFor: [
      "Business travel",
      "Airport transfers",
      "Comfort-focused city trips",
      "Electric premium SUV travel"
    ],
    features: [
      "Private professional driver",
      "Premium electric SUV (EV)",
      "Air-conditioned cabin",
      "Quiet and comfortable ride"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Longer trips are planned with route/charging considerations.",
      "Share exact passenger and luggage count before confirmation."
    ],
    faqs: [
      {
        question: "Is XPeng G6 available for airport pickup?",
        answer: "Yes, subject to availability. Share your flight details, pickup point, and destination.",
      },
      {
        question: "Is this vehicle self-drive?",
        answer: "No. Majestic Rentals provides professionally driven vehicles only.",
      },
      {
        question: "How do I confirm availability?",
        answer: "Send an enquiry with your travel details. We will confirm availability and send a written quotation.",
      }
    ],
    seoTitle: "XPeng G6 Rental with Driver in Nepal",
    seoDescription: "Book XPeng G6 premium electric SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/xpeng-g6.jpg",
    imageAlt: "XPeng G6 electric SUV from Majestic Rentals fleet",
  },
  {
    slug: "mahindra-xev-9s",
    name: "Mahindra XEV 9S",
    tagline: "Premium electric SUV for modern travel",
    icon: "ev",
    summary: "A premium electric SUV for comfortable, quiet, and professionally driven journeys.",
    intro: [
      "The Mahindra XEV 9S is available in the Majestic Rentals fleet for guests who want a premium electric SUV with a professional driver.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Comfortable for families and small groups (confirm by headcount)",
    luggage: "Suitable for medium to larger luggage loads (confirm by bag size/count)",
    bestFor: [
      "City travel",
      "Airport transfers",
      "Family trips",
      "Premium EV travel"
    ],
    features: [
      "Private professional driver",
      "Electric SUV (EV)",
      "Air-conditioned cabin",
      "Premium and comfortable ride"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Passenger and luggage capacity should be confirmed before booking.",
      "Route/charging plan is confirmed for longer trips."
    ],
    faqs: [
      {
        question: "Is the Mahindra XEV 9S available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is it suitable for family or airport travel?",
        answer: "Yes, subject to availability. Share passenger and luggage details so we can confirm the right fit.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "Mahindra XEV 9S Rental with Driver in Nepal",
    seoDescription: "Book Mahindra XEV 9S electric SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/mahindra-xev9s-v2.webp",
    imageAlt: "Mahindra XEV 9S electric SUV from Majestic Rentals fleet",
  },
  {
    slug: "byd-atto-3",
    name: "BYD Atto 3",
    tagline: "Modern electric SUV for comfortable private travel",
    icon: "ev",
    summary: "A stylish electric SUV offering a smooth, quiet ride for city trips and planned journeys.",
    intro: [
      "The BYD Atto 3 is available in the Majestic Rentals fleet for travellers looking for a comfortable electric SUV with a professional driver.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Comfortable for up to 4 passengers",
    luggage: "Suitable for light to medium luggage",
    bestFor: [
      "Kathmandu city travel",
      "Airport transfers",
      "Family trips",
      "Electric vehicle preference"
    ],
    features: [
      "Private professional driver",
      "Electric SUV (EV)",
      "Air-conditioned cabin",
      "Comfortable ride quality"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Charging/route planning is confirmed for longer trips.",
      "Share passenger and luggage details before confirmation."
    ],
    faqs: [
      {
        question: "Is the BYD Atto 3 available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is this suitable for airport transfers?",
        answer: "Yes, subject to availability. Share your pickup point, flight/time, and luggage details for confirmation.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "BYD Atto 3 Rental with Driver in Nepal",
    seoDescription: "Book BYD Atto 3 electric SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/byd-atto-3.jpg",
    imageAlt: "BYD Atto 3 electric SUV from Majestic Rentals fleet",
  },
  {
    slug: "deepal-s07",
    name: "Deepal S07",
    tagline: "Electric SUV with a modern, comfortable cabin",
    icon: "ev",
    summary: "A modern electric SUV for comfortable private travel in Kathmandu and beyond, subject to route planning.",
    intro: [
      "The Deepal S07 is part of the Majestic Rentals fleet for travellers who prefer a modern electric SUV with a professional driver.",
      "Send your trip details to confirm availability and receive a written quotation before travel."
    ],
    passengers: "Comfortable for up to 4 passengers",
    luggage: "Suitable for medium luggage",
    bestFor: [
      "City travel",
      "Airport transfers",
      "Family and business travel",
      "EV preference"
    ],
    features: [
      "Private professional driver",
      "Electric SUV (EV)",
      "Air-conditioned cabin",
      "Comfortable passenger space"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Route planning is confirmed for longer journeys.",
      "Please share luggage and passenger details in advance."
    ],
    faqs: [
      {
        question: "Can I book Deepal S07 for a full day?",
        answer: "Yes, subject to availability. Share your date, pickup location, and planned itinerary.",
      },
      {
        question: "Does it come with a driver?",
        answer: "Yes. All trips are professionally driven.",
      },
      {
        question: "How do I get a quote?",
        answer: "Use the enquiry form or WhatsApp with your travel details and we will provide a written quotation.",
      }
    ],
    seoTitle: "Deepal S07 Rental with Driver in Nepal",
    seoDescription: "Book Deepal S07 electric SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/deepal-s07.webp",
    imageAlt: "Deepal S07 electric SUV from Majestic Rentals fleet",
  },
  {
    slug: "omoda-e5",
    name: "Omoda E5",
    tagline: "Stylish electric SUV for comfortable private travel",
    icon: "ev",
    summary: "A stylish electric SUV for smooth, quiet travel with a professional driver.",
    intro: [
      "The Omoda E5 is available in the Majestic Rentals fleet for guests who want a stylish electric SUV for private travel.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Comfortable for up to 4 passengers",
    luggage: "Suitable for medium luggage",
    bestFor: [
      "City travel",
      "Airport transfers",
      "Business travel",
      "Electric SUV travel"
    ],
    features: [
      "Private professional driver",
      "Electric SUV (EV)",
      "Air-conditioned cabin",
      "Smooth and quiet ride"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Passenger and luggage capacity should be confirmed before booking.",
      "Route/charging plan is confirmed for longer trips."
    ],
    faqs: [
      {
        question: "Is the Omoda E5 available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is it suitable for airport transfers?",
        answer: "Yes, subject to availability. Share your pickup point, time, and luggage details to confirm.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "Omoda E5 Rental with Driver in Nepal",
    seoDescription: "Book Omoda E5 electric SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/omoda-e5.jpg",
    imageAlt: "Omoda E5 electric SUV from Majestic Rentals fleet",
  },
  {
    slug: "deepal-s05",
    name: "Deepal S05",
    tagline: "Spacious electric SUV for comfortable travel",
    icon: "ev",
    summary: "A spacious electric SUV option for comfortable private travel, airport runs, and longer routes.",
    intro: [
      "The Deepal S05 is available in the Majestic Rentals fleet for travellers who want a spacious, comfortable electric SUV with a professional driver.",
      "Share your travel details so we can confirm availability, seating/luggage fit, and provide a written quotation."
    ],
    passengers: "Suitable for families and small groups (confirm by headcount)",
    luggage: "Good for medium to larger luggage loads (confirm by bag size/count)",
    bestFor: [
      "Group travel",
      "Airport transfers with luggage",
      "Intercity trips",
      "Comfort-focused EV travel"
    ],
    features: [
      "Private professional driver",
      "Electric SUV (EV)",
      "Air-conditioned cabin",
      "Spacious and comfortable ride"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Passenger and luggage capacity should be confirmed before booking.",
      "Route/charging plan is confirmed for longer trips."
    ],
    faqs: [
      {
        question: "Is Deepal S05 available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver only.",
      },
      {
        question: "Is this suitable for airport pickup with luggage?",
        answer: "Yes, in most cases. Please share passenger and luggage count so we can confirm fit.",
      },
      {
        question: "How do I book Deepal S05?",
        answer: "Send your travel details through the enquiry form or WhatsApp and we will confirm availability with a written quotation.",
      }
    ],
    seoTitle: "Deepal S05 Rental with Driver in Nepal",
    seoDescription: "Book Deepal S05 electric SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/fleet-5.jpg",
    imageAlt: "Deepal S05 electric SUV from Majestic Rentals fleet",
  },
  {
    slug: "maruti-suzuki-e-vitara",
    name: "Maruti Suzuki e Vitara",
    tagline: "Electric SUV for practical everyday travel",
    icon: "ev",
    summary: "A practical electric SUV for comfortable city and intercity travel with a professional driver.",
    intro: [
      "The Maruti Suzuki e Vitara is available in the Majestic Rentals fleet for guests who want a practical electric SUV for private travel.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Comfortable for up to 4 passengers",
    luggage: "Suitable for medium luggage",
    bestFor: [
      "City travel",
      "Airport transfers",
      "Family trips",
      "Electric SUV travel"
    ],
    features: [
      "Private professional driver",
      "Electric SUV (EV)",
      "Air-conditioned cabin",
      "Comfortable and practical ride"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Passenger and luggage capacity should be confirmed before booking.",
      "Route/charging plan is confirmed for longer trips."
    ],
    faqs: [
      {
        question: "Is the Maruti Suzuki e Vitara available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is it suitable for airport or family travel?",
        answer: "Yes, subject to availability. Share passenger and luggage details so we can confirm the right fit.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "Maruti Suzuki e Vitara Rental with Driver in Nepal",
    seoDescription: "Book Maruti Suzuki e Vitara electric SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/maruti-suzuki-e-vitara.jpg",
    imageAlt: "Maruti Suzuki e Vitara electric SUV from Majestic Rentals fleet",
  },
  {
    slug: "wuling-eksion",
    name: "Wuling Eksion",
    tagline: "Spacious electric vehicle for comfortable group travel",
    icon: "ev",
    summary: "A spacious electric vehicle option for comfortable private travel with a professional driver.",
    intro: [
      "The Wuling Eksion is available in the Majestic Rentals fleet for guests looking for a spacious and comfortable electric vehicle.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Suitable for families and small groups (confirm by headcount)",
    luggage: "Suitable for medium to larger luggage loads (confirm by bag size/count)",
    bestFor: [
      "Family travel",
      "Airport transfers",
      "City and intercity trips",
      "Electric vehicle travel"
    ],
    features: [
      "Private professional driver",
      "Electric vehicle (EV)",
      "Air-conditioned cabin",
      "Spacious passenger comfort"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Passenger and luggage capacity should be confirmed before booking.",
      "Route/charging plan is confirmed for longer trips."
    ],
    faqs: [
      {
        question: "Is the Wuling Eksion available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is it suitable for group travel?",
        answer: "Yes, for small groups depending on passenger and luggage count. Share your details so we can confirm fit.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "Wuling Eksion Rental with Driver in Nepal",
    seoDescription: "Book Wuling Eksion electric vehicle with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/wuling-eksion-v2.webp",
    imageAlt: "Wuling Eksion electric vehicle from Majestic Rentals fleet",
  },
  {
    slug: "byd-atto-2",
    name: "BYD Atto 2",
    tagline: "Compact electric SUV for easy city travel",
    icon: "ev",
    summary: "A compact electric SUV ideal for city movement and comfortable day-to-day travel with a driver.",
    intro: [
      "The BYD Atto 2 is part of the Majestic Rentals fleet for guests who want an efficient and comfortable electric SUV for city travel.",
      "Contact us with your trip details to confirm availability and receive a written quotation."
    ],
    passengers: "Comfortable for up to 4 passengers",
    luggage: "Suitable for light to medium luggage",
    bestFor: [
      "City travel",
      "Airport transfers",
      "Small families",
      "EV travel"
    ],
    features: [
      "Private professional driver",
      "Electric SUV (EV)",
      "Air-conditioned cabin",
      "Easy city handling"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "For longer routes, travel plan is confirmed in advance.",
      "Share luggage details for the best fit."
    ],
    faqs: [
      {
        question: "Is the BYD Atto 2 chauffeur-driven only?",
        answer: "Yes. All Majestic Rentals vehicles are provided with a professional driver.",
      },
      {
        question: "Can I use it for city day hire?",
        answer: "Yes, subject to availability. Share your date, pickup point, and itinerary.",
      },
      {
        question: "How is pricing confirmed?",
        answer: "We provide a written quotation based on your route, duration, and vehicle availability.",
      }
    ],
    seoTitle: "BYD Atto 2 Rental with Driver in Nepal",
    seoDescription: "Book BYD Atto 2 electric SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/byd-atto-2.jpg",
    imageAlt: "BYD Atto 2 electric SUV from Majestic Rentals fleet",
  },
  {
    slug: "dongfeng-nammi-vigo-e2",
    name: "Dongfeng Nammi Vigo E2",
    tagline: "Electric comfort for city and planned intercity travel",
    icon: "ev",
    summary: "A modern electric vehicle suitable for comfortable private travel with a professional driver.",
    intro: [
      "The Dongfeng Nammi Vigo E2 is part of the Majestic Rentals fleet for guests who prefer a quiet, comfortable electric ride. It is a practical option for city travel and planned trips where an EV suits the route.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Comfortable for up to 4 passengers",
    luggage: "Suitable for light to medium luggage",
    bestFor: [
      "Kathmandu city travel",
      "Airport transfers",
      "Couples and small families",
      "Guests who prefer an electric vehicle"
    ],
    features: [
      "Private professional driver",
      "Electric vehicle (EV)",
      "Air-conditioned cabin",
      "Comfortable seating for daily and city travel"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "For longer trips, route and charging plan are confirmed in advance.",
      "Please share passenger and luggage details before confirmation."
    ],
    faqs: [
      {
        question: "Is the Dongfeng Nammi Vigo E2 available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Can I book this vehicle for airport transfer or city travel?",
        answer: "Yes, subject to availability. Share your pickup point, destination, date, and time so we can confirm the booking.",
      },
      {
        question: "How do I confirm the booking?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We confirm availability and share a written quotation before final confirmation.",
      }
    ],
    seoTitle: "Dongfeng Nammi Vigo E2 Rental with Driver in Nepal",
    seoDescription: "Book Dongfeng Nammi Vigo E2 with a professional driver from Majestic Rentals in Nepal. Ideal for city travel and airport transfers. Availability confirmed on inquiry.",
    image: "/images/fleet/dongfeng-nammi-vigo-e2.jpeg",
    imageAlt: "Dongfeng Nammi Vigo E2 electric vehicle from Majestic Rentals fleet",
  },
  {
    slug: "dongfeng-nammi-box",
    name: "Dongfeng Nammi Box",
    tagline: "Compact electric hatchback for easy city travel",
    icon: "ev",
    summary: "A compact electric vehicle suited for city rides and short trips with a professional driver.",
    intro: [
      "The Dongfeng Nammi Box is available in the Majestic Rentals fleet for guests who want a compact, practical electric vehicle for city travel.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Comfortable for up to 4 passengers",
    luggage: "Suitable for light luggage",
    bestFor: [
      "Kathmandu city travel",
      "Airport transfers",
      "Short city trips",
      "Electric vehicle preference"
    ],
    features: [
      "Private professional driver",
      "Electric vehicle (EV)",
      "Air-conditioned cabin",
      "Compact and easy for city travel"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Best suited for light luggage and city trips.",
      "Share passenger and luggage details before confirmation."
    ],
    faqs: [
      {
        question: "Is the Dongfeng Nammi Box available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is it suitable for airport pickup?",
        answer: "Yes, for light luggage and small groups, subject to availability. Share your flight and luggage details to confirm.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "Dongfeng Nammi Box Rental with Driver in Nepal",
    seoDescription: "Book Dongfeng Nammi Box electric vehicle with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/dongfeng-nammi-box.webp",
    imageAlt: "Dongfeng Nammi Box electric vehicle from Majestic Rentals fleet",
  },
  {
    slug: "toyota-land-cruiser-prado",
    name: "Toyota Land Cruiser Prado",
    tagline: "Premium SUV for comfortable private travel",
    icon: "suv",
    summary: "A premium SUV option for comfortable city travel, airport transfers, and longer road journeys with a professional driver.",
    intro: [
      "The Toyota Land Cruiser Prado is available in the Majestic Rentals fleet for guests who want a spacious, comfortable SUV for private travel.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Suitable for families and small groups (confirm by headcount)",
    luggage: "Suitable for medium to larger luggage loads (confirm by bag size/count)",
    bestFor: [
      "Airport transfers",
      "Family travel",
      "Business travel",
      "Intercity road journeys"
    ],
    features: [
      "Private professional driver",
      "SUV comfort and road presence",
      "Air-conditioned cabin",
      "Suitable for city and intercity travel"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Passenger and luggage fit should be confirmed before booking.",
      "Share full itinerary for an accurate quotation."
    ],
    faqs: [
      {
        question: "Is the Toyota Land Cruiser Prado available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is it suitable for airport or intercity travel?",
        answer: "Yes, subject to availability. Share your route, passenger count, and luggage details so we can confirm the right fit.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "Toyota Land Cruiser Prado Rental with Driver in Nepal",
    seoDescription: "Book Toyota Land Cruiser Prado with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/toyota-land-cruiser-prado-new.jpg",
    imageAlt: "Toyota Land Cruiser Prado SUV from Majestic Rentals fleet",
  },
  {
    slug: "toyota-hilux",
    name: "Toyota Hilux",
    tagline: "Tough pickup for road travel and rugged routes",
    icon: "suv",
    summary: "A tough and practical vehicle option for private travel where road conditions or luggage needs call for extra capability.",
    intro: [
      "The Toyota Hilux is available in the Majestic Rentals fleet for guests who need a capable vehicle for road travel with a professional driver.",
      "Share your travel date, route, passenger count, and luggage so we can confirm suitability, availability, and provide a written quotation."
    ],
    passengers: "Suitable for small groups (confirm by headcount)",
    luggage: "Good for luggage and gear (confirm by bag size/count)",
    bestFor: [
      "Road journeys",
      "Trips with extra luggage or gear",
      "Routes needing a capable vehicle",
      "Private travel with a driver"
    ],
    features: [
      "Private professional driver",
      "Tough road-ready vehicle",
      "Air-conditioned cabin",
      "Suitable for city and outside-valley travel"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Passenger comfort and luggage fit should be confirmed before booking.",
      "Share full itinerary for an accurate quotation."
    ],
    faqs: [
      {
        question: "Is the Toyota Hilux available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is it suitable for outside-valley trips?",
        answer: "It can be a good option depending on route and group size. Share your itinerary and we will confirm suitability.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "Toyota Hilux Rental with Driver in Nepal",
    seoDescription: "Book Toyota Hilux with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/toyota-hilux-new.webp",
    imageAlt: "Toyota Hilux pickup from Majestic Rentals fleet",
  },
  {
    slug: "mitsubishi-pajero",
    name: "Mitsubishi Pajero",
    tagline: "Classic SUV for comfortable group and road travel",
    icon: "suv",
    summary: "A capable SUV for private travel, family trips, and road journeys with a professional driver.",
    intro: [
      "The Mitsubishi Pajero is available in the Majestic Rentals fleet for guests who want a capable SUV for private travel.",
      "Share your travel date, route, passenger count, and luggage so we can confirm availability and provide a written quotation."
    ],
    passengers: "Suitable for families and small groups (confirm by headcount)",
    luggage: "Suitable for medium to larger luggage loads (confirm by bag size/count)",
    bestFor: [
      "Family travel",
      "Intercity road journeys",
      "Trips with extra luggage",
      "Private travel with a driver"
    ],
    features: [
      "Private professional driver",
      "SUV comfort and road capability",
      "Air-conditioned cabin",
      "Suitable for city and outside-valley travel"
    ],
    considerations: [
      "Availability depends on travel date and route.",
      "Passenger and luggage fit should be confirmed before booking.",
      "Share full itinerary for an accurate quotation."
    ],
    faqs: [
      {
        question: "Is the Mitsubishi Pajero available with a driver?",
        answer: "Yes. Majestic Rentals provides this vehicle with a professional driver. We do not offer self-drive rentals.",
      },
      {
        question: "Is it suitable for long road trips?",
        answer: "It can be a good option depending on route and group size. Share your itinerary and we will confirm suitability.",
      },
      {
        question: "How do I book this vehicle?",
        answer: "Send your trip details through the enquiry form or WhatsApp. We will confirm availability and share a written quotation.",
      }
    ],
    seoTitle: "Mitsubishi Pajero Rental with Driver in Nepal",
    seoDescription: "Book Mitsubishi Pajero with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/mitsubishi-pajero-new-v2.webp",
    imageAlt: "Mitsubishi Pajero SUV from Majestic Rentals fleet",
  },
  {
    slug: "mahindra-scorpio",
    name: "Mahindra Scorpio",
    tagline: "Rugged SUV for comfortable road travel",
    icon: "suv",
    summary: "A strong SUV option for families and groups needing extra space and confidence on longer routes.",
    intro: [
      "The Mahindra Scorpio is available for private, professionally driven travel with Majestic Rentals. It is a practical choice for trips that need extra space and road confidence.",
      "Share your route, passenger count, and luggage details so we can confirm suitability and availability."
    ],
    passengers: "Suitable for families and small groups",
    luggage: "Suitable for multiple bags (confirm based on group size)",
    bestFor: [
      "Family travel",
      "Longer road journeys",
      "Trips with extra luggage",
      "Routes needing a rugged SUV"
    ],
    features: [
      "Private professional driver",
      "SUV comfort and road presence",
      "Air-conditioned cabin",
      "Suitable for intercity travel"
    ],
    considerations: [
      "Exact passenger/luggage fit depends on group size.",
      "Availability depends on travel date and route.",
      "Share full itinerary for accurate quotation."
    ],
    faqs: [
      {
        question: "Is Mahindra Scorpio good for outside-valley trips?",
        answer: "It can be a good option depending on route and group size. Share your itinerary and we will confirm suitability.",
      },
      {
        question: "Is this vehicle provided with a driver?",
        answer: "Yes. Majestic Rentals provides professionally driven vehicles only.",
      },
      {
        question: "How do I book it?",
        answer: "Send your travel details through the enquiry form or WhatsApp and we will confirm availability with a written quotation.",
      }
    ],
    seoTitle: "Mahindra Scorpio Rental with Driver in Nepal",
    seoDescription: "Book Mahindra Scorpio SUV with a professional driver from Majestic Rentals in Nepal. Availability confirmed on inquiry.",
    image: "/images/fleet/mahindra-scorpio.jpg",
    imageAlt: "Mahindra Scorpio SUV from Majestic Rentals fleet",
  }
];

export function getVehicleCategory(slug: string) {
  return vehicleCategories.find((category) => category.slug === slug);
}
