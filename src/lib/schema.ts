import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { googleReviewsProfile } from "@/data/testimonials";
import { absoluteUrl } from "@/lib/seo";

type Crumb = {
  name: string;
  path: string;
};

export function organizationSchema() {
  const contactPoint: Record<string, unknown> = {
    "@type": "ContactPoint",
    contactType: "customer service",
    areaServed: "NP",
    availableLanguage: ["en", "ne"],
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  };

  const hasContact = Boolean(siteConfig.contact.phone || siteConfig.contact.email);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    description: siteConfig.description,
    image: `${siteConfig.url}/images/og-default.jpg`,
    areaServed: [
      { "@type": "City", name: "Kathmandu" },
      { "@type": "Country", name: "Nepal" },
    ],
    knowsLanguage: ["en", "ne"],
    ...(hasContact ? { contactPoint } : {}),
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.contact.address
        ? { streetAddress: siteConfig.contact.address }
        : {}),
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati Province",
      addressCountry: "NP",
    },
    logo: {
      "@type": "ImageObject",
      url: `${siteConfig.url}/images/main-logo.png`,
    },
    sameAs: [
      ...siteConfig.social.map((item) => item.href),
      ...(siteConfig.contact.mapsUrl ? [siteConfig.contact.mapsUrl] : []),
    ],
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  };
}

export function localBusinessSchema() {
  const contactPoint: Record<string, unknown> = {
    "@type": "ContactPoint",
    contactType: "customer service",
    areaServed: "NP",
    availableLanguage: ["en", "ne"],
    ...(siteConfig.contact.phone ? { telephone: siteConfig.contact.phone } : {}),
    ...(siteConfig.contact.email ? { email: siteConfig.contact.email } : {}),
  };

  const roadServices = services.filter((service) => service.icon !== "helicopter");

  return {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    url: siteConfig.url,
    description: siteConfig.description,
    image: `${siteConfig.url}/images/og-default.jpg`,
    telephone: siteConfig.contact.phone || undefined,
    email: siteConfig.contact.email || undefined,
    address: {
      "@type": "PostalAddress",
      ...(siteConfig.contact.address
        ? { streetAddress: siteConfig.contact.address }
        : {}),
      addressLocality: "Kathmandu",
      addressRegion: "Bagmati Province",
      addressCountry: "NP",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 27.674717976845958,
      longitude: 85.31286440908632,
    },
    areaServed: [
      { "@type": "City", name: "Kathmandu" },
      { "@type": "City", name: "Pokhara" },
      { "@type": "City", name: "Chitwan" },
      { "@type": "City", name: "Lumbini" },
      { "@type": "Country", name: "Nepal" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Car rental and private transport services in Kathmandu and Nepal",
      itemListElement: roadServices.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: service.name,
          description: service.summary,
          url: absoluteUrl(`/services/${service.slug}`),
          provider: { "@id": `${siteConfig.url}/#organization` },
          areaServed: {
            "@type": "Country",
            name: "Nepal",
          },
        },
      })),
    },
    knowsLanguage: ["en", "ne"],
    ...(siteConfig.contact.mapsUrl ? { hasMap: siteConfig.contact.mapsUrl } : {}),
    priceRange: "$$",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: googleReviewsProfile.rating.toFixed(1),
      bestRating: "5",
      worstRating: "1",
      ratingCount: googleReviewsProfile.count,
      reviewCount: googleReviewsProfile.count,
      url: googleReviewsProfile.url,
    },
    sameAs: [
      ...siteConfig.social.map((item) => item.href),
      ...(siteConfig.contact.mapsUrl ? [siteConfig.contact.mapsUrl] : []),
    ],
    ...(siteConfig.contact.phone || siteConfig.contact.email
      ? { contactPoint: [contactPoint] }
      : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en",
  };
}

export function breadcrumbSchema(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  priceAmount,
  priceCurrency = "USD",
  priceNote,
}: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
  priceAmount?: string;
  priceCurrency?: string;
  priceNote?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    serviceType: serviceType ?? name,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: [
      { "@type": "City", name: "Kathmandu" },
      { "@type": "Country", name: "Nepal" },
    ],
    ...(priceAmount
      ? {
          offers: {
            "@type": "Offer",
            price: priceAmount,
            priceCurrency,
            url: absoluteUrl(path),
            ...(priceNote ? { description: priceNote } : {}),
          },
        }
      : {}),
  };
}

export function articleSchema({
  title,
  description,
  path,
  image,
  publishedAt,
  updatedAt,
  author,
}: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl(image),
    datePublished: publishedAt,
    dateModified: updatedAt,
    author: {
      "@type": "Organization",
      name: author,
      url: siteConfig.url,
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en",
  };
}

export function touristDestinationSchema({
  name,
  description,
  path,
  region,
}: {
  name: string;
  description: string;
  path: string;
  region?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name,
    description,
    url: absoluteUrl(path),
    ...(region
      ? {
          address: {
            "@type": "PostalAddress",
            addressRegion: region,
            addressCountry: "NP",
          },
        }
      : {}),
    containedInPlace: {
      "@type": "Country",
      name: "Nepal",
    },
  };
}

export function touristTripSchema({
  name,
  description,
  path,
  itinerary,
  startingPriceNpr,
}: {
  name: string;
  description: string;
  path: string;
  itinerary?: { title: string; text: string }[];
  startingPriceNpr?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name,
    description,
    url: absoluteUrl(path),
    touristType: "Leisure and business travellers",
    provider: { "@id": `${siteConfig.url}/#organization` },
    ...(startingPriceNpr
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "NPR",
            price: startingPriceNpr,
            url: absoluteUrl(path),
            description:
              "Indicative starting transport rate. Final quotation confirmed in writing.",
          },
        }
      : {}),
    ...(itinerary?.length
      ? {
          itinerary: {
            "@type": "ItemList",
            itemListElement: itinerary.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.title,
              description: item.text,
            })),
          },
        }
      : {}),
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function howToSchema({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: { title: string; text: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    url: siteConfig.url,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.title,
      text: step.text,
    })),
  };
}
