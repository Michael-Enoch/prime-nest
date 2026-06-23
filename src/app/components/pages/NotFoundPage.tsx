import { useNavigate } from "react-router";
import { MessageCircle } from "lucide-react";
import { WA } from "../../config";

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-background min-h-screen pt-16 md:pt-20">
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-5">
        <p
          style={{ fontFamily: "var(--font-body)", letterSpacing: "0.22em" }}
          className="text-[#9B7739] text-xs uppercase"
        >
          Page Not Found
        </p>
        <h1 style={{ fontFamily: "var(--font-display)" }} className="text-[#0E2436] text-3xl md:text-5xl">
          This PrimeNest page is not available
        </h1>
        <p style={{ fontFamily: "var(--font-body)" }} className="text-muted-foreground text-sm leading-relaxed">
          The route may be outdated. Browse current demo listings or ask for property guidance through WhatsApp.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
          <button
            onClick={() => navigate("/properties")}
            className="bg-[#0E2436] text-white text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-[#C6A15B] transition-colors cursor-pointer min-h-[48px]"
            style={{ fontFamily: "var(--font-body)" }}
          >
            View Properties
          </button>
          <a
            href={WA.general()}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#25D366] text-white text-xs uppercase tracking-widest px-7 py-3.5 hover:bg-[#1ebe57] transition-colors min-h-[48px] inline-flex items-center justify-center gap-2"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <MessageCircle size={15} aria-hidden="true" /> WhatsApp Enquiry
          </a>
        </div>
      </div>
    </div>
  );
}
