import { PRICE_RANGES } from "../data/inspectionOptions";
import { properties } from "../data/properties";
import {
  PROPERTY_CATEGORIES,
  CatalogCategory,
  PropertyCategory,
  PropertyFilters,
  PropertyListing,
  PropertySortOption,
} from "../data/types";

export const CATALOG_CATEGORIES: readonly CatalogCategory[] = ["All", ...PROPERTY_CATEGORIES];

export const DEFAULT_FILTERS: PropertyFilters = {
  location: "All",
  propertyType: "All",
  priceRange: "all",
  status: "All",
};

export const CATEGORY_SLUGS: Record<PropertyCategory, string> = {
  Residential: "residential",
  Land: "land",
  Shortlets: "shortlets",
  Commercial: "commercial",
};

export const SORT_OPTIONS: readonly { label: string; value: PropertySortOption }[] = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
  { label: "Newest", value: "newest" },
  { label: "Location", value: "location" },
];

export interface PropertyPageOptions {
  category: CatalogCategory;
  filters: PropertyFilters;
  sortBy: PropertySortOption;
  page: number;
  pageSize: number;
}

export interface PropertyPageResult {
  items: PropertyListing[];
  total: number;
  page: number;
  pageSize: number;
  pageCount: number;
}

export function isPropertyCategory(value: unknown): value is PropertyCategory {
  return typeof value === "string" && PROPERTY_CATEGORIES.includes(value as PropertyCategory);
}

export function isCatalogCategory(value: unknown): value is CatalogCategory {
  return value === "All" || isPropertyCategory(value);
}

export function categoryToSlug(category: PropertyCategory): string {
  return CATEGORY_SLUGS[category];
}

export function categoryFromParam(value: unknown): PropertyCategory | null {
  if (typeof value !== "string" || !value.trim()) return null;
  const normalized = decodeURIComponent(value).trim().toLowerCase();
  return (
    PROPERTY_CATEGORIES.find(
      (category) =>
        category.toLowerCase() === normalized || CATEGORY_SLUGS[category] === normalized
    ) ?? null
  );
}

export function listProperties(): PropertyListing[] {
  return properties;
}

export function getPropertyBySlug(slug: string | undefined): PropertyListing | undefined {
  if (!slug) return undefined;
  return properties.find((property) => property.slug === slug);
}

export function getPropertyById(id: number): PropertyListing | undefined {
  return properties.find((property) => property.id === id);
}

export function getPropertyBySlugOrId(value: string | undefined): PropertyListing | undefined {
  if (!value) return undefined;
  const bySlug = getPropertyBySlug(value);
  if (bySlug) return bySlug;
  const id = Number(value);
  return Number.isInteger(id) ? getPropertyById(id) : undefined;
}

export function getPropertiesByCategory(category: CatalogCategory): PropertyListing[] {
  if (category === "All") return properties;
  return properties.filter((property) => property.category === category);
}

export function getFeaturedProperties(limit?: number): PropertyListing[] {
  const items = properties.filter((property) => property.isFeatured);
  return typeof limit === "number" ? items.slice(0, limit) : items;
}

export function getSimilarProperties(property: PropertyListing, limit = 4): PropertyListing[] {
  return properties
    .filter((candidate) => candidate.id !== property.id && candidate.category === property.category)
    .slice(0, limit);
}

export function getLocations(): string[] {
  return ["All", ...Array.from(new Set(properties.map((property) => property.location))).sort()];
}

export function getPropertyTypes(): string[] {
  return ["All", ...Array.from(new Set(properties.map((property) => property.propertyType))).sort()];
}

export function getStatuses(): string[] {
  return ["All", ...Array.from(new Set(properties.map((property) => property.allocationStatus))).sort()];
}

function matchesPriceRange(property: PropertyListing, rangeId: string): boolean {
  if (rangeId === "all") return true;
  if (rangeId === "request-quote") return property.price === null;
  const range = PRICE_RANGES.find((item) => item.id === rangeId);
  if (!range || property.price === null) return false;
  if (range.min !== null && property.price < range.min) return false;
  if (range.max !== null && property.price > range.max) return false;
  return true;
}

function matchesFilters(property: PropertyListing, filters: PropertyFilters): boolean {
  if (filters.location !== "All" && property.location !== filters.location) return false;
  if (filters.propertyType !== "All" && property.propertyType !== filters.propertyType) return false;
  if (filters.status !== "All" && property.allocationStatus !== filters.status) return false;
  if (!matchesPriceRange(property, filters.priceRange)) return false;
  return true;
}

function comparePrice(a: PropertyListing, b: PropertyListing, direction: "asc" | "desc") {
  if (a.price === null && b.price === null) return a.title.localeCompare(b.title);
  if (a.price === null) return 1;
  if (b.price === null) return -1;
  return direction === "asc" ? a.price - b.price : b.price - a.price;
}

function sortProperties(items: PropertyListing[], sortBy: PropertySortOption) {
  return [...items].sort((a, b) => {
    if (sortBy === "price_asc") return comparePrice(a, b, "asc");
    if (sortBy === "price_desc") return comparePrice(a, b, "desc");
    if (sortBy === "newest") return b.id - a.id;
    if (sortBy === "location") return a.location.localeCompare(b.location) || a.title.localeCompare(b.title);

    const aScore = Number(Boolean(a.isFeatured)) + Number(Boolean(a.isHotDeal)) + Number(Boolean(a.isFastSelling));
    const bScore = Number(Boolean(b.isFeatured)) + Number(Boolean(b.isHotDeal)) + Number(Boolean(b.isFastSelling));
    return bScore - aScore || b.id - a.id;
  });
}

export function getPropertyPage({
  category,
  filters,
  sortBy,
  page,
  pageSize,
}: PropertyPageOptions): PropertyPageResult {
  const safePageSize = Number.isInteger(pageSize) && pageSize > 0 ? pageSize : 12;
  const filtered = getPropertiesByCategory(category).filter((property) =>
    matchesFilters(property, filters)
  );
  const sorted = sortProperties(filtered, sortBy);
  const total = sorted.length;
  const pageCount = Math.ceil(total / safePageSize);
  const safePage =
    pageCount > 0 && Number.isInteger(page)
      ? Math.min(Math.max(page, 1), pageCount)
      : 1;
  const start = (safePage - 1) * safePageSize;

  return {
    items: sorted.slice(start, start + safePageSize),
    total,
    page: safePage,
    pageSize: safePageSize,
    pageCount,
  };
}

export function searchProperties(query: string): PropertyListing[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return [];
  if (normalized === "new listing" || normalized === "new listings") {
    return properties.filter((property) => property.isNew);
  }

  return properties.filter((property) =>
    [
      property.title,
      property.category,
      property.propertyType,
      property.location,
      property.badge,
      property.description,
    ].some((value) => value.toLowerCase().includes(normalized))
  );
}
