import type { InspectionRequestPayload, PropertyListing } from "./data/types";

const DEFAULT_WHATSAPP_NUMBER = "2348000000000";
const PLACEHOLDER_EMAIL = "sales@primestaterealty.example";

function envString(key: string, fallback = "") {
  const value = import.meta.env[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

function envFirst(keys: string[], fallback = "") {
  return keys.map((key) => envString(key)).find(Boolean) ?? fallback;
}

function whatsappNumber(value: string) {
  const digitsOnly = value.replace(/\D/g, "");
  return digitsOnly || DEFAULT_WHATSAPP_NUMBER;
}

export function formatPrice(value: number | null) {
  if (value === null) return "Request Quote";
  return `\u20A6${value.toLocaleString("en-NG")}`;
}

function line(label: string, value: string | undefined) {
  return value && value.trim() ? `${label}: ${value.trim()}` : "";
}

// Central business configuration for the PrimeNest Realty demo.
// Replace placeholder values before deploying for a real company.
export const BUSINESS = {
  name: envString("VITE_BUSINESS_NAME", "PrimeNest Realty"),
  fullName: envString("VITE_BUSINESS_FULL_NAME", "PrimeNest Property Group"),
  tagline: "Premium Properties. Trusted Investments. Seamless Inspections.",
  location: envString("VITE_BUSINESS_LOCATION", "Port Harcourt, Rivers State, Nigeria"),
  email: envString("VITE_BUSINESS_EMAIL", PLACEHOLDER_EMAIL),
  website: envString("VITE_BUSINESS_WEBSITE", ""),
  instagram: envFirst(["VITE_BUSINESS_INSTAGRAM", "VITE_INSTAGRAM_HANDLE"], "primestate_realty"),
  get instagramUrl() {
    const explicit = envString("VITE_INSTAGRAM_URL");
    if (explicit) return explicit;
    return `https://www.instagram.com/${this.instagram.replace(/^@/, "")}/`;
  },
  whatsappNumber: whatsappNumber(envFirst(["VITE_BUSINESS_WHATSAPP", "VITE_WHATSAPP_NUMBER"], DEFAULT_WHATSAPP_NUMBER)),
  isUsingPlaceholderWhatsApp:
    whatsappNumber(envFirst(["VITE_BUSINESS_WHATSAPP", "VITE_WHATSAPP_NUMBER"], DEFAULT_WHATSAPP_NUMBER)) ===
    DEFAULT_WHATSAPP_NUMBER,
  get whatsappBase() {
    return `https://wa.me/${this.whatsappNumber}`;
  },
  whatsappLink(message: string) {
    return `${this.whatsappBase}?text=${encodeURIComponent(message)}`;
  },
  mailtoLink(subject: string, body: string) {
    return `mailto:${this.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  },
};

export const WA = {
  general: () =>
    BUSINESS.whatsappLink("Hello PrimeNest Realty, I'd like to make a property enquiry."),

  propertyDetails: (property: PropertyListing) =>
    BUSINESS.whatsappLink(
      `Hello PrimeNest Realty, I'm interested in ${property.title} located at ${property.location}. Please send me more details, availability, payment information, and inspection options.`
    ),

  requestInspection: (property: PropertyListing) =>
    BUSINESS.whatsappLink(
      `Hello PrimeNest Realty, I'd like to schedule an inspection for ${property.title} at ${property.location}. Please send available inspection dates, requirements, and contact details.`
    ),

  inspectionList: (lines: string) =>
    BUSINESS.whatsappLink(
      `Hello PrimeNest Realty, I'd like to enquire about these selected properties:\n\n${lines}\n\nPlease send availability, payment information, and inspection options.`
    ),

  diasporaBuyer: () =>
    BUSINESS.whatsappLink(
      "Hello PrimeNest Realty, I'm interested in buying property remotely/from outside the city. Please send available options, documentation details, video inspection options, and next steps."
    ),

  commercial: () =>
    BUSINESS.whatsappLink(
      "Hello PrimeNest Realty, I'd like to enquire about commercial property options. Please send available spaces, pricing, location details, and inspection options."
    ),

  videoTour: (property: PropertyListing) =>
    BUSINESS.whatsappLink(
      `Hello PrimeNest Realty, I'd like to request a video tour for ${property.title} at ${property.location}. Please send available videos or virtual inspection options.`
    ),

  brochure: (property: PropertyListing) =>
    BUSINESS.whatsappLink(
      `Hello PrimeNest Realty, I'd like to request the brochure for ${property.title}. Please send the brochure, payment information, and inspection options.`
    ),

  inspectionRequestFlow: (payload: InspectionRequestPayload) =>
    BUSINESS.whatsappLink(
      [
        "Hello PrimeNest Realty, I'd like to request an inspection.",
        line("Property", payload.propertyTitle),
        line("Location", payload.propertyLocation),
        line("Inspection Type", payload.inspectionType),
        line("Preferred Date", payload.preferredDate),
        line("Preferred Time", payload.preferredTime),
        line("Name", payload.name),
        line("Phone", payload.phone),
        line("Email", payload.email),
        line("Message", payload.message),
        "Please confirm availability and next steps.",
      ]
        .filter(Boolean)
        .join("\n")
    ),
};
