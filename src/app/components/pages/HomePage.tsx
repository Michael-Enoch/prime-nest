import { motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  FileText,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Video,
} from "lucide-react";
import { useNavigate } from "react-router";
import { PropertyCard } from "../PropertyCard";
import { LookbookCarousel } from "../LookbookCarousel";
import { VideoReelGrid } from "../VideoReelGrid";
import { BUSINESS, WA } from "../../config";
import { DEMO_STATS } from "../../data/inspectionOptions";
import { HOME_MEDIA, PROPERTY_PILLARS } from "../../data/media";
import { categoryToSlug, getFeaturedProperties } from "../../services/propertyService";
import { handleImageError, imageUrl } from "../../lib/images";

const trustItems = [
  {
    icon: <ShieldCheck size={22} aria-hidden="true" />,
    title: "Verified property details",
    desc: "Clear demo fields for location, availability, features, and buyer-fit information.",
  },
  {
    icon: <MapPin size={22} aria-hidden="true" />,
    title: "Location clarity",
    desc: "Every property highlights its Port Harcourt area and relevant landmarks.",
  },
  {
    icon: <FileText size={22} aria-hidden="true" />,
    title: "Documentation highlights",
    desc: "Document labels are surfaced for buyer questions without making legal guarantees.",
  },
  {
    icon: <CalendarCheck size={22} aria-hidden="true" />,
    title: "Inspection scheduling",
    desc: "Preferred inspection times go to WhatsApp for sales team confirmation.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Choose a property",
    desc: "Browse residential homes, land, shortlets, and commercial spaces with clear data.",
  },
  {
    num: "02",
    title: "Request full details",
    desc: "Ask for current availability, documents, payment terms, videos, and brochures.",
  },
  {
    num: "03",
    title: "Request inspection",
    desc: "Submit a preferred time through WhatsApp for physical or virtual confirmation.",
  },
  {
    num: "04",
    title: "Confirm next steps",
    desc: "The sales team confirms timing, requirements, and any client-specific process.",
  },
];

const testimonials = [
  {
    name: "Demo buyer profile",
    location: "Port Harcourt",
    tag: "Residential",
    text: "The demo makes it easy to compare locations, pricing, and inspection options before speaking with a sales advisor.",
  },
  {
    name: "Demo investor profile",
    location: "Diaspora",
    tag: "Land",
    text: "A remote buyer can request documents, videos, and a virtual tour before planning a physical inspection.",
  },
  {
    name: "Demo business profile",
    location: "Trans-Amadi",
    tag: "Commercial",
    text: "Commercial spaces are presented with quote requests, inspection options, and clear next-step messaging.",
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const featured = getFeaturedProperties(6);

  return (
    <div className="bg-background">
      <section className="relative h-screen-safe overflow-hidden" aria-label="PrimeNest Realty hero">
        <img
          src={imageUrl(HOME_MEDIA.hero.src, "w=1900&h=1100&fit=crop&auto=format")}
          alt={HOME_MEDIA.hero.alt}
          className="absolute inset-0 w-full h-full object-cover object-center"
          decoding="async"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#081823]/90 via-[#0E2436]/58 to-[#0E2436]/8" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-[#081823] to-transparent" aria-hidden="true" />

        <div className="relative z-10 h-full flex flex-col">
          <div className="flex-1 flex items-center px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-7xl mx-auto w-full"
            >
              <div className="max-w-3xl pt-16 md:pt-20">
                <h1
                  style={{ fontFamily: "var(--font-display)" }}
                  className="text-white text-3xl sm:text-left sm:text-4xl text-center md:text-5xl lg:text-6xl mb-6"
                >
                  Premium Properties. Trusted Investments. Seamless Inspections.
                </h1>
                <p
                  style={{ fontFamily: "var(--font-body)" }}
                  className="text-white/75 text-base sm:text-left text-center md:text-lg leading-relaxed max-w-2xl mb-9"
                >
                  Explore verified estates, residential homes, land, shortlets, and commercial properties
                  with clear details, trusted documentation, and direct inspection requests.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => navigate("/properties")}
                    className="w-full sm:w-auto bg-white text-[#0E2436] text-xs uppercase tracking-widest px-8 py-4 hover:bg-[#C6A15B] hover:text-white transition-all duration-300 cursor-pointer min-h-13 focus-visible:outline focus-visible:outline-[#C6A15B]"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    View Properties
                  </button>
                  <button
                    onClick={() => navigate("/contact")}
                    className="w-full sm:w-auto border border-white/45 text-white text-xs uppercase tracking-widest px-8 py-4 hover:border-[#C6A15B] hover:text-[#E8C878] transition-all duration-300 flex items-center justify-center gap-2 min-h-13"
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    <CalendarCheck size={14} aria-hidden="true" /> Request Inspection
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="relative z-20 bg-[#081823]/86 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {DEMO_STATS.map((stat) => (
                <div key={stat.label} className="py-4 md:py-5 px-3">
                  <p style={{ fontFamily: "var(--font-display)" }} className="text-white text-2xl md:text-3xl">
                    {stat.value}
                  </p>
                  <p style={{ fontFamily: "var(--font-body)" }} className="text-white/50 text-[10px] md:text-xs uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white" aria-labelledby="featured-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
            <div>
              <h2 id="featured-heading" style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl">
                Featured Properties
              </h2>
              <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm md:text-base mt-3 max-w-2xl">
                A curated demo catalogue of homes, land, shortlets, and commercial spaces designed for inspection-led enquiries.
              </p>
            </div>
            <button
              onClick={() => navigate("/properties")}
              className="inline-flex items-center gap-2 text-[#0E2436] hover:text-[#9B7739] transition-colors text-sm cursor-pointer self-start"
              style={{ fontFamily: "var(--font-body)" }}
            >
              View all properties <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {featured.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onViewDetails={(slug) => navigate(`/property/${slug}`)}
              />
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Property categories">
        <div className="grid grid-cols-1 md:grid-cols-4">
          {PROPERTY_PILLARS.map((pillar, index) => (
            <motion.button
              key={pillar.key}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/properties/${categoryToSlug(pillar.key)}`)}
              aria-label={`Browse ${pillar.title}`}
              className="group relative overflow-hidden aspect-[4/3] md:aspect-auto md:h-[540px] cursor-pointer focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#C6A15B] focus-visible:outline-offset-0"
            >
              <img
                src={imageUrl(pillar.image.src, "w=800&h=900&fit=crop&auto=format")}
                alt={pillar.image.alt}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                loading="lazy"
                decoding="async"
                onError={handleImageError}
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#081823]/90 via-[#081823]/24 to-transparent" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-left">
                <Building2 size={20} className="text-[#E8C878] mb-4" aria-hidden="true" />
                <h3 style={{ fontFamily: "var(--font-display)" }} className="text-white text-2xl md:text-3xl mb-2">
                  {pillar.title}
                </h3>
                <p style={{ fontFamily: "var(--font-body)" }} className="text-white/68 text-sm mb-5">
                  {pillar.sub}
                </p>
                <span
                  className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#E8C878]"
                  style={{ fontFamily: "var(--font-body)" }}
                  aria-hidden="true"
                >
                  {pillar.cta} <ArrowRight size={14} />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <LookbookCarousel />

      <section className="py-20 md:py-28 bg-[#081823]" aria-labelledby="inspection-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
            <div className="relative min-h-105 overflow-hidden bg-[#0E2436]">
              <img
                src={imageUrl(HOME_MEDIA.inspectionFeature.src, "w=900&h=700&fit=crop&auto=format")}
                alt={HOME_MEDIA.inspectionFeature.alt}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                onError={handleImageError}
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#081823]/78 to-transparent" aria-hidden="true" />
              <div className="absolute bottom-6 left-6 right-6 border-l-2 border-[#C6A15B] pl-5">
                <p style={{ fontFamily: "var(--font-display)" }} className="text-white text-3xl">
                  Request Preferred Inspection Time
                </p>
                <p style={{ fontFamily: "var(--font-body)" }} className="text-white/65 text-sm mt-2">
                  Sent through WhatsApp for sales team confirmation.
                </p>
              </div>
            </div>

            <div>
              <h2 id="inspection-heading" style={{ fontFamily: "var(--font-display)" }} className="text-white text-3xl md:text-5xl mb-5">
                Built for Serious Buyer Enquiries
              </h2>
              <p style={{ fontFamily: "var(--font-body)" }} className="text-white/62 text-sm md:text-base leading-relaxed mb-8 max-w-2xl">
                The demo avoids fake booking confirmations. Buyers select a property, choose physical or virtual inspection,
                add a preferred time, and send the request directly to WhatsApp.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10">
                {processSteps.map((step) => (
                  <div key={step.num} className="bg-[#081823] p-6 space-y-3">
                    <span style={{ fontFamily: "var(--font-display)" }} className="text-[#C6A15B]/60 text-4xl" aria-hidden="true">
                      {step.num}
                    </span>
                    <h3 style={{ fontFamily: "var(--font-display)" }} className="text-white text-xl">
                      {step.title}
                    </h3>
                    <p style={{ fontFamily: "var(--font-body)" }} className="text-white/55 text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => navigate("/contact")}
                  className="inline-flex items-center justify-center gap-2 bg-[#C6A15B] text-white text-xs uppercase tracking-widest px-7 py-4 hover:bg-[#A98747] transition-colors min-h-13"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <CalendarCheck size={15} aria-hidden="true" /> Request Inspection
                </button>
                <a
                  href={WA.general()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/20 text-white text-xs uppercase tracking-widest px-7 py-4 hover:border-[#C6A15B] hover:text-[#E8C878] transition-colors min-h-13"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <MessageCircle size={15} aria-hidden="true" /> Ask a Property Advisor
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white" aria-labelledby="trust-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 id="trust-heading" style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl">
              Buyer Trust Built Into Every Listing
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {trustItems.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="border-t border-[#C6A15B] pt-5 space-y-3"
              >
                <div className="w-12 h-12 bg-[#F7F1E7] flex items-center justify-center text-[#9B7739]">
                  {item.icon}
                </div>
                <h3 style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-xl">
                  {item.title}
                </h3>
                <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F3F5F7]" aria-labelledby="diaspora-heading">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-105 overflow-hidden">
            <img
              src={imageUrl(HOME_MEDIA.diasporaTeaser.src, "w=900&h=700&fit=crop&auto=format")}
              alt={HOME_MEDIA.diasporaTeaser.alt}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
              decoding="async"
              onError={handleImageError}
            />
          </div>
          <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center">
            <h2 id="diaspora-heading" style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl mb-5">
              Buying From Outside the City?
            </h2>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-base leading-relaxed mb-7 max-w-xl">
              Get property details, videos, location information, and inspection support before making a decision.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {["Video tour requests", "Location clarity", "Documentation questions", "Advisor follow-up"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-[#0E2436]">
                  <CheckCircle2 size={16} className="text-[#9B7739]" aria-hidden="true" />
                  <span style={{ fontFamily: "var(--font-body)" }} className="text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <a
              href={WA.diasporaBuyer()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0E2436] text-white text-xs uppercase tracking-widest px-7 py-4 hover:bg-[#C6A15B] transition-colors min-h-13 self-start"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <MessageCircle size={15} aria-hidden="true" /> Speak to a Property Advisor
            </a>
          </div>
        </div>
      </section>

      <VideoReelGrid />

      <section className="py-20 bg-[#081823]" aria-labelledby="testimonials-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p style={{ fontFamily: "var(--font-body)", letterSpacing: "0.2em" }} className="text-[#C6A15B] text-xs uppercase mb-3">
              Demo Placeholder Testimonials
            </p>
            <h2 id="testimonials-heading" style={{ fontFamily: "var(--font-display)" }} className="text-white text-3xl md:text-4xl">
              Buyer Scenarios for Client Pitches
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.figure
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-[#10283A] p-7 space-y-5 border border-white/10"
              >
                <span
                  className="text-[10px] px-2 py-0.5 bg-[#C6A15B]/20 text-[#E8C878]"
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.1em" }}
                >
                  {testimonial.tag}
                </span>
                <blockquote>
                  <p style={{ fontFamily: "var(--font-body)" }} className="text-white/72 text-sm leading-relaxed">
                    "{testimonial.text}"
                  </p>
                </blockquote>
                <figcaption className="pt-1 border-t border-white/10">
                  <p style={{ fontFamily: "var(--font-display)" }} className="text-white text-base">
                    {testimonial.name}
                  </p>
                  <p style={{ fontFamily: "var(--font-body)" }} className="text-white/45 text-xs">
                    {testimonial.location}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white" aria-label="Final call to action">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="space-y-6">
            <Video size={32} className="mx-auto text-[#9B7739]" aria-hidden="true" />
            <h2 style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl">
              Ready to Inspect Your Next Property?
            </h2>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-base">
              Start with a WhatsApp enquiry or use the inspection request flow to send your preferred time.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
              <button
                onClick={() => navigate("/properties")}
                className="bg-[#0E2436] text-white text-xs uppercase tracking-widest px-8 py-4 hover:bg-[#C6A15B] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 min-h-13 focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                View Properties
              </button>
              <a
                href={WA.general()}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] text-white text-xs uppercase tracking-widest px-8 py-4 hover:bg-[#1ebe57] transition-all duration-300 flex items-center justify-center gap-2 min-h-13"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MessageCircle size={15} aria-hidden="true" /> Request Inspection on WhatsApp
              </a>
            </div>
            {BUSINESS.isUsingPlaceholderWhatsApp && (
              <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground">
                Demo uses a placeholder WhatsApp number until a real business number is configured.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
