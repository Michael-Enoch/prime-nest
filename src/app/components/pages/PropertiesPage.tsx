import { useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, MessageCircle, SlidersHorizontal, X } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate, useParams } from "react-router";
import { PropertyCard } from "../PropertyCard";
import { PRICE_RANGES } from "../../data/inspectionOptions";
import type { CatalogCategory, PropertyFilters, PropertySortOption } from "../../data/types";
import {
  CATALOG_CATEGORIES,
  DEFAULT_FILTERS,
  SORT_OPTIONS,
  categoryFromParam,
  categoryToSlug,
  getLocations,
  getPropertyPage,
  getPropertyTypes,
  getStatuses,
} from "../../services/propertyService";
import { WA } from "../../config";

const PROPERTY_PAGE_SIZE = 12;
type PaginationItem = number | `ellipsis-${number}`;

function getPaginationItems(currentPage: number, pageCount: number): PaginationItem[] {
  if (pageCount <= 7) {
    return Array.from({ length: pageCount }, (_, index) => index + 1);
  }

  const pages = new Set([1, pageCount, currentPage - 1, currentPage, currentPage + 1]);
  const sortedPages = [...pages]
    .filter((page) => page >= 1 && page <= pageCount)
    .sort((a, b) => a - b);

  return sortedPages.flatMap((page, index): PaginationItem[] => {
    const previous = sortedPages[index - 1];
    if (previous && page - previous > 1) return [`ellipsis-${page}`, page];
    return [page];
  });
}

function PropertyGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div key={index} className="space-y-3 bg-white border border-[#E1E6EA] p-3">
          <div className="aspect-[4/3] bg-[#E9EEF2] animate-pulse" />
          <div className="h-3 w-2/5 bg-[#E1E6EA] animate-pulse" />
          <div className="h-5 w-4/5 bg-[#E1E6EA] animate-pulse" />
          <div className="h-4 w-1/2 bg-[#E1E6EA] animate-pulse" />
        </div>
      ))}
    </div>
  );
}

export function PropertiesPage() {
  const { category: urlCategory } = useParams<{ category?: string }>();
  const navigate = useNavigate();
  const [filters, setFilters] = useState<PropertyFilters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<PropertySortOption>("featured");
  const [page, setPage] = useState(1);
  const propertyGridRef = useRef<HTMLDivElement>(null);

  const activeCategory: CatalogCategory = urlCategory ? categoryFromParam(urlCategory) ?? "All" : "All";
  const invalidCategory = Boolean(urlCategory && !categoryFromParam(urlCategory));

  const handleCategoryChange = (category: CatalogCategory) => {
    if (category === "All") navigate("/properties");
    else navigate(`/properties/${categoryToSlug(category)}`);
  };

  const setFilter = (key: keyof PropertyFilters, value: string) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  const handlePageChange = useCallback((nextPage: number) => {
    setPage(nextPage);
    window.requestAnimationFrame(() => {
      propertyGridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, []);

  useEffect(() => {
    if (invalidCategory) navigate("/properties", { replace: true });
  }, [invalidCategory, navigate]);

  useEffect(() => {
    setPage(1);
  }, [activeCategory, filters, sortBy]);

  const deferredCategory = useDeferredValue(activeCategory);
  const deferredFilters = useDeferredValue(filters);
  const deferredSortBy = useDeferredValue(sortBy);
  const deferredPage = useDeferredValue(page);
  const isCatalogPending =
    deferredCategory !== activeCategory ||
    deferredFilters !== filters ||
    deferredSortBy !== sortBy ||
    deferredPage !== page;

  const catalogPage = useMemo(
    () =>
      getPropertyPage({
        category: deferredCategory,
        filters: deferredFilters,
        sortBy: deferredSortBy,
        page: deferredPage,
        pageSize: PROPERTY_PAGE_SIZE,
      }),
    [deferredCategory, deferredFilters, deferredPage, deferredSortBy]
  );

  const paginationItems = useMemo(
    () => getPaginationItems(catalogPage.page, catalogPage.pageCount),
    [catalogPage.page, catalogPage.pageCount]
  );

  const locations = useMemo(() => getLocations(), []);
  const propertyTypes = useMemo(() => getPropertyTypes(), []);
  const statuses = useMemo(() => getStatuses(), []);
  const hasActiveFilters = JSON.stringify(filters) !== JSON.stringify(DEFAULT_FILTERS);

  return (
    <div className="bg-background min-h-screen pt-16 md:pt-20">
      <div className="bg-[#081823]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-white text-4xl md:text-6xl"
            >
              {activeCategory === "All" ? "Properties & Listings" : `${activeCategory} Properties`}
            </h1>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-white/62 text-sm md:text-base mt-3 max-w-2xl">
              Explore residential estates, land, shortlets, and commercial spaces across Port Harcourt.
            </p>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-[#C6A15B] text-xs uppercase tracking-widest mt-4">
              {catalogPage.total} matching listing{catalogPage.total === 1 ? "" : "s"}
            </p>
          </motion.div>
        </div>

        <div
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center overflow-x-auto scrollbar-hide"
          role="tablist"
          aria-label="Filter by property category"
        >
          {CATALOG_CATEGORIES.map((category) => (
            <button
              key={category}
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => handleCategoryChange(category)}
              className={`whitespace-nowrap px-5 py-3.5 text-xs uppercase tracking-widest border-b-2 transition-all cursor-pointer flex-shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] ${
                activeCategory === category
                  ? "border-[#C6A15B] text-white"
                  : "border-transparent text-white/55 hover:text-white"
              }`}
              style={{ fontFamily: "var(--font-body)" }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="border-b border-border sticky top-16 md:top-20 z-30 backdrop-blur-sm bg-white/96">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
          <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
            <div className="flex items-center gap-2 text-[#0E2436]">
              <SlidersHorizontal size={16} aria-hidden="true" />
              <p style={{ fontFamily: "var(--font-body)", letterSpacing: "0.14em" }} className="text-xs uppercase">
                Filters
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 w-full lg:w-auto">
              <select
                value={filters.location}
                onChange={(event) => setFilter("location", event.target.value)}
                className="border border-border bg-white px-3 py-2.5 text-xs text-foreground min-h-[42px]"
                style={{ fontFamily: "var(--font-body)" }}
                aria-label="Filter by location"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location === "All" ? "Location" : location}
                  </option>
                ))}
              </select>

              <select
                value={filters.propertyType}
                onChange={(event) => setFilter("propertyType", event.target.value)}
                className="border border-border bg-white px-3 py-2.5 text-xs text-foreground min-h-[42px]"
                style={{ fontFamily: "var(--font-body)" }}
                aria-label="Filter by property type"
              >
                {propertyTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === "All" ? "Property Type" : type}
                  </option>
                ))}
              </select>

              <select
                value={filters.priceRange}
                onChange={(event) => setFilter("priceRange", event.target.value)}
                className="border border-border bg-white px-3 py-2.5 text-xs text-foreground min-h-[42px]"
                style={{ fontFamily: "var(--font-body)" }}
                aria-label="Filter by price range"
              >
                {PRICE_RANGES.map((range) => (
                  <option key={range.id} value={range.id}>
                    {range.label}
                  </option>
                ))}
              </select>

              <select
                value={filters.status}
                onChange={(event) => setFilter("status", event.target.value)}
                className="border border-border bg-white px-3 py-2.5 text-xs text-foreground min-h-[42px]"
                style={{ fontFamily: "var(--font-body)" }}
                aria-label="Filter by allocation status"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status === "All" ? "Status" : status}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(event) => setSortBy(event.target.value as PropertySortOption)}
                className="border border-border bg-white px-3 py-2.5 text-xs text-foreground min-h-[42px]"
                style={{ fontFamily: "var(--font-body)" }}
                aria-label="Sort properties"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground">
              {catalogPage.total} result{catalogPage.total === 1 ? "" : "s"} shown
              {activeCategory !== "All" && (
                <button
                  onClick={() => handleCategoryChange("All")}
                  aria-label="Clear category filter"
                  className="ml-2 inline-flex items-center gap-1 text-[#9B7739] hover:text-foreground transition-colors cursor-pointer"
                >
                  <X size={10} aria-hidden="true" /> Clear category
                </button>
              )}
            </p>
            <div className="flex gap-2">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-xs text-[#9B7739] hover:text-foreground transition-colors cursor-pointer min-h-[36px]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <X size={12} aria-hidden="true" /> Clear Filters
                </button>
              )}
              <a
                href={activeCategory === "Commercial" ? WA.commercial() : WA.general()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors min-h-[36px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MessageCircle size={13} aria-hidden="true" /> Ask for help
              </a>
            </div>
          </div>
        </div>
      </div>

      <div ref={propertyGridRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {isCatalogPending ? (
          <PropertyGridSkeleton />
        ) : catalogPage.total === 0 ? (
          <div className="text-center py-24 space-y-4 border border-dashed border-[#D6DEE5] bg-white">
            <p style={{ fontFamily: "var(--font-display)" }} className="text-2xl text-[#0E2436]">
              No listings match these filters
            </p>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-muted-foreground">
              Clear filters or request a custom property enquiry through WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button
                onClick={() => {
                  clearFilters();
                  handleCategoryChange("All");
                }}
                className="bg-[#0E2436] text-white text-xs uppercase tracking-widest px-6 py-3 cursor-pointer hover:bg-[#C6A15B] transition-colors min-h-[44px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Clear Filters
              </button>
              <a
                href={WA.general()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white text-xs uppercase tracking-widest px-6 py-3 hover:bg-[#1ebe57] transition-colors min-h-[44px] inline-flex items-center justify-center gap-2"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MessageCircle size={14} aria-hidden="true" /> WhatsApp Enquiry
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {catalogPage.items.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={(slug) => navigate(`/property/${slug}`)}
              />
            ))}
          </div>
        )}

        {!isCatalogPending && catalogPage.pageCount > 1 && (
          <nav className="mt-10 flex flex-col items-center gap-3" aria-label="Property pagination">
            <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground">
              Page {catalogPage.page} of {catalogPage.pageCount}
            </p>
            <div className="flex items-center justify-center gap-1.5">
              <button
                onClick={() => handlePageChange(catalogPage.page - 1)}
                disabled={catalogPage.page <= 1}
                aria-label="Previous properties page"
                className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:border-foreground hover:text-foreground disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>
              {paginationItems.map((item) =>
                typeof item === "number" ? (
                  <button
                    key={item}
                    onClick={() => handlePageChange(item)}
                    aria-current={catalogPage.page === item ? "page" : undefined}
                    className={`min-w-10 h-10 px-3 border text-xs transition-colors cursor-pointer ${
                      catalogPage.page === item
                        ? "border-[#0E2436] bg-[#0E2436] text-white"
                        : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
                    }`}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item}
                  </button>
                ) : (
                  <span key={item} className="w-7 text-center text-muted-foreground" aria-hidden="true">
                    ...
                  </span>
                )
              )}
              <button
                onClick={() => handlePageChange(catalogPage.page + 1)}
                disabled={catalogPage.page >= catalogPage.pageCount}
                aria-label="Next properties page"
                className="w-10 h-10 border border-border flex items-center justify-center text-muted-foreground hover:border-foreground hover:text-foreground disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          </nav>
        )}
      </div>
    </div>
  );
}
