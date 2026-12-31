import type { Faq } from "@/data/types";

export type DestinationHighlight = {
  title: string;
  text: string;
};

export type Destination = {
  slug: string;
  name: string;
  region: string;
  summary: string;
  intro: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  highlights: DestinationHighlight[];
  travelNotes: string[];
  bestFor: string[];
  suggestedDuration: string;
  routeSlug?: string;
  faqs: Faq[];
  seoTitle: string;
  seoDescription: string;
};

const destinationEntries: Destination[] = [
  {
    slug: "kathmandu",
    name: "Kathmandu",
    region: "Kathmandu Valley",
    summary:
      "Nepal's capital and our primary service hub, with heritage sites, business districts and onward road connections.",
    intro: [
      "Kathmandu is where most journeys begin. The city combines a dense historic core with modern hotels, offices and the airport, and it is the natural base for exploring the Kathmandu Valley.",
      "Traffic and narrow streets can make a private car with a driver more practical than driving yourself, especially if your schedule includes several stops in a day. We arrange city travel, airport transfers and departures to destinations across Nepal.",
    ],
    image: "/images/kathmandu-durbar-square.jpg",
    imageAlt: "Historic temple architecture in Kathmandu Durbar Square",
    imageCaption:
      "Kathmandu Durbar Square. Photo: Vyacheslav Argenberg / UnpetitproleX, CC BY 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Kathmandu Durbar Square",
        text: "Historic palace and temple architecture in the old city, best visited with time to walk and absorb the surroundings.",
      },
      {
        title: "Boudhanath Stupa",
        text: "One of the valley's most recognisable landmarks, surrounded by monasteries, shops and rooftop cafés.",
      },
      {
        title: "Swayambhunath",
        text: "A hilltop stupa with valley views. The climb involves steps, so allow time and consider the weather.",
      },
      {
        title: "Patan and Bhaktapur",
        text: "Historic neighbouring cities with their own durbar squares, lanes and craft traditions, reachable as day trips.",
      },
    ],
    travelNotes: [
      "Allow extra time for traffic during morning and evening peaks.",
      "Some heritage areas have pedestrian zones and limited vehicle access.",
      "Festival days can bring road closures, processions and heavy crowds.",
      "Airport transfers should include your flight details and luggage count.",
    ],
    bestFor: [
      "Airport arrivals and departures",
      "Business travel and meetings",
      "Heritage and city day tours",
      "Starting a longer Nepal itinerary",
    ],
    suggestedDuration: "1–3 days",
    faqs: [
      {
        question: "Do you provide car rental in Kathmandu?",
        answer:
          "Yes. We arrange professionally-driven vehicles for airport transfers, city travel, business itineraries and day trips in and around Kathmandu. Send your dates and plan for availability and a quotation.",
      },
      {
        question: "Can I visit several heritage sites in one day?",
        answer:
          "It depends on the sites and traffic. A realistic plan usually combines two or three nearby locations. Share your priorities and we will suggest a practical order.",
      },
      {
        question: "Is a driver useful in Kathmandu?",
        answer:
          "Many visitors find it easier to have a driver for multiple stops, unfamiliar roads and parking. It also lets you focus on the visit rather than navigation.",
      },
    ],
    seoTitle: "Private Car Hire in Kathmandu Valley",
    seoDescription:
      "Hire an EV or SUV with a local driver for full-day Kathmandu sightseeing, business meetings, or Patan & Bhaktapur tours. Written quotation on inquiry.",
  },
  {
    slug: "pathivara",
    name: "Pathivara",
    region: "Taplejung / Koshi Province",
    summary:
      "The high hill shrine of Pathibhara Devi (Mukkumlung) in eastern Nepal, reached by road to Kaflepati and a steep final walk to the temple.",
    intro: [
      "Pathivara, also known as Pathibhara Devi Temple or Mukkumlung, stands at about 3,794 m above sea level above Phungling in Taplejung district. It is a major pilgrimage site for Hindus, Buddhists and the Limbu (Yakthung) community, with wide views toward Kanchenjunga and Kumbhakarna on clear days.",
      "Vehicles cannot reach the shrine. The road journey brings you from Phungling to Kaflepati, after which pilgrims walk up through forest to Upper Phedi and the temple. Road conditions, altitude and weather make an unhurried plan important, and we confirm the practical route and vehicle for your dates before quoting.",
    ],
    image: "/images/pathivara-taplejung.webp",
    imageAlt: "Pathivara Devi Temple area in Taplejung, eastern Nepal",
    imageCaption:
      "Pathivara Taplejung. Photo: Hari gurung77, CC BY-SA 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Pathibhara Devi Temple",
        text: "A revered hilltop shrine also known as Mukkumlung, reached on foot from the Kaflepati roadhead.",
      },
      {
        title: "Kaflepati roadhead",
        text: "The usual vehicle endpoint, roughly 19 km by road from Phungling, with a steep forest trail continuing to the shrine.",
      },
      {
        title: "Upper Phedi",
        text: "A rest stop on the ascent with simple lodges and tea shops, commonly used for an overnight break.",
      },
      {
        title: "Kanchenjunga views",
        text: "Clear weather can bring views of Kanchenjunga and Kumbhakarna from the ridge; visibility is never guaranteed.",
      },
    ],
    travelNotes: [
      "A vehicle takes you as far as Kaflepati; the final climb to the temple is on foot and takes several hours.",
      "Do not rely on the proposed cable car: its operation and status have been disputed and subject to change.",
      "Altitude rises quickly to nearly 3,800 m. Walk slowly, dress for cold and carry water, and seek medical advice if you have health concerns.",
      "Flights to Suketar are limited and weather-dependent; flying to Bhadrapur and continuing by road is a common alternative.",
      "March–May and September–November are generally the more practical travel windows, though mountain weather remains changeable.",
      "Peak pilgrimage periods can be crowded, affecting road travel, accommodation and trail queues.",
    ],
    bestFor: [
      "Pilgrimage journeys in eastern Nepal",
      "Travellers combining Taplejung with Ilam or Bhadrapur",
      "Private road transport to the Phungling and Kaflepati area",
      "Visitors comfortable with high altitude and steep walking",
    ],
    suggestedDuration: "3–5 days including the climb and return",
    faqs: [
      {
        question: "Can a car drive all the way to Pathivara Temple?",
        answer:
          "No. A private vehicle can take you from Phungling toward the Kaflepati roadhead, subject to road conditions. From there the shrine is reached on foot via Upper Phedi, a steep walk of several hours.",
      },
      {
        question: "Is the Pathivara cable car operating?",
        answer:
          "It has not been in regular public operation and its status has been disputed. Plan for the walking route and confirm current local advice before travelling.",
      },
      {
        question: "How do we reach Pathivara from Kathmandu?",
        answer:
          "Common options include a flight to Bhadrapur followed by the road journey via Ilam to Phungling, or a limited flight to Suketar when scheduled. Tell us your dates, group size and comfort needs so we can suggest a realistic transport plan.",
      },
    ],
    seoTitle: "Private Car to Pathivara Temple, Taplejung",
    seoDescription:
      "Plan professionally-driven road transport toward Pathivara (Pathibhara Devi / Mukkumlung) in Taplejung, with practical notes on Kaflepati, the final walk, altitude and weather.",
  },
  {
    slug: "pokhara",
    name: "Pokhara",
    region: "Gandaki Province",
    summary:
      "A lakeside city and gateway to the Annapurna region, popular for views, outdoor activities and a slower pace.",
    intro: [
      "Pokhara sits beside Phewa Lake with the Annapurna range in the distance. It is a popular base for trekking, paragliding, boating and day trips, and a natural addition to a Kathmandu itinerary.",
      "The drive from Kathmandu is long but scenic. A private car lets you choose an early departure, plan meal and rest stops, and travel at your own pace. Road conditions and travel time can vary, so we confirm the plan before departure.",
    ],
    image: "/images/pokhara-phewa-lake.jpg",
    imageAlt: "Phewa Lake in Pokhara with hills in the background",
    imageCaption:
      "Phewa Lake, Pokhara. Photo: Vyacheslav Argenberg, CC BY 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Phewa Lake",
        text: "The centrepiece of Pokhara, with lakeside walks, boating and views that change through the day.",
      },
      {
        title: "Sarangkot",
        text: "A hilltop viewpoint popular for sunrise and panoramic views. Weather and visibility are never guaranteed.",
      },
      {
        title: "World Peace Pagoda",
        text: "A hilltop stupa on the south side of the lake, reached by road or a walk, with wide valley views.",
      },
      {
        title: "Caves and waterfalls",
        text: "Several natural attractions lie close to the city and can be combined in a half-day outing.",
      },
    ],
    travelNotes: [
      "The Kathmandu–Pokhara drive is typically a full-day journey with stops; confirm timing for your date.",
      "Mountain views depend on weather and seasonal haze.",
      "Trekking permits and guided activities are separate from transport.",
      "Book onward travel with buffer time if you have a flight or fixed appointment.",
    ],
    bestFor: [
      "Lakeside breaks and family trips",
      "Outdoor activities and trekking transfers",
      "Combining with Kathmandu and Chitwan",
      "Travellers who prefer road travel to a short flight",
    ],
    suggestedDuration: "3–5 days",
    routeSlug: "kathmandu-to-pokhara",
    faqs: [
      {
        question: "How long does it take to drive from Kathmandu to Pokhara?",
        answer:
          "The journey typically takes most of a day, depending on traffic, road conditions and stops. We plan a realistic departure time and confirm the arrangement before travel.",
      },
      {
        question: "Can you pick us up in Kathmandu and drop us in Pokhara?",
        answer:
          "Yes. Point-to-point transfers can be requested, subject to availability. Tell us the date, passenger count and luggage so we can quote the journey.",
      },
      {
        question: "Do you provide a car for local sightseeing in Pokhara?",
        answer:
          "Yes. We can arrange a private vehicle and driver for local sightseeing. Share the places you want to visit and the time you have available.",
      },
    ],
    seoTitle: "Car Rental in Pokhara with Driver",
    seoDescription:
      "Request a private car with a driver in Pokhara for lake visits, viewpoints and onward travel. Arrange Kathmandu to Pokhara transfers and local sightseeing on inquiry.",
  },
  {
    slug: "mustang",
    name: "Mustang",
    region: "Gandaki Province",
    summary:
      "A dry, high-altitude valley beyond the Annapurnas, known for Jomsom, Marpha, Kagbeni and distinct Himalayan culture.",
    intro: [
      "Mustang's lower valley feels quite different from the green hills of central Nepal: wind-swept cliffs, apple orchards, whitewashed villages and broad views of the Annapurna and Dhaulagiri ranges. Jomsom, Marpha and Kagbeni are the best-known stops along the Kali Gandaki corridor.",
      "Road travel here needs realistic planning. The approach from Pokhara is a mountain journey where weather, landslides and local regulations can change the schedule. Upper Mustang beyond Kagbeni is a restricted area with separate permit rules, so tell us exactly where you want to go before we quote.",
    ],
    image: "/images/mustang-kagbeni.webp",
    imageAlt: "Kagbeni village in the Mustang region of Nepal",
    imageCaption:
      "Kagbeni, Mustang. Photo: Bhattarai84, CC BY-SA 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Kagbeni",
        text: "A fortified village at the confluence of two valleys, with narrow lanes and a long history on the trans-Himalayan trade route.",
      },
      {
        title: "Jomsom",
        text: "A key transit town in lower Mustang with an airstrip, guesthouses and a windy valley setting.",
      },
      {
        title: "Marpha",
        text: "A compact whitewashed village known for apple orchards and traditional stone alleys.",
      },
      {
        title: "Kali Gandaki landscape",
        text: "The deep valley between the Annapurna and Dhaulagiri ranges, with changing light and dry mountain scenery.",
      },
    ],
    travelNotes: [
      "Lower Mustang is not the same as restricted Upper Mustang; permit rules differ beyond Kagbeni.",
      "Check current restricted-area permit requirements and guide rules with official sources before travel.",
      "Mountain roads can be delayed by landslides, wind, rain or snow; build buffer days into your plan.",
      "Altitude is significant. Ascend gradually and seek medical advice if you have health concerns.",
      "March–May and September–November are generally more settled than monsoon months, but conditions still vary.",
    ],
    bestFor: [
      "Multi-day Mustang road journeys",
      "Photography and mountain landscapes",
      "Cultural visits to lower Mustang villages",
      "Travellers comfortable with mountain roads and altitude",
    ],
    suggestedDuration: "4–7 days",
    routeSlug: "kathmandu-to-muktinath",
    faqs: [
      {
        question: "Can Mustang be visited by private car?",
        answer:
          "Lower Mustang can be reached by road, subject to current road and weather conditions. We confirm the route, overnight stops and suitable vehicle before giving a quotation. Self-drive is not offered; all road vehicles are professionally driven.",
      },
      {
        question: "Do I need a special permit for Upper Mustang?",
        answer:
          "Yes. Travel beyond the lower Mustang checkpoints generally requires a restricted-area permit and a licensed guide arranged through a registered agency. Rules and fees change, so verify current requirements before confirming your trip.",
      },
      {
        question: "How is Mustang connected to Muktinath?",
        answer:
          "Muktinath lies in the Mustang region on the same mountain corridor beyond Jomsom and Kagbeni. We can plan a combined route if your dates and road conditions allow.",
      },
    ],
    seoTitle: "Private Car to Mustang with Driver",
    seoDescription:
      "Plan a professionally-driven journey to lower Mustang, Jomsom, Marpha and Kagbeni. Get a realistic mountain-road route, permit caveats and written quotation on inquiry.",
  },
  {
    slug: "chitwan",
    name: "Chitwan",
    region: "Bagmati Province",
    summary:
      "A lowland region known for Chitwan National Park, wildlife, rivers and Tharu culture.",
    intro: [
      "Chitwan offers a different side of Nepal: warmer lowlands, riverine forest and the chance to explore Chitwan National Park. Sauraha is a common base for park activities and river experiences.",
      "A private vehicle is useful for reaching Chitwan from Kathmandu or Pokhara and for moving between lodges and activity points. Park activities are arranged separately by the lodges and licensed guides.",
    ],
    image: "/images/chitwan-rapti-river.jpg",
    imageAlt: "The Rapti River in Chitwan National Park",
    imageCaption:
      "Chitwan National Park, Rapti River. Photo: Silu0211, CC BY-SA 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Chitwan National Park",
        text: "Nepal's first national park, known for rhinos, deer, birdlife and carefully managed safari experiences.",
      },
      {
        title: "Rapti River",
        text: "A quiet river setting for walks, sunsets and canoe trips arranged through local operators.",
      },
      {
        title: "Tharu culture",
        text: "Traditional villages and cultural performances around Sauraha add context to the region.",
      },
      {
        title: "Birdwatching",
        text: "The park and surrounding wetlands attract a wide range of species, especially in the cooler months.",
      },
    ],
    travelNotes: [
      "Park permits and safari activities are separate from transport and should be arranged through your lodge or a licensed operator.",
      "Monsoon conditions can affect roads and activity availability.",
      "Insect protection and appropriate clothing are sensible for jungle areas.",
      "Keep enough buffer time for the Kathmandu–Chitwan drive.",
    ],
    bestFor: [
      "Wildlife and nature-focused trips",
      "Families with older children",
      "Combining Kathmandu and Pokhara",
      "Travellers interested in Tharu culture",
    ],
    suggestedDuration: "2–4 days",
    routeSlug: "kathmandu-to-chitwan",
    faqs: [
      {
        question: "Can I go from Kathmandu to Chitwan by private car?",
        answer:
          "Yes, this can be arranged subject to availability. The drive takes several hours, so we plan a realistic departure and confirm the vehicle based on your passenger and luggage count.",
      },
      {
        question: "Are safaris included in the car rental?",
        answer:
          "No. Park activities, guides and permits are separate. Your lodge or a licensed local operator can help arrange them.",
      },
      {
        question: "Is Chitwan suitable for a short stop?",
        answer:
          "Two nights is a common starting point, but the right duration depends on your interests and travel time. We can help fit transport around your lodge's schedule.",
      },
    ],
    seoTitle: "Private Car to Chitwan National Park",
    seoDescription:
      "Arrange a private professionally-driven car to Chitwan from Kathmandu or Pokhara. Travel to Sauraha and Chitwan National Park with a written quotation and confirmed plan.",
  },
  {
    slug: "lumbini",
    name: "Lumbini",
    region: "Lumbini Province",
    summary:
      "The birthplace of the Buddha and a UNESCO World Heritage Site, with a peaceful monastic zone.",
    intro: [
      "Lumbini is one of Nepal's most significant heritage destinations. The sacred garden, Maya Devi Temple and surrounding monastic zone attract pilgrims and travellers from around the world.",
      "It is a long road journey from Kathmandu, often combined with Chitwan. A private car allows you to plan rest stops and move between the site's different areas, which are spread out and best explored with time.",
    ],
    image: "/images/lumbini-maya-devi.jpg",
    imageAlt: "Maya Devi Temple in Lumbini",
    imageCaption:
      "Maya Devi Temple, Lumbini. Photo: Rangan Datta Wiki, CC BY-SA 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Maya Devi Temple",
        text: "The sacred heart of Lumbini, marking the traditional birthplace of the Buddha.",
      },
      {
        title: "Monastic zone",
        text: "Monasteries built by different countries and traditions, spread across a calm, walkable area.",
      },
      {
        title: "Ashoka Pillar",
        text: "An important historical marker within the sacred garden.",
      },
      {
        title: "Peace Pagoda",
        text: "A landmark stupa that adds to the contemplative atmosphere of the site.",
      },
    ],
    travelNotes: [
      "The road journey from Kathmandu is long; an overnight stop can make it more comfortable.",
      "The site is spread out and can be hot, so plan shade, water and rest breaks.",
      "Religious sites may have specific dress and behaviour expectations.",
      "Check current opening arrangements and guide availability before you travel.",
    ],
    bestFor: [
      "Pilgrimage and heritage travel",
      "Slow-paced cultural itineraries",
      "Combining with Chitwan",
      "Travellers interested in Buddhist history",
    ],
    suggestedDuration: "2–3 days",
    routeSlug: "kathmandu-to-lumbini",
    faqs: [
      {
        question: "Can I visit Lumbini from Kathmandu by car?",
        answer:
          "Yes, it can be arranged, but it is a long drive. Many travellers break the journey or combine it with Chitwan. Share your dates and we will propose a realistic plan.",
      },
      {
        question: "Do I need a guide in Lumbini?",
        answer:
          "A guide is not mandatory, but a local guide can add context to the site. We can discuss transport and timing; guiding is arranged separately with a qualified provider.",
      },
      {
        question: "Is Lumbini a good family destination?",
        answer:
          "It can be, especially for families interested in history and culture. The site is spread out, so plan for walking, heat and rest breaks.",
      },
    ],
    seoTitle: "Private Car to Lumbini from Kathmandu",
    seoDescription:
      "Arrange a private car with a driver to Lumbini, the birthplace of the Buddha. Plan a comfortable road journey from Kathmandu or Chitwan with Majestic Rentals.",
  },
  {
    slug: "everest-region",
    name: "Everest Region",
    region: "Khumbu / Sagarmatha",
    summary:
      "The high Himalayan Khumbu valley, known for Sagarmatha National Park, Namche Bazaar and close views of Everest and Ama Dablam.",
    intro: [
      "The Everest region, also called the Khumbu, is centred on Sagarmatha National Park and the villages of Namche Bazaar, Tengboche, Pheriche and Gokyo. It is one of Nepal's most iconic mountain landscapes, with trekking routes and dramatic views of Everest, Ama Dablam and neighbouring peaks.",
      "Access works differently from most road destinations in Nepal. Travellers normally fly from Kathmandu to Lukla (weather-dependent) and continue on foot, with national park permits and a licensed trekking guide. Our role is the Kathmandu road transport around your trip; flights, trekking permits, guides and lodge bookings are arranged separately with qualified providers.",
    ],
    image: "/images/everest-pheriche.webp",
    imageAlt: "The Khumbu valley near Pheriche in Sagarmatha National Park",
    imageCaption:
      "Khumbu valley above Pheriche, Sagarmatha National Park. Photo: Faj2323, CC BY-SA 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Namche Bazaar",
        text: "The main Sherpa trading town and a common acclimatisation stop on the route into the higher Khumbu.",
      },
      {
        title: "Sagarmatha National Park",
        text: "A UNESCO World Heritage Site protecting high Himalayan valleys, forests, glaciers and mountain wildlife.",
      },
      {
        title: "Tengboche and Ama Dablam",
        text: "A well-known monastery village with memorable views of Ama Dablam when skies are clear.",
      },
      {
        title: "Pheriche and the upper valleys",
        text: "The route toward Everest Base Camp and Gokyo passes high alpine settlements and glacial valleys.",
      },
    ],
    travelNotes: [
      "Lukla flights are highly weather-sensitive and can be delayed or cancelled; keep buffer days before international departures.",
      "Sagarmatha National Park entry permits, TIMS where applicable and a licensed trekking guide are required for trekking; rules should be checked before travel.",
      "Altitude rises quickly in the Khumbu. Acclimatisation, fitness and travel insurance with high-altitude evacuation cover are important.",
      "We do not arrange trekking, guides, flights or accommodation as part of car rental; those are arranged separately.",
      "March–May and September–November are the most common trekking windows, with weather still variable.",
    ],
    bestFor: [
      "Travellers flying to Lukla for a Khumbu trek",
      "Kathmandu airport and hotel transfers before or after a trek",
      "Photography and high-Himalayan scenery",
      "Visitors combining a trek with private Kathmandu Valley transport",
    ],
    suggestedDuration: "10–14 days for a trek, plus Kathmandu transfers",
    faqs: [
      {
        question: "Can you drive from Kathmandu to the Everest Base Camp?",
        answer:
          "No. Standard road access does not reach Everest Base Camp. Most travellers fly to Lukla and trek from there, subject to weather, permits and guide requirements. We provide professional road transport in Kathmandu and on connecting road routes.",
      },
      {
        question: "Do you arrange Everest trekking packages?",
        answer:
          "Not as part of our car rental service. We can arrange private Kathmandu transfers around your trek, while trekking permits, guides, flights and lodges should be confirmed with a licensed trekking operator.",
      },
      {
        question: "Is a helicopter option available for the Everest region?",
        answer:
          "We handle charter inquiries on a case-by-case basis. Send your dates, group size and preferred route, and we will tell you honestly what can be arranged and provide a written quotation.",
      },
    ],
    seoTitle: "Everest Region Transfers & Kathmandu Car Rental",
    seoDescription:
      "Arrange professional Kathmandu road transfers around your Everest region trip. Practical guidance on Lukla access, permits and why the Khumbu requires separate flight and trekking arrangements.",
  },
  {
    slug: "manang",
    name: "Manang",
    region: "Annapurna / Gandaki",
    summary:
      "A high mountain valley on the Annapurna Circuit, reached by a demanding road from Besisahar and surrounded by dramatic peaks.",
    intro: [
      "Manang sits in the rain-shadow valley of the Marsyangdi River, surrounded by the Annapurna and Gangapurna ranges. It is known for its village settlements, monasteries, apple orchards and as an acclimatisation stop on the Annapurna Circuit.",
      "The mountain road from Besisahar through Chame to Manang is a long, bumpy journey. Vehicle choice, departure timing and road updates matter, and landslides or seasonal weather can interrupt travel. We confirm what is practical for your dates before committing to a plan.",
    ],
    image: "/images/manang-valley.webp",
    imageAlt: "Aerial view of the Manang valley and surrounding Himalayan peaks",
    imageCaption:
      "Manang Valley. Photo: Samir.giri, CC BY-SA 3.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Manang village",
        text: "A high-altitude settlement with traditional houses, monasteries and a relaxed acclimatisation atmosphere.",
      },
      {
        title: "Gangapurna and the Annapurna massif",
        text: "Close mountain views that change through the day; clear visibility depends on weather.",
      },
      {
        title: "Marsyangdi valley",
        text: "The river valley that shapes the road and trekking route into the high mountains.",
      },
      {
        title: "Tilicho and Thorong La access",
        text: "Popular side trips and high passes for trekkers, reached on foot with appropriate permits and guides.",
      },
    ],
    travelNotes: [
      "The Besisahar–Manang mountain road can be rough and slow; travel times are estimates, not guarantees.",
      "Monsoon landslides and winter snow can close or delay mountain roads; check current conditions before departure.",
      "Manang is at high altitude; plan acclimatisation and consult a doctor if you have health concerns.",
      "Trekking beyond the road, including Tilicho Lake and Thorong La, requires permits and a licensed guide and is separate from transport.",
      "March–May and September–November are generally the more practical travel windows.",
    ],
    bestFor: [
      "Multi-day Annapurna region road journeys",
      "Travellers acclimatising before higher trekking",
      "Mountain photography and village visits",
      "Guests comfortable with long, rough mountain roads",
    ],
    suggestedDuration: "3–5 days including approach and return",
    faqs: [
      {
        question: "Can a car reach Manang?",
        answer:
          "Road access to Manang exists via Besisahar and Chame, but it is a mountain road that can be rough and is subject to landslides and weather. We confirm vehicle suitability and current road practicality for your travel dates.",
      },
      {
        question: "Is Manang suitable for a day trip from Pokhara?",
        answer:
          "No. The distance and road conditions make it a multi-day journey. Plan overnight stops and allow flexibility for delays.",
      },
      {
        question: "Are permits needed for Manang?",
        answer:
          "Permit requirements depend on your exact route and activities. Trekking beyond the road typically requires national park or conservation area permits and TIMS where applicable. Check current official rules before travelling.",
      },
    ],
    seoTitle: "Private Car to Manang with Driver",
    seoDescription:
      "Request a professionally-driven mountain journey toward Manang with realistic road, altitude and permit guidance. Availability and vehicle suitability confirmed on inquiry.",
  },
  {
    slug: "kalinchowk",
    name: "Kalinchowk",
    region: "Dolakha",
    summary:
      "A high hill shrine in Dolakha known for the Kalinchowk Bhagwati temple, winter snow and wide Himalayan views.",
    intro: [
      "Kalinchowk sits high above Kuri village in Dolakha district. The Kalinchowk Bhagwati Shrine draws pilgrims year-round, while winter visitors also come for the chance of snow and views toward the Gaurishankar and Jugal Himal ranges.",
      "The road journey from the Kathmandu Valley reaches Kuri, after which visitors commonly use the cable car or walk up to the shrine. Cable car operation, road access and snow conditions all depend on weather and maintenance, so we plan the trip with flexibility.",
    ],
    image: "/images/kalinchowk-view.webp",
    imageAlt: "Mountain view from Kalinchowk in Dolakha, Nepal",
    imageCaption:
      "View from Kalinchok mountain, Dolakha. Photo: Shreejan786, CC BY-SA 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Kalinchowk Bhagwati Shrine",
        text: "A well-known hilltop shrine reached from Kuri by cable car or on foot, subject to operating conditions.",
      },
      {
        title: "Kuri village",
        text: "The usual road endpoint and base for the ascent, with guesthouses and winter-season activity.",
      },
      {
        title: "Himalayan views",
        text: "Wide views across the Jugal and Rolwaling ranges on clear days; visibility is never guaranteed.",
      },
      {
        title: "Winter snow",
        text: "Snow can be part of the experience in the colder months, but conditions vary and roads can be affected.",
      },
    ],
    travelNotes: [
      "Confirm cable car operation and road status before travelling, especially in winter and monsoon.",
      "The final ascent involves altitude and, if walking, steep steps; dress for cold and changeable weather.",
      "Weekends, festivals and holiday periods can be crowded and affect traffic and queuing.",
      "Overnight stays are often cold, so check heating and accommodation conditions in advance.",
      "Snowfall and mountain views depend on weather and cannot be promised.",
    ],
    bestFor: [
      "Pilgrimage visits near Kathmandu",
      "Short winter mountain getaways",
      "Families planning a slow two-day trip",
      "Travellers combining Dolakha with Charikot",
    ],
    suggestedDuration: "1–2 days",
    faqs: [
      {
        question: "Can we reach Kalinchowk by private car?",
        answer:
          "A private vehicle can take you from Kathmandu to the Kuri area, subject to road conditions. The final leg up to the shrine is by cable car or on foot, not by car. We confirm the plan for your dates before quoting.",
      },
      {
        question: "Is the Kalinchowk cable car always operating?",
        answer:
          "No. Operation can be affected by weather, snow, maintenance or crowds. Check the current status before setting out, and allow time for queues.",
      },
      {
        question: "Can Kalinchowk be done as a day trip?",
        answer:
          "It is possible with an early start, but it is a long day in the mountains and winter weather can change plans. An overnight stay in Kuri is usually more comfortable.",
      },
    ],
    seoTitle: "Private Car to Kalinchowk from Kathmandu",
    seoDescription:
      "Arrange a professionally-driven trip from Kathmandu to Kuri for Kalinchowk Bhagwati, with practical caveats on the cable car, winter roads and mountain weather.",
  },
  {
    slug: "langtang-valley",
    name: "Langtang Valley",
    region: "Rasuwa / Langtang National Park",
    summary:
      "A glacier-carved Himalayan valley north of Kathmandu, known for Langtang village, Kyanjin Gompa and mountain trekking.",
    intro: [
      "Langtang Valley lies inside Langtang National Park, close to the Kathmandu Valley yet dramatically alpine. The trekking route follows the Langtang Khola past villages, forests and rhododendron hillsides toward Kyanjin Gompa and its surrounding glaciers and peaks.",
      "Road transport reaches the Syabrubesi area, the usual trailhead. From there the valley is explored on foot with the required park permits and a licensed guide. We arrange private, professionally-driven transport to and from the trailhead and confirm road conditions before departure.",
    ],
    image: "/images/langtang-kyanjin.webp",
    imageAlt: "Mountain landscape around Kyanjin Valley in Langtang National Park",
    imageCaption:
      "Kyanjin Valley, Langtang National Park. Photo: pnepalensis, CC BY-SA 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Langtang National Park",
        text: "Protected Himalayan landscapes close to Kathmandu, with forests, alpine meadows and snow-covered peaks.",
      },
      {
        title: "Kyanjin Gompa",
        text: "A high valley settlement and typical turning point for the classic Langtang Valley trek.",
      },
      {
        title: "Langtang village",
        text: "A village on the valley route with a long history of rebuilding and resilience.",
      },
      {
        title: "Glacier and peak views",
        text: "Views of Langtang Lirung and surrounding ridges; visibility depends on weather and season.",
      },
    ],
    travelNotes: [
      "The road to Syabrubesi can be affected by landslides, monsoon rain and maintenance; check current conditions before travel.",
      "Trekking inside Langtang National Park requires permits and a licensed guide; these are arranged separately from transport.",
      "The region has been affected by past earthquakes and landslides, so follow current local advice and trail updates.",
      "Altitude increases steadily on the trek; allow time to acclimatise and carry appropriate insurance.",
      "March–May and September–November are generally the more settled seasons.",
    ],
    bestFor: [
      "Trailhead transfers for Langtang Valley treks",
      "Travellers wanting a Himalayan trek close to Kathmandu",
      "Nature and mountain photography",
      "Guests combining a trek with private Kathmandu transport",
    ],
    suggestedDuration: "5–8 days including the trek, plus road transfers",
    faqs: [
      {
        question: "Can we drive into Langtang Valley?",
        answer:
          "No. Vehicles generally stop near Syabrubesi, and the valley itself is explored on foot. We provide private, professionally-driven road transfers to and from the trailhead, subject to road conditions.",
      },
      {
        question: "Do you arrange Langtang trekking permits and guides?",
        answer:
          "No. Permits, guides, lodges and trekking arrangements should be confirmed with a licensed trekking operator. We handle the road transport around your itinerary.",
      },
      {
        question: "How long is the drive from Kathmandu to Syabrubesi?",
        answer:
          "It is a mountain road journey that can take most of a day and is vulnerable to delays. We confirm a realistic departure time and route for your travel date.",
      },
    ],
    seoTitle: "Langtang Valley Trailhead Transfers with Driver",
    seoDescription:
      "Arrange private road transport from Kathmandu to the Langtang Valley trailhead, with practical notes on permits, road conditions and why the valley itself is trekked on foot.",
  },
  {
    slug: "muktinath",
    name: "Muktinath",
    region: "Mustang",
    summary:
      "A high-altitude pilgrimage site in Mustang, reached through dramatic mountain scenery and changing road conditions.",
    intro: [
      "Muktinath is a sacred site for Hindus and Buddhists, set in the dry, high landscape of Mustang. The journey is as memorable as the destination, passing through river valleys, apple orchards and mountain villages.",
      "Road conditions and altitude make planning important. We discuss the route, season, overnight stops and vehicle suitability before confirming a trip. This is not a destination to rush.",
    ],
    image: "/images/muktinath-temple.jpg",
    imageAlt: "Muktinath Temple in Mustang, Nepal",
    imageCaption:
      "Muktinath Temple, Mustang. Photo: Nepal Trek Adventures, CC BY 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Muktinath Temple",
        text: "A revered pilgrimage site with the famous 108 water spouts and a mountain setting.",
      },
      {
        title: "Jomsom and Kagbeni",
        text: "Windy valley settlements that make natural stops on the route, with distinct Mustang character.",
      },
      {
        title: "Marpha",
        text: "A village known for apple orchards and a compact, whitewashed streetscape.",
      },
      {
        title: "Mountain scenery",
        text: "Views of the Annapurna and Dhaulagiri ranges, subject to weather and visibility.",
      },
    ],
    travelNotes: [
      "Altitude can affect some travellers. Plan a gradual journey and allow time to acclimatise.",
      "Road and weather conditions can change quickly; flexibility is essential.",
      "Check current permit requirements for your nationality and route before travelling.",
      "The best route and season depend on your starting point and available time.",
    ],
    bestFor: [
      "Pilgrimage travel",
      "Travellers comfortable with long mountain drives",
      "Photography and mountain scenery",
      "Multi-day itineraries through Mustang",
    ],
    suggestedDuration: "4–6 days",
    routeSlug: "kathmandu-to-muktinath",
    faqs: [
      {
        question: "Can I reach Muktinath by private car?",
        answer:
          "It can be reached by road, subject to weather and road conditions. The trip is long and usually involves overnight stops. Share your dates and we will advise on a realistic plan.",
      },
      {
        question: "Do I need a permit for Muktinath?",
        answer:
          "Permit requirements depend on your nationality and the exact route. Check current rules with the relevant authorities before travelling; we can point you to the official sources.",
      },
      {
        question: "Is altitude sickness a risk?",
        answer:
          "Muktinath sits at high altitude. Some travellers feel the effects, so take the ascent gradually and seek medical advice if you have concerns. Travel insurance is strongly recommended.",
      },
    ],
    seoTitle: "Muktinath by Private Car: Destination Guide",
    seoDescription:
      "Plan a private professionally-driven journey to Muktinath with Majestic Rentals. Discuss route, season, overnight stops and vehicle suitability on inquiry.",
  },
  {
    slug: "nagarkot",
    name: "Nagarkot",
    region: "Bhaktapur / Kathmandu Valley",
    summary:
      "A quiet hill station east of Kathmandu, popular for sunrise views, fresh air and an easy mountain-view escape.",
    intro: [
      "Nagarkot is a hilltop settlement about an hour's drive from the Kathmandu Valley, known for sunrise views across the Himalayan range when the weather is clear. It is a simple way to add open air and a slower night to a city itinerary without a long road journey.",
      "The drive winds up from the valley floor, so traffic and road conditions still matter. A private car gives you flexibility for an early sunrise departure or a relaxed midday arrival, and pairs naturally with Bhaktapur or Changunarayan.",
    ],
    image: "/images/nagarkot-sunrise.webp",
    imageAlt: "Sunrise over the Himalayan foothills at Nagarkot, Nepal",
    imageCaption:
      "Sunrise at Nagarkot. Photo: NSaad (WMF), CC BY-SA 4.0, via Wikimedia Commons.",
    highlights: [
      {
        title: "Sunrise viewpoints",
        text: "The main reason many travellers visit, offering wide views toward the eastern Himalayas on clear mornings.",
      },
      {
        title: "Hill-station walks",
        text: "Gentle paths and viewpoints around the ridge, with cooler air than the Kathmandu Valley floor.",
      },
      {
        title: "Bhaktapur on the way",
        text: "The historic city of Bhaktapur sits close to the route and fits well into the same day.",
      },
      {
        title: "Changunarayan",
        text: "An ancient temple area near the foothills that can be combined with a Nagarkot trip.",
      },
    ],
    travelNotes: [
      "Sunrise and mountain views depend entirely on weather, cloud cover and seasonal haze.",
      "Mornings can be cold, especially in winter; pack warm layers for sunrise.",
      "Traffic leaving Kathmandu can be heavy on weekends and holidays.",
      "Road conditions on the hill approach should be checked during monsoon and winter.",
    ],
    bestFor: [
      "Short escapes from Kathmandu",
      "Couples and families wanting a relaxed night out of the city",
      "Sunrise photography when weather allows",
      "Combining with Bhaktapur heritage visits",
    ],
    suggestedDuration: "1–2 days",
    faqs: [
      {
        question: "How far is Nagarkot from Kathmandu?",
        answer:
          "Nagarkot is a short hill drive east of Kathmandu, but the exact travel time depends on city traffic and the approach road. We confirm timing for your date and departure point.",
      },
      {
        question: "Can we combine Nagarkot and Bhaktapur in one day?",
        answer:
          "Yes. Bhaktapur fits naturally on the route, and we can plan a day trip with both or suggest an overnight stay in Nagarkot for sunrise.",
      },
      {
        question: "Are mountain views guaranteed?",
        answer:
          "No. Nagarkot is known for its panoramic position, but cloud, haze and rain can obscure the peaks. We plan the timing realistically rather than promising a view.",
      },
    ],
    seoTitle: "Private Car to Nagarkot from Kathmandu",
    seoDescription:
      "Book a professionally-driven car to Nagarkot for a sunrise hill escape near Kathmandu, optionally combined with Bhaktapur. Timing and availability confirmed on inquiry.",
  },
];

export const destinations: Destination[] = [...destinationEntries].sort(
  (a, b) => a.name.localeCompare(b.name),
);

export function getDestination(slug: string) {
  return destinations.find((destination) => destination.slug === slug);
}
