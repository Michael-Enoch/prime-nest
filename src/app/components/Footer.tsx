import { Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router";
import { BUSINESS, WA } from "../config";

const NAV_LINKS = [
  { label: "All Properties", to: "/properties" },
  { label: "Residential", to: "/properties/residential" },
  { label: "Land", to: "/properties/land" },
  { label: "Shortlets", to: "/properties/shortlets" },
  { label: "Commercial", to: "/properties/commercial" },
  { label: "Investment Guide", to: "/investment-guide" },
  { label: "Contact", to: "/contact" },
] as const;

export function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#081823] text-[#FAFAF8]" role="contentinfo">
      <div className="h-px bg-linear-to-r from-transparent via-[#C6A15B] to-transparent" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">
          <div className="md:col-span-2 space-y-5">
            <div>
              <h2
                style={{ fontFamily: "var(--font-display)", letterSpacing: "0.06em" }}
                className="text-3xl uppercase"
              >
                {BUSINESS.name}
              </h2>
              <p
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.2em" }}
                className="text-[#C6A15B] text-[10px] uppercase mt-1"
              >
                {BUSINESS.fullName}
              </p>
            </div>

            <div className="flex items-start gap-2 text-white/60">
              <MapPin size={14} className="mt-0.5 shrink-0 text-[#C6A15B]" aria-hidden="true" />
              <address style={{ fontFamily: "var(--font-body)" }} className="text-sm not-italic">
                {BUSINESS.location}
              </address>
            </div>

            <p style={{ fontFamily: "var(--font-body)" }} className="text-white/60 text-sm leading-relaxed max-w-sm">
              A frontend-only real estate demo for showcasing properties, explaining buyer trust details,
              and routing serious enquiries to WhatsApp inspection requests.
            </p>

            <div className="flex items-center gap-1 flex-wrap">
              {["RESIDENTIAL", "LAND", "SHORTLETS", "COMMERCIAL"].map((tag, index) => (
                <span
                  key={tag}
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.12em" }}
                  className={`text-[10px] px-2.5 py-1 ${
                    index === 0
                      ? "bg-[#C6A15B]/20 text-[#E8C878]"
                      : index === 1
                      ? "bg-white/10 text-white/70"
                      : "bg-[#10283A] text-white/55"
                  }`}
                >
                  {tag}
                </span>
              ))}
            </div>

            <nav aria-label="Social media and contact" className="flex gap-4 pt-1">
              <a
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow PrimeNest Realty on Instagram"
                className="text-white/55 hover:text-[#C6A15B] transition-colors focus-visible:outline focus-visible:outline-[#C6A15B]"
              >
                <Instagram size={19} aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.whatsappBase}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with PrimeNest Realty on WhatsApp"
                className="text-white/55 hover:text-[#C6A15B] transition-colors focus-visible:outline focus-visible:outline-[#C6A15B]"
              >
                <MessageCircle size={19} aria-hidden="true" />
              </a>
              <a
                href={BUSINESS.mailtoLink("Property enquiry", "Hello PrimeNest Realty, I would like to make a property enquiry.")}
                aria-label="Email PrimeNest Realty"
                className="text-white/55 hover:text-[#C6A15B] transition-colors focus-visible:outline focus-visible:outline-[#C6A15B]"
              >
                <Mail size={19} aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div className="space-y-5">
            <h3
              style={{ fontFamily: "var(--font-body)", letterSpacing: "0.18em" }}
              className="text-xs uppercase text-[#C6A15B]"
            >
              Properties
            </h3>
            <nav aria-label="Properties navigation">
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => navigate(link.to)}
                      className="text-white/58 hover:text-white text-sm transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] focus-visible:outline-offset-2"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="space-y-5">
            <h3
              style={{ fontFamily: "var(--font-body)", letterSpacing: "0.18em" }}
              className="text-xs uppercase text-[#C6A15B]"
            >
              Inspection Requests
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <p style={{ fontFamily: "var(--font-body)" }} className="text-white/55 text-xs uppercase tracking-widest">
                  Preferred Time
                </p>
                <p style={{ fontFamily: "var(--font-body)" }} className="text-white/62 text-sm">
                  Requests are sent to WhatsApp for sales team confirmation.
                </p>
              </div>
              <div className="space-y-1">
                <p style={{ fontFamily: "var(--font-body)" }} className="text-white/55 text-xs uppercase tracking-widest">
                  Demo Boundary
                </p>
                <p style={{ fontFamily: "var(--font-body)" }} className="text-white/62 text-sm">
                  No backend, calendar sync, payments, or CRM is included in this version.
                </p>
              </div>
              <a
                href={WA.general()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white text-xs px-4 py-2.5 hover:bg-[#1ebe57] transition-colors mt-1 min-h-[44px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MessageCircle size={14} aria-hidden="true" /> Chat on WhatsApp
              </a>
              <p style={{ fontFamily: "var(--font-body)" }} className="text-white/36 text-xs">
                Placeholder business details must be replaced before launch.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p style={{ fontFamily: "var(--font-body)" }} className="text-white/50 text-xs">
            (c) {new Date().getFullYear()} {BUSINESS.name}. {BUSINESS.location}. Demo concept only.
          </p>
          <p style={{ fontFamily: "var(--font-display)", letterSpacing: "0.12em" }} className="text-white/50 text-xs italic">
            Premium Properties. Trusted Investments. Seamless Inspections.
          </p>
        </div>
      </div>
    </footer>
  );
}
