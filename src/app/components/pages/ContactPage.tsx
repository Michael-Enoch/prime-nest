import { Mail, MapPin, MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { BUSINESS, WA } from "../../config";
import { InspectionRequestForm } from "../InspectionRequestForm";

export function ContactPage() {
  return (
    <div className="bg-background min-h-screen pt-16 md:pt-20">
      <section className="bg-[#081823] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 items-center">
          <div className="space-y-6">
            <h1 style={{ fontFamily: "var(--font-display)" }} className="text-white text-4xl md:text-6xl leading-tight">
              Contact & Inspection Request
            </h1>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-white/68 text-sm md:text-base leading-relaxed max-w-2xl">
              Send a preferred inspection time to the sales team through WhatsApp. This demo does not confirm bookings automatically.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <InfoCard icon={<MapPin size={18} aria-hidden="true" />} label="Location" value={BUSINESS.location} />
              <InfoCard icon={<MessageCircle size={18} aria-hidden="true" />} label="WhatsApp" value={BUSINESS.isUsingPlaceholderWhatsApp ? "Placeholder number" : "Configured"} />
              <InfoCard icon={<Mail size={18} aria-hidden="true" />} label="Email" value={BUSINESS.email} />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={WA.general()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs uppercase tracking-widest px-7 py-4 hover:bg-[#1ebe57] transition-colors min-h-[52px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MessageCircle size={15} aria-hidden="true" /> General WhatsApp Enquiry
              </a>
              <a
                href={BUSINESS.mailtoLink("Property enquiry", "Hello PrimeNest Realty, I would like to make a property enquiry.")}
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white text-xs uppercase tracking-widest px-7 py-4 hover:border-[#C6A15B] hover:text-[#E8C878] transition-colors min-h-[52px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <Mail size={15} aria-hidden="true" /> Email Sales Team
              </a>
            </div>
          </div>

          <div className="bg-[#10283A] border border-white/10 p-5 md:p-7">
            <p
              style={{ fontFamily: "var(--font-body)", letterSpacing: "0.18em" }}
              className="text-[#C6A15B] text-xs uppercase mb-3"
            >
              Demo boundary
            </p>
            <ul style={{ fontFamily: "var(--font-body)" }} className="space-y-2 text-white/68 text-sm leading-relaxed">
              <li>No backend or CRM lead routing is connected.</li>
              <li>No Google Calendar or external calendar API is connected.</li>
              <li>No payment, login, property upload, or admin dashboard exists in this version.</li>
              <li>WhatsApp and email are the only outbound lead-capture channels.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-[#F3F5F7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InspectionRequestForm />
        </div>
      </section>
    </div>
  );
}

function InfoCard({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="border border-white/12 bg-white/6 p-4">
      <div className="text-[#C6A15B] mb-3">{icon}</div>
      <p style={{ fontFamily: "var(--font-body)" }} className="text-white/45 text-[10px] uppercase tracking-widest">
        {label}
      </p>
      <p style={{ fontFamily: "var(--font-body)" }} className="text-white text-sm mt-1 break-words">
        {value}
      </p>
    </div>
  );
}
