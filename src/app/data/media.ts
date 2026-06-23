import type { MediaAsset, PropertyCategory } from "./types";

export interface PropertyPillar {
  key: PropertyCategory;
  title: string;
  sub: string;
  cta: string;
  image: MediaAsset;
}

export interface ShowcaseSlide {
  image: MediaAsset;
  label: string;
  sub: string;
}

export interface MediaReel {
  id: number;
  thumbnail: MediaAsset;
  caption: string;
  duration: string;
  tag: PropertyCategory;
}

export const HOME_MEDIA = {
  hero: {
    src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    alt: "Premium residential property exterior for PrimeNest Realty",
  },
  inspectionFeature: {
    src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3",
    alt: "Modern property interior prepared for an inspection request",
  },
  diasporaTeaser: {
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    alt: "Professional real estate advisory setting for diaspora buyers",
  },
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      alt: "PrimeNest Realty residential exterior placeholder",
    },
    {
      src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
      alt: "PrimeNest Realty estate home placeholder",
    },
    {
      src: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154",
      alt: "PrimeNest Realty land and development placeholder",
    },
    {
      src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
      alt: "PrimeNest Realty commercial property placeholder",
    },
    {
      src: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf",
      alt: "PrimeNest Realty shortlet interior placeholder",
    },
    {
      src: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b",
      alt: "PrimeNest Realty premium home placeholder",
    },
  ],
} as const;

export const ABOUT_MEDIA = {
  hero: {
    src: "https://images.unsplash.com/photo-1600585154526-990dced4db0d",
    alt: "PrimeNest Realty investment guide property exterior",
  },
  advisor: {
    src: "https://images.unsplash.com/photo-1560518883-ce09059eeffa",
    alt: "Property advisor discussing inspection details with a buyer",
  },
  lifestyle: [
    {
      src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
      alt: "Residential estate inspection placeholder",
    },
    {
      src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
      alt: "Commercial office inspection placeholder",
    },
    {
      src: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf",
      alt: "Shortlet apartment inspection placeholder",
    },
    {
      src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3",
      alt: "Property interior walkthrough placeholder",
    },
  ],
} as const;

export const PROPERTY_PILLARS: readonly PropertyPillar[] = [
  {
    key: "Residential",
    title: "Residential Estates",
    sub: "Family homes, terraces, duplexes, and apartment investments",
    cta: "Browse Residential",
    image: {
      src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      alt: "Residential estate property category",
    },
  },
  {
    key: "Land",
    title: "Land & Investment",
    sub: "Estate plots and strategic land opportunities",
    cta: "Browse Land",
    image: {
      src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      alt: "Land and investment property category",
    },
  },
  {
    key: "Shortlets",
    title: "Shortlets",
    sub: "Furnished stays for business, leisure, and city visits",
    cta: "Browse Shortlets",
    image: {
      src: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf",
      alt: "Shortlet apartment category",
    },
  },
  {
    key: "Commercial",
    title: "Commercial Properties",
    sub: "Offices, retail units, and business spaces",
    cta: "Browse Commercial",
    image: {
      src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
      alt: "Commercial office property category",
    },
  },
] as const;

export const SHOWCASE_SLIDES: readonly ShowcaseSlide[] = [
  {
    image: {
      src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
      alt: "Residential estate showcase for PrimeNest Realty",
    },
    label: "Residential Estates",
    sub: "Homes with clear inspection support",
  },
  {
    image: {
      src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      alt: "Land investment showcase for PrimeNest Realty",
    },
    label: "Land & Investment",
    sub: "Estate plots and documentation guidance",
  },
  {
    image: {
      src: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf",
      alt: "Shortlet media showcase for PrimeNest Realty",
    },
    label: "Shortlets",
    sub: "Availability and video tour requests",
  },
  {
    image: {
      src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
      alt: "Commercial property showcase for PrimeNest Realty",
    },
    label: "Commercial Spaces",
    sub: "Office and retail enquiries",
  },
] as const;

export const REELS: readonly MediaReel[] = [
  {
    id: 1,
    thumbnail: {
      src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3",
      alt: "Greenfield Luxury Estate video tour placeholder",
    },
    caption: "Greenfield Luxury Estate video tour placeholder",
    duration: "0:48",
    tag: "Residential",
  },
  {
    id: 2,
    thumbnail: {
      src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef",
      alt: "Prime Estate Land site inspection placeholder",
    },
    caption: "Prime Estate Land site inspection placeholder",
    duration: "1:12",
    tag: "Land",
  },
  {
    id: 3,
    thumbnail: {
      src: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf",
      alt: "Nova Shortlet Apartment media placeholder",
    },
    caption: "Nova Shortlet Apartment video request placeholder",
    duration: "0:32",
    tag: "Shortlets",
  },
  {
    id: 4,
    thumbnail: {
      src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
      alt: "Metro Plaza Office Space media placeholder",
    },
    caption: "Metro Plaza Office Space walkthrough placeholder",
    duration: "0:55",
    tag: "Commercial",
  },
  {
    id: 5,
    thumbnail: {
      src: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde",
      alt: "Orchid Court Residences media placeholder",
    },
    caption: "Orchid Court Residences inspection highlight",
    duration: "0:44",
    tag: "Residential",
  },
  {
    id: 6,
    thumbnail: {
      src: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154",
      alt: "Sapphire Gardens Phase 2 media placeholder",
    },
    caption: "Sapphire Gardens Phase 2 location preview",
    duration: "1:04",
    tag: "Land",
  },
] as const;
