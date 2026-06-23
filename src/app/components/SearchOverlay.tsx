import { useEffect, useRef, useState } from "react";
import { ArrowRight, MapPin, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import type { PropertyListing } from "../data/types";
import { getFeaturedProperties, searchProperties } from "../services/propertyService";
import { handleImageError, imageUrl } from "../lib/images";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const QUICK_FILTERS = ["Residential", "Land", "Shortlets", "Commercial", "New Listings"] as const;

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results: PropertyListing[] = query.trim().length < 1 ? [] : searchProperties(query);
  const featured = getFeaturedProperties(4);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose, open]);

  const handleSelect = (slug: string) => {
    navigate(`/property/${slug}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-[60] bg-[#0E2436]/50 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Search properties"
            className="fixed top-0 left-0 right-0 z-[70] bg-white shadow-xl"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
              <div className="flex items-center gap-3 h-16 md:h-20 border-b border-border">
                <Search size={20} className="text-muted-foreground flex-shrink-0" aria-hidden="true" />
                <label htmlFor="search-input" className="sr-only">
                  Search PrimeNest Realty properties
                </label>
                <input
                  id="search-input"
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search properties, locations, land, shortlets..."
                  className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground text-lg"
                  style={{ fontFamily: "var(--font-body)" }}
                  autoComplete="off"
                />
                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer p-2 min-w-[36px] min-h-[36px] flex items-center justify-center"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  aria-label="Close search"
                  className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer p-2 ml-1 min-w-[44px] min-h-[44px] flex items-center justify-center"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className="max-w-4xl mx-auto px-4 sm:px-6 py-4 max-h-[70vh] overflow-y-auto"
              role="region"
              aria-live="polite"
              aria-label="Search results"
            >
              {query.trim().length >= 1 ? (
                results.length > 0 ? (
                  <div>
                    <p
                      style={{ fontFamily: "var(--font-body)", letterSpacing: "0.18em" }}
                      className="text-xs text-muted-foreground uppercase mb-4"
                    >
                      {results.length} result{results.length !== 1 ? "s" : ""} for "{query}"
                    </p>
                    <ul className="space-y-1">
                      {results.map((property) => (
                        <li key={property.id}>
                          <button
                            onClick={() => handleSelect(property.slug)}
                            className="w-full flex items-center gap-4 p-3 hover:bg-[#F3F5F7] transition-colors group cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                          >
                            <div className="w-16 h-16 flex-shrink-0 overflow-hidden bg-[#E9EEF2]">
                              <img
                                src={imageUrl(property.image, "w=160&h=160&fit=crop&auto=format")}
                                alt={property.alt}
                                className="w-full h-full object-cover"
                                loading="lazy"
                                decoding="async"
                                onError={handleImageError}
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p style={{ fontFamily: "var(--font-body)" }} className="text-[10px] text-muted-foreground uppercase tracking-widest">
                                {property.category} - {property.propertyType}
                              </p>
                              <p style={{ fontFamily: "var(--font-display)" }} className="text-foreground text-base truncate">
                                {property.title}
                              </p>
                              <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-muted-foreground flex items-center gap-1">
                                <MapPin size={12} aria-hidden="true" /> {property.location}
                              </p>
                            </div>
                            <ArrowRight size={16} className="text-muted-foreground group-hover:text-foreground transition-colors flex-shrink-0" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="py-12 text-center">
                    <p style={{ fontFamily: "var(--font-display)" }} className="text-xl text-foreground mb-2">
                      No properties for "{query}"
                    </p>
                    <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-muted-foreground">
                      Try "Residential", "Land", "Shortlets", "Commercial", or a Port Harcourt location.
                    </p>
                  </div>
                )
              ) : (
                <div>
                  <p style={{ fontFamily: "var(--font-body)", letterSpacing: "0.18em" }} className="text-xs text-muted-foreground uppercase mb-4">
                    Featured Searches
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {featured.map((property) => (
                      <button
                        key={property.id}
                        onClick={() => handleSelect(property.slug)}
                        className="group text-left cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                        aria-label={`View ${property.title}`}
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-[#E9EEF2] mb-2">
                          <img
                            src={imageUrl(property.image, "w=320&h=240&fit=crop&auto=format")}
                            alt={property.alt}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                            decoding="async"
                            onError={handleImageError}
                          />
                        </div>
                        <p style={{ fontFamily: "var(--font-display)" }} className="text-foreground text-sm truncate">
                          {property.title}
                        </p>
                        <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-xs">
                          {property.formattedPrice}
                        </p>
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-border">
                    <p style={{ fontFamily: "var(--font-body)", letterSpacing: "0.18em" }} className="text-xs text-muted-foreground uppercase mb-3">
                      Browse by property type
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_FILTERS.map((item) => (
                        <button
                          key={item}
                          onClick={() => setQuery(item)}
                          className="text-xs px-3 py-1.5 border border-border text-muted-foreground hover:border-foreground hover:text-foreground transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] min-h-[36px]"
                          style={{ fontFamily: "var(--font-body)", letterSpacing: "0.08em" }}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
