import { useEffect, useState } from "react";
import { Building2, ClipboardList, Heart, Menu, MessageCircle, Search, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useLocation, useNavigate } from "react-router";
import { WA } from "../config";
import { useProperties } from "../context/PropertyContext";
import { lockBodyScroll } from "../lib/bodyScrollLock";

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenInspectionList: () => void;
  onOpenSaved: () => void;
}

const NAV_LINKS = [
  { label: "Home", to: "/" },
  { label: "Properties", to: "/properties" },
  { label: "Residential", to: "/properties/residential" },
  { label: "Land", to: "/properties/land" },
  { label: "Shortlets", to: "/properties/shortlets" },
  { label: "Commercial", to: "/properties/commercial" },
  { label: "Investment Guide", to: "/investment-guide" },
  { label: "Contact", to: "/contact" },
] as const;

const MOBILE_LINKS = NAV_LINKS;

export function Navbar({ onOpenSearch, onOpenInspectionList, onOpenSaved }: NavbarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { inspectionCount, savedProperties } = useProperties();

  useEffect(() => {
    const getScrollTop = () =>
      Math.max(window.scrollY, document.documentElement.scrollTop, document.body.scrollTop);
    const handler = () => setScrolled(getScrollTop() > 60);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    document.body.addEventListener("scroll", handler, { passive: true });
    return () => {
      window.removeEventListener("scroll", handler);
      document.body.removeEventListener("scroll", handler);
    };
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    return lockBodyScroll();
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [menuOpen]);

  const isHomeAtTop = location.pathname === "/" && !scrolled && !menuOpen;
  const useSolidHeader = !isHomeAtTop;

  const isActiveLink = (to: string) => {
    if (to === "/") return location.pathname === "/";
    if (to === "/properties") return location.pathname === "/properties" || location.pathname === "/shop";
    return location.pathname.startsWith(to);
  };

  const navClass = (to: string) =>
    `text-[11px] uppercase tracking-widest transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] focus-visible:outline-offset-2 ${
      isActiveLink(to)
        ? isHomeAtTop
          ? "text-white border-b border-white/60 pb-0.5"
          : "text-foreground border-b border-foreground pb-0.5"
        : isHomeAtTop
        ? "text-white/72 hover:text-white"
        : "text-muted-foreground hover:text-foreground"
    }`;

  return (
    <>
      <header
        role="banner"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          useSolidHeader
            ? "bg-white shadow-[0_1px_18px_rgba(14,36,54,0.09)] border-b border-[#E1E6EA]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2.5 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] focus-visible:outline-offset-2"
              aria-label="PrimeNest Realty - go to home"
            >
              <span
                className={`w-9 h-9 border flex items-center justify-center transition-colors ${
                  isHomeAtTop ? "border-white/45 text-white" : "border-[#C6A15B] text-[#0E2436]"
                }`}
              >
                <Building2 size={18} aria-hidden="true" />
              </span>
              <span className="flex flex-col items-start leading-none">
                <span
                  style={{ fontFamily: "var(--font-display)", letterSpacing: "0.04em" }}
                  className={`text-lg md:text-xl uppercase transition-colors ${
                    isHomeAtTop ? "text-white" : "text-foreground"
                  }`}
                >
                  PrimeNest
                </span>
                <span
                  style={{ fontFamily: "var(--font-body)", letterSpacing: "0.22em" }}
                  className={`text-[9px] uppercase transition-colors ${
                    isHomeAtTop ? "text-[#E8C878]" : "text-muted-foreground"
                  }`}
                >
                  Realty PHC
                </span>
              </span>
            </button>

            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
              {NAV_LINKS.slice(1).map((link) => (
                <button
                  key={link.label}
                  onClick={() => navigate(link.to)}
                  className={navClass(link.to)}
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-0.5">
              <button
                onClick={onOpenSearch}
                aria-label="Search properties"
                className={`p-2.5  flex items-center justify-center transition-colors cursor-pointer focus-visible:outline focus-visible:outline-[#C6A15B] ${
                  isHomeAtTop ? "text-white/72 hover:text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Search size={17} aria-hidden="true" />
              </button>

              <button
                onClick={onOpenSaved}
                aria-label={`Saved properties${savedProperties.length > 0 ? ` (${savedProperties.length})` : ""}`}
                className={`p-2.5 relative flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A15B] ${
                  isHomeAtTop ? "text-white/72 hover:text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Heart size={17} aria-hidden="true" />
                {savedProperties.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-[#C6A15B] text-white text-[9px] rounded-full flex items-center justify-center pointer-events-none" aria-hidden="true">
                    {savedProperties.length}
                  </span>
                )}
              </button>

              <button
                onClick={onOpenInspectionList}
                aria-label={`Inspection list${inspectionCount > 0 ? ` (${inspectionCount})` : ""}`}
                className={`p-2.5 relative flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A15B] ${
                  isHomeAtTop ? "text-white/72 hover:text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <ClipboardList size={17} aria-hidden="true" />
                {inspectionCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-3.5 h-3.5 bg-[#C6A15B] text-white text-[9px] rounded-full flex items-center justify-center pointer-events-none" aria-hidden="true">
                    {inspectionCount}
                  </span>
                )}
              </button>

              <button
                className={`lg:hidden p-2.5  flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C6A15B] ${
                  isHomeAtTop ? "text-white/72 hover:text-white" : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={menuOpen ? "Close menu" : "Open menu"}
              >
                {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-40 bg-[#0E2436] pt-16 md:pt-20 px-6 flex flex-col overflow-y-auto"
          >
            <nav aria-label="Mobile navigation">
              <div className="flex flex-col divide-y divide-white/10">
                {MOBILE_LINKS.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => navigate(link.to)}
                    className="text-2xl text-left text-white py-5 cursor-pointer flex items-center justify-between focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B] focus-visible:outline-offset-2"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {link.label}
                    <span className="text-[#E8C878]/60 text-base" aria-hidden="true">
                      &gt;
                    </span>
                  </button>
                ))}
              </div>
            </nav>

            <div className="mt-6 flex flex-col gap-1 border-t border-white/10 pt-4">
              <button
                onClick={() => {
                  onOpenSearch();
                  setMenuOpen(false);
                }}
                className="flex items-center gap-3 text-sm text-white/62 py-3 cursor-pointer hover:text-white transition-colors min-h-[44px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <Search size={15} aria-hidden="true" /> Search Properties
              </button>
              <button
                onClick={() => {
                  onOpenInspectionList();
                  setMenuOpen(false);
                }}
                className="flex items-center gap-3 text-sm text-white/62 py-3 cursor-pointer hover:text-white transition-colors min-h-[44px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <ClipboardList size={15} aria-hidden="true" /> Inspection List
                {inspectionCount > 0 ? ` (${inspectionCount})` : ""}
              </button>
              <button
                onClick={() => {
                  onOpenSaved();
                  setMenuOpen(false);
                }}
                className="flex items-center gap-3 text-sm text-white/62 py-3 cursor-pointer hover:text-white transition-colors min-h-[44px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <Heart size={15} aria-hidden="true" /> Saved Properties
                {savedProperties.length > 0 ? ` (${savedProperties.length})` : ""}
              </button>
            </div>

            <div className="mt-auto pb-10 pt-8 border-t border-white/10 space-y-3">
              <p
                style={{ fontFamily: "var(--font-body)", letterSpacing: "0.15em" }}
                className="text-white/50 text-xs uppercase"
              >
                Port Harcourt, Rivers State
              </p>
              <a
                href={WA.general()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] text-white text-sm px-5 py-3.5 w-full justify-center min-h-[52px]"
                style={{ fontFamily: "var(--font-body)" }}
              >
                <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
