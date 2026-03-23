const schemaData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://elitelimo.com/#business",
      name: "Elite Limo",
      description: "Premium limousine and chauffeur service for airport transfers, corporate events, and special occasions.",
      url: "https://elitelimo.com",
      telephone: "+15551234567",
      email: "bookings@elitelimo.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "123 Luxury Lane",
        addressLocality: "New York",
        addressRegion: "NY",
        postalCode: "10001",
        addressCountry: "US",
      },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        opens: "00:00",
        closes: "23:59",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.9",
        reviewCount: "500",
        bestRating: "5",
      },
    },
    {
      "@type": "Service",
      name: "Airport Transfer Service",
      provider: { "@id": "https://elitelimo.com/#business" },
      description: "Seamless luxury airport pickups and drop-offs with flight tracking and meet-and-greet service.",
      areaServed: { "@type": "City", name: "New York" },
    },
    {
      "@type": "Service",
      name: "Corporate Chauffeur Service",
      provider: { "@id": "https://elitelimo.com/#business" },
      description: "Professional door-to-door chauffeur service for executives and corporate clients.",
    },
    {
      "@type": "Offer",
      name: "Airport Transfer Special — 15% Off Round Trips",
      description: "Book a round-trip airport transfer and save 15% with complimentary meet-and-greet.",
      offeredBy: { "@id": "https://elitelimo.com/#business" },
    },
  ],
};

const SchemaMarkup = () => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
  />
);

export default SchemaMarkup;
