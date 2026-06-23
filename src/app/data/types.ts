export const PROPERTY_CATEGORIES = ["Residential", "Land", "Shortlets", "Commercial"] as const;

export type PropertyCategory = (typeof PROPERTY_CATEGORIES)[number];
export type CatalogCategory = "All" | PropertyCategory;
export type AllocationStatus = "Available" | "Fast Selling" | "Sold Out" | "Request Quote";
export type PropertySortOption = "featured" | "price_asc" | "price_desc" | "newest" | "location";

export interface MediaAsset {
  src: string;
  alt: string;
}

export interface PaymentPlanItem {
  label: string;
  value: string;
  note?: string;
}

export interface LayoutSpec {
  label: string;
  value: string;
}

export interface PropertyVideo {
  title: string;
  description: string;
  thumbnail: MediaAsset;
  url?: string;
  isPlaceholder?: boolean;
}

export interface PropertyFAQ {
  question: string;
  answer: string;
}

export interface PropertyListing {
  id: number;
  slug: string;
  title: string;
  category: PropertyCategory;
  propertyType: string;
  location: string;
  price: number | null;
  formattedPrice: string;
  status: AllocationStatus;
  allocationStatus: AllocationStatus;
  badge: string;
  description: string;
  overview: string;
  features: string[];
  amenities: string[];
  documentation: string[];
  paymentPlan: PaymentPlanItem[];
  paymentInfo: string;
  layoutSpecs: LayoutSpec[];
  landmarks: string[];
  faqs: PropertyFAQ[];
  image: string;
  hoverImage?: string;
  gallery: MediaAsset[];
  videos: PropertyVideo[];
  brochureUrl?: string;
  alt: string;
  isFeatured?: boolean;
  isNew?: boolean;
  isFastSelling?: boolean;
  isHotDeal?: boolean;
}

export interface PropertyFilters {
  location: string;
  propertyType: string;
  priceRange: string;
  status: string;
}

export interface InspectionRequestPayload {
  propertyTitle: string;
  propertyLocation: string;
  inspectionType: string;
  preferredDate: string;
  preferredTime: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
}

export interface InspectionListItem {
  property: PropertyListing;
}
