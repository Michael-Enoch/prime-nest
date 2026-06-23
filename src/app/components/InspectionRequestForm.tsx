import { useMemo, useState } from "react";
import { CalendarDays, Check, ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { WA } from "../config";
import { INSPECTION_TYPES } from "../data/inspectionOptions";
import type { InspectionRequestPayload, PropertyListing } from "../data/types";
import { listProperties } from "../services/propertyService";

interface InspectionRequestFormProps {
  selectedProperty?: PropertyListing;
  compact?: boolean;
}

const steps = [
  "Select Property",
  "Inspection Type",
  "Preferred Date & Time",
  "Contact Details",
  "Send via WhatsApp",
] as const;

function today() {
  return new Date().toISOString().slice(0, 10);
}

function fieldClass(hasError = false) {
  return `w-full border bg-white px-3 py-3 text-sm outline-none transition-colors ${
    hasError
      ? "border-[#C0392B] focus:border-[#C0392B]"
      : "border-[#D6DEE5] focus:border-[#C6A15B]"
  }`;
}

export function InspectionRequestForm({ selectedProperty, compact = false }: InspectionRequestFormProps) {
  const allProperties = listProperties().filter((property) => property.allocationStatus !== "Sold Out");
  const [step, setStep] = useState(0);
  const [propertySlug, setPropertySlug] = useState(selectedProperty?.slug ?? allProperties[0]?.slug ?? "");
  const [inspectionType, setInspectionType] = useState<(typeof INSPECTION_TYPES)[number]>("Physical inspection");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [attempted, setAttempted] = useState(false);

  const property = useMemo(
    () => allProperties.find((item) => item.slug === propertySlug) ?? allProperties[0],
    [allProperties, propertySlug]
  );

  const payload: InspectionRequestPayload = {
    propertyTitle: property?.title ?? "",
    propertyLocation: property?.location ?? "",
    inspectionType,
    preferredDate,
    preferredTime,
    name,
    phone,
    email,
    message,
  };

  const stepValid = [
    Boolean(property),
    Boolean(inspectionType),
    Boolean(preferredDate && preferredTime),
    Boolean(name.trim() && phone.trim()),
    Boolean(property && inspectionType && preferredDate && preferredTime && name.trim() && phone.trim()),
  ][step];

  const preview = [
    "Hello PrimeNest Realty, I'd like to request an inspection.",
    `Property: ${payload.propertyTitle || "[property title]"}`,
    `Location: ${payload.propertyLocation || "[location]"}`,
    `Inspection Type: ${payload.inspectionType || "[type]"}`,
    `Preferred Date: ${payload.preferredDate || "[date]"}`,
    `Preferred Time: ${payload.preferredTime || "[time]"}`,
    `Name: ${payload.name || "[name]"}`,
    `Phone: ${payload.phone || "[phone]"}`,
    payload.email ? `Email: ${payload.email}` : "",
    payload.message ? `Message: ${payload.message}` : "Message: [message]",
    "Please confirm availability and next steps.",
  ]
    .filter(Boolean)
    .join("\n");

  const handleNext = () => {
    setAttempted(true);
    if (!stepValid) return;
    setAttempted(false);
    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const handleBack = () => {
    setAttempted(false);
    setStep((current) => Math.max(current - 1, 0));
  };

  return (
    <section
      className={`bg-white border border-[#DDE5EC] shadow-[0_24px_70px_rgba(14,36,54,0.08)] ${
        compact ? "p-4 md:p-5" : "p-5 md:p-8"
      }`}
      aria-labelledby="inspection-form-heading"
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
        <div>
          <h2
            id="inspection-form-heading"
            style={{ fontFamily: "var(--font-display)" }}
            className="text-[#0E2436] text-2xl md:text-3xl"
          >
            Request Preferred Inspection Time
          </h2>
          <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-muted-foreground mt-1 max-w-2xl">
            Your preferred inspection time will be sent to the sales team via WhatsApp for confirmation.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 text-[#9B7739] bg-[#F7F1E7] px-3 py-2 text-xs uppercase tracking-widest">
          <CalendarDays size={14} aria-hidden="true" /> Frontend demo
        </div>
      </div>

      <div className="grid grid-cols-5 gap-1.5 md:gap-2 mb-6" aria-label="Inspection request steps">
        {steps.map((label, index) => (
          <button
            key={label}
            type="button"
            onClick={() => setStep(index)}
            className={`min-h-[44px] border px-2 py-2 text-[10px] uppercase tracking-wider transition-colors ${
              step === index
                ? "border-[#C6A15B] bg-[#0E2436] text-white"
                : index < step
                ? "border-[#C6A15B] bg-[#F7F1E7] text-[#0E2436]"
                : "border-[#D6DEE5] text-muted-foreground"
            }`}
            style={{ fontFamily: "var(--font-body)" }}
          >
            <span className="block text-sm">{index + 1}</span>
            <span className="hidden sm:block">{label}</span>
          </button>
        ))}
      </div>

      <div className={compact ? "space-y-5" : "grid grid-cols-1 lg:grid-cols-[1fr_0.8fr] gap-6"}>
        <div className="space-y-5">
          {step === 0 && (
            <div className="space-y-3">
              <label htmlFor="inspection-property" className="text-sm text-[#0E2436]">
                Select property
              </label>
              <select
                id="inspection-property"
                value={propertySlug}
                onChange={(event) => setPropertySlug(event.target.value)}
                className={fieldClass(attempted && !property)}
                style={{ fontFamily: "var(--font-body)" }}
              >
                {allProperties.map((item) => (
                  <option key={item.slug} value={item.slug}>
                    {item.title} - {item.location}
                  </option>
                ))}
              </select>
              {property && (
                <div className="border border-[#D6DEE5] bg-[#F8FAFB] p-4">
                  <p style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-xl">
                    {property.title}
                  </p>
                  <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-muted-foreground">
                    {property.location} - {property.propertyType} - {property.formattedPrice}
                  </p>
                </div>
              )}
            </div>
          )}

          {step === 1 && (
            <div className="space-y-3">
              <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-[#0E2436]">
                Choose inspection type
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {INSPECTION_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setInspectionType(type)}
                    className={`text-left border px-4 py-4 min-h-[70px] transition-colors ${
                      inspectionType === type
                        ? "border-[#C6A15B] bg-[#F7F1E7] text-[#0E2436]"
                        : "border-[#D6DEE5] text-muted-foreground hover:border-[#C6A15B]"
                    }`}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    <span className="flex items-center gap-2 text-sm">
                      {inspectionType === type && <Check size={15} aria-hidden="true" />}
                      {type}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="preferred-date" className="text-sm text-[#0E2436]">
                  Preferred Date
                </label>
                <input
                  id="preferred-date"
                  type="date"
                  min={today()}
                  value={preferredDate}
                  onChange={(event) => setPreferredDate(event.target.value)}
                  className={fieldClass(attempted && !preferredDate)}
                  style={{ fontFamily: "var(--font-body)" }}
                />
                {attempted && !preferredDate && <p className="text-xs text-[#C0392B]">Choose a preferred date.</p>}
              </div>
              <div className="space-y-2">
                <label htmlFor="preferred-time" className="text-sm text-[#0E2436]">
                  Preferred Time
                </label>
                <input
                  id="preferred-time"
                  type="time"
                  value={preferredTime}
                  onChange={(event) => setPreferredTime(event.target.value)}
                  className={fieldClass(attempted && !preferredTime)}
                  style={{ fontFamily: "var(--font-body)" }}
                />
                {attempted && !preferredTime && <p className="text-xs text-[#C0392B]">Choose a preferred time.</p>}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="client-name" className="text-sm text-[#0E2436]">
                  Full Name
                </label>
                <input
                  id="client-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className={fieldClass(attempted && !name.trim())}
                  style={{ fontFamily: "var(--font-body)" }}
                  placeholder="Your name"
                />
                {attempted && !name.trim() && <p className="text-xs text-[#C0392B]">Name is required.</p>}
              </div>
              <div className="space-y-2">
                <label htmlFor="client-phone" className="text-sm text-[#0E2436]">
                  Phone/WhatsApp Number
                </label>
                <input
                  id="client-phone"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className={fieldClass(attempted && !phone.trim())}
                  style={{ fontFamily: "var(--font-body)" }}
                  placeholder="080..."
                />
                {attempted && !phone.trim() && <p className="text-xs text-[#C0392B]">Phone number is required.</p>}
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="client-email" className="text-sm text-[#0E2436]">
                  Email optional
                </label>
                <input
                  id="client-email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={fieldClass()}
                  style={{ fontFamily: "var(--font-body)" }}
                  placeholder="you@example.com"
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="client-message" className="text-sm text-[#0E2436]">
                  Message optional
                </label>
                <textarea
                  id="client-message"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className={`${fieldClass()} min-h-[110px] resize-y`}
                  style={{ fontFamily: "var(--font-body)" }}
                  placeholder="Share inspection notes, preferred contact time, or buyer context."
                />
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-3">
              <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-[#0E2436]">
                WhatsApp message preview
              </p>
              <pre className="whitespace-pre-wrap border border-[#D6DEE5] bg-[#F8FAFB] p-4 text-xs leading-relaxed text-muted-foreground overflow-x-auto">
                {preview}
              </pre>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-2 pt-2">
            {step > 0 && (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center justify-center gap-2 border border-[#D6DEE5] text-[#0E2436] text-xs uppercase tracking-widest px-5 py-3 hover:border-[#C6A15B] transition-colors min-h-[44px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <ChevronLeft size={14} aria-hidden="true" /> Back
              </button>
            )}
            {step < steps.length - 1 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center justify-center gap-2 bg-[#0E2436] text-white text-xs uppercase tracking-widest px-5 py-3 hover:bg-[#C6A15B] transition-colors min-h-[44px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                Continue <ChevronRight size={14} aria-hidden="true" />
              </button>
            ) : (
              <a
                href={stepValid ? WA.inspectionRequestFlow(payload) : undefined}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => {
                  if (!stepValid) {
                    event.preventDefault();
                    setAttempted(true);
                  }
                }}
                className={`inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest px-5 py-3 transition-colors min-h-[44px] ${
                  stepValid
                    ? "bg-[#25D366] text-white hover:bg-[#1ebe57]"
                    : "bg-[#D6DEE5] text-muted-foreground cursor-not-allowed"
                }`}
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MessageCircle size={15} aria-hidden="true" /> Send Request on WhatsApp
              </a>
            )}
          </div>
        </div>

        {!compact && (
          <aside className="bg-[#0E2436] text-white p-5 md:p-6 space-y-4">
            <p
              style={{ fontFamily: "var(--font-body)", letterSpacing: "0.18em" }}
              className="text-[#E8C878] text-xs uppercase"
            >
              Request Summary
            </p>
            <div className="space-y-3 text-sm">
              {[
                ["Property", payload.propertyTitle || "Select property"],
                ["Location", payload.propertyLocation || "Pending"],
                ["Inspection Type", payload.inspectionType],
                ["Preferred Date", payload.preferredDate || "Pending"],
                ["Preferred Time", payload.preferredTime || "Pending"],
                ["Name", payload.name || "Pending"],
                ["Phone", payload.phone || "Pending"],
              ].map(([label, value]) => (
                <div key={label} className="border-b border-white/10 pb-2">
                  <p className="text-white/45 text-xs uppercase tracking-widest">{label}</p>
                  <p className="text-white/86">{value}</p>
                </div>
              ))}
            </div>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-white/55 text-xs leading-relaxed">
              This demo does not confirm bookings automatically. The sales team must confirm availability,
              requirements, access, and next steps after receiving the WhatsApp request.
            </p>
          </aside>
        )}
      </div>
    </section>
  );
}
