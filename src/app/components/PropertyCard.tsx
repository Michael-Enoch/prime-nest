import { memo } from "react";
import { CalendarCheck, Heart, MapPin } from "lucide-react";
import { motion } from "motion/react";
import { WA } from "../config";
import { useProperties } from "../context/PropertyContext";
import type { PropertyListing } from "../data/types";
import { handleImageError, imageUrl } from "../lib/images";

interface PropertyCardProps {
  property: PropertyListing;
  onViewDetails: (slug: string) => void;
}

function PropertyCardComponent({ property, onViewDetails }: PropertyCardProps) {
  const { toggleSavedProperty, isSaved } = useProperties();
  const saved = isSaved(property.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group bg-white border border-[#E1E6EA] shadow-[0_14px_40px_rgba(14,36,54,0.06)]"
    >
      <div className="relative overflow-hidden bg-[#E9EEF2] aspect-[4/3]">
        <button
          type="button"
          onClick={() => onViewDetails(property.slug)}
          className="absolute inset-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
          aria-label={`View details for ${property.title}`}
        >
          <img
            src={imageUrl(property.image, "w=700&h=525&fit=crop&auto=format")}
            alt={property.alt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="eager"
            decoding="async"
            onError={handleImageError}
          />
        </button>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
          <span
            className="bg-[#0E2436] text-white text-[10px] px-2.5 py-1 uppercase tracking-widest"
            style={{ fontFamily: "var(--font-body)" }}
          >
            {property.badge}
          </span>
          <span
            className={`text-[10px] px-2.5 py-1 uppercase tracking-widest ${
              property.allocationStatus === "Fast Selling"
                ? "bg-[#C6A15B] text-white"
                : property.allocationStatus === "Request Quote"
                ? "bg-white text-[#0E2436]"
                : "bg-white/90 text-[#0E2436]"
            }`}
            style={{ fontFamily: "var(--font-body)" }}
          >
            {property.allocationStatus}
          </span>
        </div>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            toggleSavedProperty(property);
          }}
          className="absolute top-3 right-3 w-10 h-10 bg-white/88 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-white cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
          aria-label={saved ? `Remove ${property.title} from saved properties` : `Save ${property.title}`}
        >
          <Heart
            size={16}
            className={saved ? "fill-[#C6A15B] text-[#C6A15B]" : "text-[#0E2436]"}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="p-4 space-y-3">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <MapPin size={13} aria-hidden="true" />
            <p
              style={{ fontFamily: "var(--font-body)" }}
              className="text-[11px] uppercase tracking-widest truncate"
            >
              {property.location}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onViewDetails(property.slug)}
            className="block text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
          >
            <h3
              style={{ fontFamily: "var(--font-display)" }}
              className="text-[#0E2436] text-lg leading-snug line-clamp-2 group-hover:text-[#9B7739] transition-colors"
            >
              {property.title}
            </h3>
          </button>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground">
              {property.propertyType}
            </p>
            <p style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-xl">
              {property.formattedPrice}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          <button
            type="button"
            onClick={() => onViewDetails(property.slug)}
            className="border border-[#D6DEE5] text-[#0E2436] text-xs uppercase tracking-wide leading-tight px-2 py-2 hover:border-[#C6A15B] hover:text-[#9B7739] transition-colors cursor-pointer min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            View Details
          </button>
          <a
            href={WA.requestInspection(property)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#0E2436] text-white text-xs uppercase tracking-wide leading-tight px-2 py-2 hover:bg-[#C6A15B] transition-colors min-h-[44px] flex items-center justify-center gap-1.5"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <CalendarCheck size={13} aria-hidden="true" /> Inspect
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export const PropertyCard = memo(PropertyCardComponent);
