export type Testimonial = {
  name: string;
  location?: string;
  quote: string;
  date: string;
  rating: number;
  source?: string;
  sourceUrl?: string;
};

/**
 * VERIFIED REVIEWS ONLY.
 *
 * Do not add invented names, quotes, ratings or dates. Every entry below is a
 * public 5-star review copied verbatim from Majestic Rentals' official Google
 * Business Profile (https://share.google/JD1NWPVo8eccFhNhk). Review texts were
 * checked on 24 December 2026; profile review count was updated to 43 per owner
 * update. The newest review below was added on 31 December 2026 from an
 * owner-provided screenshot of the Google Business Profile.
 */
export const googleReviewsProfile = {
  rating: 5.0,
  count: 43,
  url: "https://share.google/JD1NWPVo8eccFhNhk",
} as const;

const googleSource = googleReviewsProfile.url;

export const testimonials: Testimonial[] = [
  {
    name: "Vishal Vishwakarma",
    quote:
      "Excellent car rental service with well-maintained vehicles, affordable and reasonable pricing, and professional service. Highly recommended for a smooth and hassle-free experience!",
    date: "31 mins ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    // Displayed English translation of the original Nepali review (Google "Translated by Google").
    name: "Samir Pokhrel",
    quote:
      "One of the best car rental experiences I've ever had. Everything from the prompt customer service to the pick-up and drop-off process was beyond expectations. The car was as clean as new and very comfortable for long trips. Great value for money and the team is very reliable.",
    date: "15 hours ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Sujan Neupane",
    quote:
      "My name is Sujan Neupane, and I had a wonderful experience with Majestic Car Rental during my trip to Kathmandu, Pokhara, and Chitwan. The entire journey was comfortable, enjoyable, and well-organized. The vehicle was clean, spacious, and well-maintained, while the driver was friendly, professional, and knowledgeable about the destinations. From exploring Kathmandu’s cultural heritage to enjoying Pokhara’s beautiful lakes and mountains and experiencing Chitwan’s incredible wildlife, every moment was memorable. Their punctuality, excellent customer service, and reliable transportation made my Nepal journey stress-free. I highly recommend Majestic Car Rental to anyone looking for safe, comfortable, and professional transportation services in Nepal.",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Bishal Banjara",
    quote:
      "Excellent car rental service! The vehicle was clean, comfortable, and well-maintained. The driver was professional, friendly, and punctual. The entire journey was smooth, safe, and enjoyable. Great customer service and reasonable prices.\n\nHighly recommended to anyone looking for a reliable and comfortable car rental service in Nepal. Will definitely book again!\n\nThank you, Majestic Car Rental! 🚘❤️",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Devi bhakta jaishi",
    quote:
      "Very reliable rental service. Everything was well managed, and the journey was comfortable. Will definitely use them again!",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Sudip Bhandari",
    quote:
      "Great Service!! I have used their service for travelling ti Chitwan and Pokhara from Kathmandu. Very comfortable vehicle and professional driver .And the price was worth it.\nI will continue to use their service anytime I need.",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Suraj Koirala",
    quote:
      "One of the best car rental services in Kathmandu, Nepal. Highly recommended!",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Bikash Raj Giri",
    quote:
      "The experience and comfort that matters.\nI had an amazing experience with Majestic Car Rentals. To start with, I had to travel to Pokhara on urgent basis. I contacted Majestic Team. They were so keenly listening to my urgency and acted so prompt. The car was new and driver was very friendly. I was on Pokhara on time. Thank you so much. Highly recommended.",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Bhupen Oli",
    quote:
      "Very satisfied with their service. Definitely one of the best rentals in Nepal.",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Md Aslam",
    quote:
      "professional team . they make sure to meet ur needs and help u in best possible way for u to have smooth times on road",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Aalok Subedi",
    quote: "Great hospitality, comfortable cars, and professional service.",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "rupesh kafle",
    quote:
      "Had a wonderful experience with Majestic Rentals. Great Service, well-maintained vehicles, and a very friendly team.",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Sagar Parajuli",
    quote:
      "I hired a car and it was really great here. I would recommend people to rent from here as the owner is very friendly.",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Nas Rajlawat",
    quote: "Amazing car rental! Lovely people.",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Regan Baral",
    quote: "Varieties of car options, competitive price. Loved the service.",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Kailash Khatiwada",
    quote:
      "Professional service. Give it a try for your travel needs and experience it for yourself .",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Sandesh Baral",
    quote:
      "We got Nami Vigo on our booking. Car was luxurious and also price was cheaper than other travel agents. Highly recommend.",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Hk",
    quote:
      "If you are looking for car rentals in Kathmandu, Majestic Rentals is a great choice.",
    date: "A week ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Binod Khadka",
    quote:
      "Very nice service. On time and excellent appearance of Car. Excellent decoration!",
    date: "3 weeks ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Anuj Kandel",
    quote: "One of the reliable rental service of town",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Unnat Thapa",
    quote: "Very reliable and good service.",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
  {
    name: "Raj Kumar Dhital",
    quote: "Professional service. Recommended.",
    date: "A month ago",
    rating: 5,
    source: "Google",
    sourceUrl: googleSource,
  },
];

export const reviewsNote =
  "The reviews shown here come from our official Google Business Profile and are reproduced as published, without edits to their meaning. We do not publish invented names, quotes, ratings or dates.";
