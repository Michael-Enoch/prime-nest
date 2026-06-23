import { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { MessageCircle } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { SearchOverlay } from "./SearchOverlay";
import { InspectionDrawer } from "./InspectionDrawer";
import { WA } from "../config";
import { lockBodyScroll } from "../lib/bodyScrollLock";

export function Layout() {
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTab, setDrawerTab] = useState<"inspection" | "saved">("inspection");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    setSearchOpen(false);
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!searchOpen && !drawerOpen) return;
    return lockBodyScroll();
  }, [searchOpen, drawerOpen]);

  const openInspectionList = () => {
    setDrawerTab("inspection");
    setSearchOpen(false);
    setDrawerOpen(true);
  };

  const openSaved = () => {
    setDrawerTab("saved");
    setSearchOpen(false);
    setDrawerOpen(true);
  };

  const openSearch = () => {
    setDrawerOpen(false);
    setSearchOpen(true);
  };

  const isOverlayOpen = searchOpen || drawerOpen;

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden" style={{ fontFamily: "var(--font-body)" }}>
      <Navbar
        onOpenSearch={openSearch}
        onOpenInspectionList={openInspectionList}
        onOpenSaved={openSaved}
      />

      <main>
        <Outlet />
      </main>

      <Footer />

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />

      <InspectionDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        defaultTab={drawerTab}
      />

      <a
        href={WA.general()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Make a property enquiry on WhatsApp"
        className={`fixed bottom-6 right-6 z-50 hidden md:flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 shadow-lg hover:bg-[#1ebe57] transition-all duration-300 hover:shadow-xl group ${
          isOverlayOpen ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span
          style={{ fontFamily: "var(--font-body)", letterSpacing: "0.1em" }}
          className="text-xs uppercase max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap"
        >
          Property Enquiry
        </span>
      </a>
    </div>
  );
}
