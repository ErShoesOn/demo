export type PickupArea = {
  title: string;
  detail: string;
  examples: string;
};

export const pickupAreas: PickupArea[] = [
  {
    title: "Tribhuvan International Airport",
    detail: "24/7 arrivals and departures, domestic and international terminals",
    examples: "Flight-number tracking and agreed meeting point",
  },
  {
    title: "Kathmandu hotels & addresses",
    detail: "Door-to-door pickup anywhere in the Kathmandu Valley",
    examples: "Thamel · Lazimpat · Durbar Marg · Patan · Bhaktapur",
  },
  {
    title: "Outstation pickups",
    detail: "Start or end your journey outside Kathmandu on request",
    examples: "Pokhara · Chitwan (Sauraha) · Lumbini",
  },
];

export type CapacityGuide = {
  category: string;
  seats: string;
  luggage: string;
  examples: string;
};

export const capacityGuide: CapacityGuide[] = [
  {
    category: "Compact EV / Sedan class",
    seats: "4 passengers",
    luggage: "2 medium bags",
    examples: "Dongfeng Nammi Box, BYD Atto 2",
  },
  {
    category: "Electric SUV",
    seats: "4–5 passengers",
    luggage: "2–3 medium bags",
    examples: "BYD Atto 3, XPeng G6, Deepal S07, Omoda E5",
  },
  {
    category: "SUV / 4WD",
    seats: "4–6 passengers",
    luggage: "3–4 bags",
    examples: "Land Cruiser Prado, Pajero, Scorpio, Toyota Hilux",
  },
  {
    category: "Hiace Van (10–14 Seater)",
    seats: "10–14 passengers",
    luggage: "Group luggage",
    examples: "Subject to availability on request",
  },
];

export const capacityNote =
  "Seat and luggage figures are a planning guide. Tell us your passenger count and bag sizes so we can confirm the exact model and fit for your date.";

export type SampleTrip = {
  title: string;
  distanceOrArea: string;
  travelTime: string;
  startingPrice: string;
  image: string;
  imageAlt: string;
  caption: string;
  href: string;
};

export const sampleTrips: SampleTrip[] = [
  {
    title: "TIA Airport → Kathmandu hotel",
    distanceOrArea: "Kathmandu Valley",
    travelTime: "Typically 30–60 mins, traffic dependent",
    startingPrice: "From NPR 2,500",
    image: "/images/kathmandu-airport.jpg",
    imageAlt: "Aircraft at Tribhuvan International Airport in Kathmandu",
    caption: "Tribhuvan International Airport, Kathmandu",
    href: "/services/airport-transfers",
  },
  {
    title: "Kathmandu → Nagarkot (Round Trip)",
    distanceOrArea: "Hill drive east of the valley",
    travelTime: "Approx. 1 hr each way",
    startingPrice: "From NPR 7,000",
    image: "/images/nagarkot-sunrise.webp",
    imageAlt: "Sunrise over the Himalayan foothills at Nagarkot, Nepal",
    caption: "Sunrise views from Nagarkot",
    href: "/destinations/nagarkot",
  },
  {
    title: "Kathmandu → Chitwan (Sauraha)",
    distanceOrArea: "Approx. 150 km",
    travelTime: "Typically 5–7 hrs",
    startingPrice: "From NPR 12,000",
    image: "/images/chitwan-rapti-river.jpg",
    imageAlt: "Rapti River in Chitwan National Park",
    caption: "Rapti River, Chitwan National Park",
    href: "/routes/kathmandu-to-chitwan",
  },
  {
    title: "Kathmandu → Pokhara",
    distanceOrArea: "Approx. 200 km · Prithvi Highway",
    travelTime: "Typically 6–8 hrs",
    startingPrice: "From NPR 14,000",
    image: "/images/prithvi-highway-malekhu.jpg",
    imageAlt: "Prithvi Highway running beside the river at Malekhu, Nepal",
    caption: "Prithvi Highway at Malekhu, on the Pokhara route",
    href: "/routes/kathmandu-to-pokhara",
  },
  {
    title: "Kathmandu → Lumbini",
    distanceOrArea: "Approx. 280 km",
    travelTime: "Typically 9–11 hrs",
    startingPrice: "From NPR 18,000",
    image: "/images/lumbini-maya-devi.jpg",
    imageAlt: "Maya Devi Temple area in Lumbini, Nepal",
    caption: "Maya Devi Temple, Lumbini",
    href: "/routes/kathmandu-to-lumbini",
  },
];
