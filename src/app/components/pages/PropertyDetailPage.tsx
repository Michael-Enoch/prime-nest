import { useMemo, useState } from "react";
import {
  CalendarCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  FileText,
  Heart,
  MapPin,
  MessageCircle,
  Play,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLocation, useNavigate, useParams } from "react-router";
import type { ReactNode } from "react";
import { InspectionRequestForm } from "../InspectionRequestForm";
import { PropertyCard } from "../PropertyCard";
import { WA } from "../../config";
import { useProperties } from "../../context/PropertyContext";
import {
  categoryToSlug,
  getPropertyBySlugOrId,
  getSimilarProperties,
} from "../../services/propertyService";
import { handleImageError, imageUrl } from "../../lib/images";

export function PropertyDetailPage() {
  const params = useParams<{ slug?: string; id?: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const {
    addToInspectionList,
    toggleSavedProperty,
    isSaved,
    isInInspectionList,
  } = useProperties();

  const routeParts = location.pathname.split("/").filter(Boolean);
  const routeValue = params.slug ?? params.id ?? routeParts[routeParts.length - 1];
  const property = getPropertyBySlugOrId(routeValue);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  const related = useMemo(() => (property ? getSimilarProperties(property, 4) : []), [property]);

  if (!property) {
    return (
      <div className="bg-background min-h-screen pt-16 md:pt-20">
        <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
          <p
            style={{ fontFamily: "var(--font-body)", letterSpacing: "0.22em" }}
            className="text-[#9B7739] text-xs uppercase"
          >
            Property Not Found
          </p>
          <h1 style={{ fontFamily: "var(--font-display)" }} className="text-foreground text-3xl md:text-5xl">
            This listing is not available
          </h1>
          <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm leading-relaxed">
            The property link may be outdated, or the listing may have been removed from the current demo catalogue.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <button
              onClick={() => navigate("/properties")}
              className="bg-[#0E2436] text-white text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-[#C6A15B] transition-colors cursor-pointer min-h-[48px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              View Properties
            </button>
            <button
              onClick={() => navigate("/")}
              className="border border-border text-foreground text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#C6A15B] hover:text-[#9B7739] transition-colors cursor-pointer min-h-[48px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const saved = isSaved(property.id);
  const inInspectionList = isInInspectionList(property.id);
  const images = property.gallery.length > 0 ? property.gallery : [{ src: property.image, alt: property.alt }];

  const handleAddToInspectionList = () => {
    addToInspectionList(property);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <div className="bg-background min-h-screen pt-16 md:pt-20">
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
        <ol className="flex items-center gap-2 text-xs text-muted-foreground" style={{ fontFamily: "var(--font-body)" }}>
          <li>
            <button onClick={() => navigate("/")} className="hover:text-foreground cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]">
              Home
            </button>
          </li>
          <li aria-hidden="true"><ChevronRight size={12} /></li>
          <li>
            <button
              onClick={() => navigate(`/properties/${categoryToSlug(property.category)}`)}
              className="hover:text-foreground cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
            >
              {property.category}
            </button>
          </li>
          <li aria-hidden="true"><ChevronRight size={12} /></li>
          <li className="text-foreground truncate max-w-[180px]" aria-current="page">
            {property.title}
          </li>
        </ol>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 md:gap-14">
          <div className="space-y-2">
            <div className="relative overflow-hidden bg-[#E9EEF2] aspect-[4/3]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  src={imageUrl(images[activeImg].src, "w=1100&h=825&fit=crop&auto=format")}
                  alt={images[activeImg].alt}
                  className="w-full h-full object-cover"
                  loading="eager"
                  decoding="async"
                  onError={handleImageError}
                />
              </AnimatePresence>

              <div className="absolute top-4 left-4 flex gap-2 flex-wrap">
                <span
                  className="bg-[#0E2436] text-white text-[10px] px-2.5 py-1 uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {property.badge}
                </span>
                <span
                  className="bg-white/90 text-[#0E2436] text-[10px] px-2.5 py-1 uppercase tracking-widest"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {property.allocationStatus}
                </span>
              </div>

              <button
                onClick={() => setActiveImg((current) => (current - 1 + images.length) % images.length)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/85 flex items-center justify-center hover:bg-white transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                onClick={() => setActiveImg((current) => (current + 1) % images.length)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/85 flex items-center justify-center hover:bg-white transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Property image thumbnails">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  role="tab"
                  aria-selected={activeImg === index}
                  aria-label={`View property image ${index + 1}`}
                  onClick={() => setActiveImg(index)}
                  className={`aspect-[4/3] overflow-hidden bg-[#E9EEF2] cursor-pointer transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] ${
                    activeImg === index ? "ring-1 ring-[#0E2436]" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  <img
                    src={imageUrl(image.src, "w=360&h=270&fit=crop&auto=format")}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                    onError={handleImageError}
                  />
                </button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:sticky lg:top-28 self-start"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin size={15} aria-hidden="true" />
                <span style={{ fontFamily: "var(--font-body)" }} className="text-xs uppercase tracking-widest">
                  {property.location}
                </span>
              </div>
              <h1 style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl leading-tight">
                {property.title}
              </h1>
              <div className="flex flex-wrap items-center gap-2">
                {[property.propertyType, property.status, property.category].map((item) => (
                  <span
                    key={item}
                    className="border border-[#D6DEE5] text-muted-foreground text-[10px] px-2.5 py-1 uppercase tracking-widest"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-y border-border py-5">
              <p style={{ fontFamily: "var(--font-body)" }} className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                Price
              </p>
              <p style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-4xl">
                {property.formattedPrice}
              </p>
            </div>

            <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm md:text-base leading-relaxed">
              {property.description}
            </p>

            <div className="grid grid-cols-2 gap-2">
              {property.layoutSpecs.slice(0, 4).map((spec) => (
                <div key={spec.label} className="bg-white border border-[#D6DEE5] p-3">
                  <p style={{ fontFamily: "var(--font-body)" }} className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {spec.label}
                  </p>
                  <p style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-lg">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 pt-1">
              <a
                href={WA.requestInspection(property)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#25D366] text-white flex items-center justify-center gap-2.5 py-4 text-sm uppercase tracking-widest hover:bg-[#1ebe57] transition-colors min-h-[52px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MessageCircle size={17} aria-hidden="true" />
                Request Inspection on WhatsApp
              </a>
              <button
                onClick={handleAddToInspectionList}
                className={`w-full flex items-center justify-center gap-2 py-3.5 text-sm uppercase tracking-widest transition-all cursor-pointer border min-h-[52px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] ${
                  added || inInspectionList
                    ? "border-[#C6A15B] bg-[#C6A15B] text-white"
                    : "border-[#0E2436] bg-transparent text-[#0E2436] hover:bg-[#0E2436] hover:text-white"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
                aria-label="Add property to inspection list"
              >
                {added || inInspectionList ? <><Check size={16} aria-hidden="true" /> Added to Inspection List</> : <><Plus size={16} aria-hidden="true" /> Add to Inspection List</>}
              </button>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={WA.brochure(property)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-[#D6DEE5] text-muted-foreground text-xs uppercase tracking-widest flex items-center justify-center gap-2 py-3 hover:border-[#C6A15B] hover:text-[#9B7739] transition-colors min-h-[44px]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <FileText size={14} aria-hidden="true" /> Request Brochure
                </a>
                <button
                  onClick={() => toggleSavedProperty(property)}
                  aria-label={saved ? `Remove ${property.title} from saved properties` : `Save ${property.title}`}
                  className={`border py-3 text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-all cursor-pointer min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] ${
                    saved
                      ? "border-[#C6A15B] text-[#9B7739]"
                      : "border-[#D6DEE5] text-muted-foreground hover:border-[#0E2436] hover:text-[#0E2436]"
                  }`}
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <Heart size={14} className={saved ? "fill-[#C6A15B]" : ""} aria-hidden="true" />
                  {saved ? "Saved" : "Save"}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <section className="bg-white py-16 md:py-20" aria-label="Property details">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_0.85fr] gap-8 md:gap-12">
          <div className="space-y-10">
            <DetailBlock title="Property Overview">
              <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm md:text-base leading-relaxed">
                {property.overview}
              </p>
            </DetailBlock>

            <DetailBlock title="Key Features">
              <Checklist items={property.features} />
            </DetailBlock>

            <DetailBlock title="Amenities">
              <Checklist items={property.amenities} />
            </DetailBlock>

            <DetailBlock title="Location & Landmarks">
              <Checklist items={property.landmarks} />
            </DetailBlock>

            <DetailBlock title="Video Tour Placeholder">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {property.videos.map((video) => (
                  <a
                    key={video.title}
                    href={WA.videoTour(property)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group border border-[#D6DEE5] bg-[#F8FAFB] hover:border-[#C6A15B] transition-colors"
                  >
                    <div className="relative aspect-video overflow-hidden bg-[#0E2436]">
                      <img
                        src={imageUrl(video.thumbnail.src, "w=560&h=315&fit=crop&auto=format")}
                        alt={video.thumbnail.alt}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                        onError={handleImageError}
                      />
                      <div className="absolute inset-0 bg-[#0E2436]/22 flex items-center justify-center">
                        <span className="w-12 h-12 bg-white/90 text-[#0E2436] flex items-center justify-center">
                          <Play size={17} fill="#0E2436" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <p style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-lg">
                        {video.title}
                      </p>
                      <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm mt-1">
                        {video.description}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </DetailBlock>
          </div>

          <aside className="space-y-6">
            <DetailCard title="Payment Plan Breakdown">
              <div className="space-y-3">
                {property.paymentPlan.map((item) => (
                  <div key={item.label} className="border-b border-[#D6DEE5] pb-3 last:border-b-0">
                    <div className="flex justify-between gap-3">
                      <span style={{ fontFamily: "var(--font-body)" }} className="text-sm text-muted-foreground">
                        {item.label}
                      </span>
                      <span style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-base text-right">
                        {item.value}
                      </span>
                    </div>
                    {item.note && (
                      <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground mt-1">
                        {item.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
              <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground leading-relaxed mt-4">
                {property.paymentInfo}
              </p>
            </DetailCard>

            <DetailCard title="Documentation & Trust">
              <div className="space-y-2">
                {property.documentation.map((document) => (
                  <div key={document} className="flex items-center gap-2 text-[#0E2436]">
                    <ShieldCheck size={15} className="text-[#9B7739]" aria-hidden="true" />
                    <span style={{ fontFamily: "var(--font-body)" }} className="text-sm">
                      {document}
                    </span>
                  </div>
                ))}
              </div>
              <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground leading-relaxed mt-4">
                Demo document labels only. Final legal/documentation verification should be completed by the buyer and appropriate professionals.
              </p>
            </DetailCard>

            <DetailCard title="FAQs">
              <div className="space-y-4">
                {property.faqs.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#D6DEE5] pb-3 last:border-b-0">
                    <summary
                      style={{ fontFamily: "var(--font-body)" }}
                      className="cursor-pointer text-[#0E2436] text-sm list-none flex justify-between gap-3"
                    >
                      {faq.question}
                      <ChevronRight size={14} className="group-open:rotate-90 transition-transform flex-shrink-0" aria-hidden="true" />
                    </summary>
                    <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm leading-relaxed mt-2">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </DetailCard>
          </aside>
        </div>
      </section>

      <section className="bg-[#F3F5F7] py-16 md:py-20" aria-labelledby="inspection-form-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InspectionRequestForm selectedProperty={property} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-white py-16 md:py-20" aria-label="Similar properties">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-2xl md:text-3xl mb-8">
              Similar {property.category} Properties
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {related.map((item) => (
                <PropertyCard
                  key={item.id}
                  property={item}
                  onViewDetails={(slug) => navigate(`/property/${slug}`)}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <div
        className="fixed bottom-0 left-0 right-0 md:hidden z-40 bg-white border-t border-border"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="p-3 grid grid-cols-2 gap-2">
          <button
            onClick={handleAddToInspectionList}
            className={`flex items-center justify-center gap-1.5 py-3 text-xs uppercase tracking-wider transition-colors cursor-pointer min-h-[48px] ${
              added || inInspectionList ? "bg-[#C6A15B] text-white" : "bg-[#0E2436] text-white"
            }`}
            style={{ fontFamily: "var(--font-body)" }}
            aria-label="Add property to inspection list"
          >
            {added || inInspectionList ? <><Check size={13} aria-hidden="true" /> Added</> : <><Plus size={13} aria-hidden="true" /> Add</>}
          </button>
          <a
            href={WA.requestInspection(property)}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white flex items-center justify-center gap-1.5 py-3 text-xs uppercase tracking-wider min-h-[48px]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <MessageCircle size={13} aria-hidden="true" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

function DetailBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section aria-labelledby={`${title.toLowerCase().replace(/\s+/g, "-")}-heading`} className="space-y-4">
      <h2
        id={`${title.toLowerCase().replace(/\s+/g, "-")}-heading`}
        style={{ fontFamily: "var(--font-display)" }}
        className="text-[#0E2436] text-2xl md:text-3xl"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function DetailCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="bg-white border border-[#D6DEE5] p-5 md:p-6">
      <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-xl mb-4">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul style={{ fontFamily: "var(--font-body)" }} className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <Check size={14} className="text-[#9B7739] mt-0.5 flex-shrink-0" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
