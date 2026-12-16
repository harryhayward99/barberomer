export const business = {
  name: "Barber Omer",
  established: 2015,
  phoneDisplay: "07305 421210",
  phoneTel: "+447305421210",
  email: process.env.BUSINESS_EMAIL || "hello@barberomer.co.uk",
  address: {
    line1: "40 Common Lane",
    city: "Kenilworth",
    postcode: "CV8 2EQ",
    country: "United Kingdom",
  },
  /** Places people travel from. The shop itself is only in Kenilworth. */
  nearbyAreas: [
    "Leamington Spa",
    "Warwick",
    "Coventry",
    "Balsall Common",
    "Cubbington",
    "Stoneleigh",
    "Leek Wootton",
    "Burton Green",
    "Hatton",
    "Whitnash",
  ],
  bookingUrl: "https://api.leadconnectorhq.com/booking/barber-omer-kenilworth",
  instagram: "https://www.instagram.com/turkishhairmaster/",
  instagramHandle: "@turkishhairmaster",
  googleMapsQuery: "Barber Omer, 40 Common Lane, Kenilworth CV8 2EQ",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Barber%20Omer%2040%20Common%20Lane%20Kenilworth%20CV8%202EQ",
  googleWriteReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJhznHA6vKcEgRE5aF_NdggCU",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=40%20Common%20Lane%2C%20Kenilworth%20CV8%202EQ",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=40%20Common%20Lane%2C%20Kenilworth%20CV8%202EQ&z=16&output=embed",
  amenities: [
    "Parking available",
    "Card payments accepted",
    "Wheelchair accessible",
    "Child friendly",
    "Wi-Fi available",
  ],
  rating: 4.9,
  /** Public Google listing total; copy uses a soft floor for five-star wording. */
  googleReviewCount: 124,
  timezone: "Europe/London",
} as const;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://barberomer.co.uk";

export function formatAddress(separator = "\n") {
  const { line1, city, postcode } = business.address;
  return [line1, city, postcode].join(separator);
}

export function telHref() {
  return `tel:${business.phoneTel}`;
}
