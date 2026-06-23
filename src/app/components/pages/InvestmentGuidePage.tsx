import { motion } from "motion/react";
import {
  CheckCircle2,
  FileText,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { useNavigate } from "react-router";
import { BUSINESS, WA } from "../../config";
import { BUYER_GUIDE_STEPS } from "../../data/inspectionOptions";
import { ABOUT_MEDIA } from "../../data/media";
import { handleImageError, imageUrl } from "../../lib/images";

const documents = [
  "Deed of Assignment",
  "Survey Plan",
  "Gazette",
  "Certificate of Occupancy",
  "Governor's Consent",
] as const;

const faqs = [
  {
    question: "Does this demo verify legal documents?",
    answer:
      "No. It shows the document labels buyers commonly ask about. Final verification should be completed by the buyer and appropriate professionals.",
  },
  {
    question: "Can inspection requests be confirmed automatically?",
    answer:
      "No. This frontend-only demo sends preferred inspection times through WhatsApp for sales team confirmation.",
  },
  {
    question: "Can PrimeNest be customized for a real company?",
    answer:
      "Yes. The brand, properties, pricing, images, videos, brochures, payment plans, and contact details can be replaced for a real client.",
  },
  {
    question: "Is an admin dashboard included?",
    answer:
      "No. A dashboard is a future upgrade when a client needs to manage properties, media, availability, and leads frequently.",
  },
] as const;

const values = [
  {
    icon: <ShieldCheck size={24} aria-hidden="true" />,
    title: "Clear property details",
    desc: "The demo is structured around location, type, status, pricing, documentation labels, and inspection steps.",
  },
  {
    icon: <MapPin size={24} aria-hidden="true" />,
    title: "Port Harcourt context",
    desc: "Listings and buyer flows are written for property enquiries in Port Harcourt, Rivers State.",
  },
  {
    icon: <MessageCircle size={24} aria-hidden="true" />,
    title: "WhatsApp-first enquiries",
    desc: "Primary conversion paths route prospects to WhatsApp without pretending a backend exists.",
  },
  {
    icon: <FileText size={24} aria-hidden="true" />,
    title: "Future-ready structure",
    desc: "Static data is organized so a later backend or admin dashboard can replace it cleanly.",
  },
] as const;

export function InvestmentGuidePage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background min-h-screen pt-16 md:pt-20">
      <section className="relative overflow-hidden" style={{ height: "58svh", minHeight: "400px" }}>
        <img
          src={imageUrl(ABOUT_MEDIA.hero.src, "w=1800&h=1000&fit=crop&auto=format")}
          alt={ABOUT_MEDIA.hero.alt}
          className="w-full h-full object-cover object-center"
          decoding="async"
          onError={handleImageError}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081823]/82 via-[#0E2436]/44 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16 lg:px-24 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <h1
              style={{ fontFamily: "var(--font-display)" }}
              className="text-white text-4xl md:text-6xl leading-tight mb-5"
            >
              Investment Guide
            </h1>
            <p
              style={{ fontFamily: "var(--font-body)" }}
              className="text-white/75 text-sm md:text-base leading-relaxed"
            >
              Learn how PrimeNest Realty presents property details, inspection support, documentation questions,
              and WhatsApp enquiries in a frontend-only demo.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 md:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2
              style={{ fontFamily: "var(--font-display)" }}
              className="text-[#0E2436] text-3xl md:text-5xl leading-tight"
            >
              About PrimeNest Realty
            </h2>
            <div
              style={{ fontFamily: "var(--font-body)" }}
              className="text-muted-foreground text-sm md:text-base leading-relaxed space-y-4"
            >
              <p>
                PrimeNest Realty is a neutral sample brand for pitching Nigerian real estate companies,
                developers, and property investment brands. It is not representing any real company by default.
              </p>
              <p>
                The current version is intentionally frontend-only. It uses static property data and WhatsApp/email
                fallback flows so the demo stays easy to customize without backend setup.
              </p>
              <p>
                Real company names, WhatsApp numbers, property images, videos, brochures, documents, prices,
                payment plans, and inspection process details must be supplied before a production launch.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {values.map((value) => (
                <div key={value.title} className="border border-[#D6DEE5] bg-white p-4">
                  <div className="w-10 h-10 bg-[#F7F1E7] text-[#9B7739] flex items-center justify-center mb-3">
                    {value.icon}
                  </div>
                  <h3 style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-lg">
                    {value.title}
                  </h3>
                  <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm leading-relaxed mt-1">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden bg-[#E9EEF2]">
              <img
                src={imageUrl(ABOUT_MEDIA.advisor.src, "w=900&h=1100&fit=crop&auto=format")}
                alt={ABOUT_MEDIA.advisor.alt}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                onError={handleImageError}
              />
            </div>
            <div className="absolute -bottom-4 -left-4 md:-left-8 bg-[#0E2436] text-white p-5 w-56">
              <p style={{ fontFamily: "var(--font-display)" }} className="text-3xl text-[#C6A15B]">PHC</p>
              <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-white/58 uppercase tracking-widest mt-1">
                Port Harcourt property demo
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#081823] py-20 md:py-28" aria-labelledby="process-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <h2 id="process-heading" style={{ fontFamily: "var(--font-display)" }} className="text-white text-3xl md:text-5xl">
              How the Inspection Process Works
            </h2>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-white/58 text-sm md:text-base leading-relaxed mt-4">
              The demo guides buyers from property comparison to a WhatsApp inspection request without claiming an automatic booking.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-white/10">
            {BUYER_GUIDE_STEPS.map((step, index) => (
              <div key={step} className="bg-[#081823] p-6">
                <p style={{ fontFamily: "var(--font-display)" }} className="text-[#C6A15B]/70 text-4xl">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 style={{ fontFamily: "var(--font-display)" }} className="text-white text-lg mt-4">
                  {step}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white" aria-labelledby="documents-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10">
          <div>
            <h2 id="documents-heading" style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl">
              Documents Buyers Should Ask About
            </h2>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm md:text-base leading-relaxed mt-4">
              These are demo document labels only. The website should not make legal guarantees for real properties.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {documents.map((document) => (
              <div key={document} className="border border-[#D6DEE5] bg-[#F8FAFB] p-5 flex items-center gap-3">
                <FileText size={18} className="text-[#9B7739] flex-shrink-0" aria-hidden="true" />
                <span style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-lg">
                  {document}
                </span>
              </div>
            ))}
            <div className="sm:col-span-2 bg-[#F7F1E7] border border-[#E8D8BB] p-5 flex gap-3">
              <ShieldCheck size={20} className="text-[#9B7739] flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p style={{ fontFamily: "var(--font-body)" }} className="text-[#0E2436] text-sm leading-relaxed">
                Final legal/documentation verification should be completed by the buyer and appropriate professionals.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3F5F7]" aria-labelledby="remote-heading">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="px-6 md:px-12 lg:px-16 py-16 md:py-24 flex flex-col justify-center">
            <h2 id="remote-heading" style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl mb-5">
              Buying From Outside the City?
            </h2>
            <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-base leading-relaxed mb-7 max-w-xl">
              Get property details, videos, location information, and inspection support before making a decision.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {["Property videos", "Remote buyer notes", "Documentation questions", "Inspection support"].map((item) => (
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
              className="inline-flex items-center justify-center gap-2 bg-[#0E2436] text-white text-xs uppercase tracking-widest px-7 py-4 hover:bg-[#C6A15B] transition-colors min-h-[52px] self-start"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <MessageCircle size={15} aria-hidden="true" /> Speak to a Property Advisor
            </a>
          </div>
          <div className="grid grid-cols-2 h-80 lg:h-auto">
            {ABOUT_MEDIA.lifestyle.map((image) => (
              <div key={image.src} className="overflow-hidden bg-[#E9EEF2]">
                <img
                  src={imageUrl(image.src, "w=520&h=520&fit=crop&auto=format")}
                  alt={image.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                  onError={handleImageError}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white" aria-labelledby="faq-heading">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <HelpCircle size={30} className="mx-auto text-[#9B7739] mb-4" aria-hidden="true" />
            <h2 id="faq-heading" style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="border border-[#D6DEE5] bg-[#F8FAFB] p-5 group">
                <summary
                  style={{ fontFamily: "var(--font-display)" }}
                  className="cursor-pointer text-[#0E2436] text-lg list-none flex items-center justify-between gap-4"
                >
                  {faq.question}
                  <span className="text-[#9B7739] group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm leading-relaxed mt-3">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#081823] py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 text-center space-y-5">
          <h2 style={{ fontFamily: "var(--font-display)" }} className="text-white text-3xl md:text-4xl">
            Contact PrimeNest Realty
          </h2>
          <p style={{ fontFamily: "var(--font-body)" }} className="text-white/60 text-sm">
            Request inspection support, email the demo sales team, or browse available properties.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <a
              href={WA.general()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#25D366] text-white text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-[#1ebe57] transition-colors min-h-[48px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <MessageCircle size={15} aria-hidden="true" /> Request Inspection on WhatsApp
            </a>
            <a
              href={BUSINESS.mailtoLink("Property enquiry", "Hello PrimeNest Realty, I would like to speak with the sales team.")}
              className="inline-flex items-center justify-center gap-2 border border-white/18 text-white/72 text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#C6A15B] hover:text-[#E8C878] transition-colors min-h-[48px]"
              style={{ fontFamily: "var(--font-body)" }}
            >
              <Mail size={15} aria-hidden="true" /> Email Sales Team
            </a>
            <button
              onClick={() => navigate("/properties")}
              className="inline-flex items-center justify-center gap-2 border border-white/18 text-white/72 text-xs uppercase tracking-widest px-7 py-3.5 hover:border-[#C6A15B] hover:text-[#E8C878] transition-colors min-h-[48px] cursor-pointer"
              style={{ fontFamily: "var(--font-body)" }}
            >
              Browse Properties
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
