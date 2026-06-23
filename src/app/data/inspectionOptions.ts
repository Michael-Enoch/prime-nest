export const INSPECTION_TYPES = [
  "Physical inspection",
  "Virtual video tour",
  "Physical SUV pickup inspection",
  "Request callback first",
] as const;

export const PRICE_RANGES = [
  { id: "all", label: "Any price", min: null, max: null },
  { id: "under-25m", label: "Under \u20A625m", min: 0, max: 25000000 },
  { id: "25m-60m", label: "\u20A625m - \u20A660m", min: 25000000, max: 60000000 },
  { id: "60m-100m", label: "\u20A660m - \u20A6100m", min: 60000000, max: 100000000 },
  { id: "above-100m", label: "Above \u20A6100m", min: 100000000, max: null },
  { id: "request-quote", label: "Request Quote", min: null, max: null },
] as const;

export const BUYER_GUIDE_STEPS = [
  "Choose a property",
  "Request full details",
  "Schedule inspection",
  "Confirm documentation",
  "Begin payment/closing process",
] as const;

export const DEMO_STATS = [
  { value: "25+", label: "Featured Properties" },
  { value: "10+", label: "Estate Locations" },
  { value: "Verified", label: "Document Labels" },
  { value: "WhatsApp", label: "Inspection Requests" },
] as const;
