export type PropertyPurpose = "BUY" | "RENT";
export type PropertyType = "APARTMENT" | "VILLA" | "PLOT" | "OFFICE";

export type LatLng = { lat: number; lng: number };

export type Property = {
  id: string;
  title: string;
  tagline: string;
  purpose: PropertyPurpose;
  type: PropertyType;

  price: number; // numeric for range calculations
  priceLabel: string; // display label e.g. "₹2.4 Cr" or "₹38k / mo"

  city: string;
  locality: string;
  addressLine: string;

  beds?: number;
  baths?: number;
  areaSqFt?: number;

  images: string[];
  coverImage: string;

  coordinates: LatLng;

  highlights: string[]; // short bullets for list row
  amenities: string[];

  postedDaysAgo: number;
  verified: boolean;
};
