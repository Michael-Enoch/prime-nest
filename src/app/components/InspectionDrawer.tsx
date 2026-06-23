import { useEffect, useState } from "react";
import { ClipboardList, Heart, MessageCircle, Trash2, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useNavigate } from "react-router";
import { WA } from "../config";
import { useProperties } from "../context/PropertyContext";
import { handleImageError, imageUrl } from "../lib/images";

interface InspectionDrawerProps {
  open: boolean;
  onClose: () => void;
  defaultTab?: "inspection" | "saved";
}

export function InspectionDrawer({ open, onClose, defaultTab = "inspection" }: InspectionDrawerProps) {
  const navigate = useNavigate();
  const {
    inspectionList,
    savedProperties,
    removeFromInspectionList,
    clearInspectionList,
    toggleSavedProperty,
  } = useProperties();
  const [activeTab, setActiveTab] = useState<"inspection" | "saved">(defaultTab);

  useEffect(() => {
    if (open) setActiveTab(defaultTab);
  }, [open, defaultTab]);

  const whatsappLines = inspectionList
    .map((item, index) => {
      const property = item.property;
      return `${index + 1}. ${property.title} - ${property.location} - ${property.formattedPrice}`;
    })
    .join("\n");

  const goToProperty = (slug: string) => {
    navigate(`/property/${slug}`);
    onClose();
  };

  const goToProperties = () => {
    navigate("/properties");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-[#0E2436]/45 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.28 }}
            role="dialog"
            aria-modal="true"
            aria-label={activeTab === "inspection" ? "Inspection list" : "Saved properties"}
            className="fixed top-0 right-0 bottom-0 z-[70] w-full max-w-sm bg-white flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-border flex-shrink-0">
              <div className="flex gap-1" role="tablist">
                {(["inspection", "saved"] as const).map((tab) => (
                  <button
                    key={tab}
                    role="tab"
                    aria-selected={activeTab === tab}
                    onClick={() => setActiveTab(tab)}
                    className={`text-xs uppercase tracking-widest px-3 py-1.5 transition-colors cursor-pointer ${
                      activeTab === tab
                        ? "bg-[#0E2436] text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    style={{ fontFamily: "var(--font-body)" }}
                  >
                    {tab === "inspection"
                      ? `Inspection List (${inspectionList.length})`
                      : `Saved (${savedProperties.length})`}
                  </button>
                ))}
              </div>
              <button
                onClick={onClose}
                aria-label="Close drawer"
                className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer p-2 -mr-1 min-w-[44px] min-h-[44px] flex items-center justify-center"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto" role="tabpanel">
              {activeTab === "inspection" ? (
                inspectionList.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4 px-6 py-12 text-center">
                    <ClipboardList size={48} className="text-muted-foreground/25" aria-hidden="true" />
                    <p style={{ fontFamily: "var(--font-display)" }} className="text-xl text-foreground">
                      Your inspection list is empty
                    </p>
                    <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-muted-foreground">
                      Add properties you want the sales team to review with you.
                    </p>
                    <button
                      onClick={goToProperties}
                      className="mt-2 bg-[#0E2436] text-white text-xs uppercase tracking-widest px-6 py-3 cursor-pointer hover:bg-[#C6A15B] transition-colors min-h-[44px]"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      Browse Properties
                    </button>
                  </div>
                ) : (
                  <div className="divide-y divide-border">
                    {inspectionList.map((item) => (
                      <div key={item.property.id} className="flex gap-3 p-4">
                        <button
                          onClick={() => goToProperty(item.property.slug)}
                          className="w-20 h-20 flex-shrink-0 overflow-hidden bg-[#E9EEF2] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                          aria-label={`View ${item.property.title}`}
                        >
                          <img
                            src={imageUrl(item.property.image, "w=160&h=160&fit=crop&auto=format")}
                            alt={item.property.alt}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            decoding="async"
                            onError={handleImageError}
                          />
                        </button>
                        <div className="flex-1 min-w-0 space-y-1">
                          <p style={{ fontFamily: "var(--font-display)" }} className="text-foreground text-sm leading-snug line-clamp-2">
                            {item.property.title}
                          </p>
                          <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground">
                            {item.property.location}
                          </p>
                          <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-foreground">
                            {item.property.formattedPrice}
                          </p>
                          <button
                            onClick={() => removeFromInspectionList(item.property.id)}
                            aria-label={`Remove ${item.property.title} from inspection list`}
                            className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer pt-1"
                            style={{ fontFamily: "var(--font-body)" }}
                          >
                            <Trash2 size={13} aria-hidden="true" /> Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              ) : savedProperties.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 px-6 py-12 text-center">
                  <Heart size={48} className="text-muted-foreground/25" aria-hidden="true" />
                  <p style={{ fontFamily: "var(--font-display)" }} className="text-xl text-foreground">
                    No saved properties
                  </p>
                  <p style={{ fontFamily: "var(--font-body)" }} className="text-sm text-muted-foreground">
                    Tap the heart icon on any property to save it here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2 p-4">
                  {savedProperties.map((property) => (
                    <div key={property.id} className="relative group">
                      <button
                        onClick={() => goToProperty(property.slug)}
                        className="w-full cursor-pointer text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#C6A15B]"
                        aria-label={`View ${property.title}`}
                      >
                        <div className="aspect-[4/3] overflow-hidden bg-[#E9EEF2]">
                          <img
                            src={imageUrl(property.image, "w=320&h=240&fit=crop&auto=format")}
                            alt={property.alt}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                            decoding="async"
                            onError={handleImageError}
                          />
                        </div>
                        <p style={{ fontFamily: "var(--font-display)" }} className="text-sm text-foreground mt-1.5 truncate">
                          {property.title}
                        </p>
                        <p style={{ fontFamily: "var(--font-body)" }} className="text-xs text-muted-foreground">
                          {property.formattedPrice}
                        </p>
                      </button>
                      <button
                        onClick={() => toggleSavedProperty(property)}
                        aria-label={`Remove ${property.title} from saved properties`}
                        className="absolute top-2 right-2 w-8 h-8 bg-white/85 flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer hover:bg-white transition-colors"
                      >
                        <X size={13} aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {activeTab === "inspection" && inspectionList.length > 0 && (
              <div
                className="border-t border-border p-5 space-y-3 bg-white flex-shrink-0"
                style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
              >
                <a
                  href={WA.inspectionList(whatsappLines)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] text-white flex items-center justify-center gap-2 py-4 text-sm uppercase tracking-widest hover:bg-[#1ebe57] transition-colors min-h-[52px]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  <MessageCircle size={17} aria-hidden="true" /> Request Details
                </a>
                <button
                  onClick={clearInspectionList}
                  className="w-full text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer text-center py-2 min-h-[36px]"
                  style={{ fontFamily: "var(--font-body)" }}
                >
                  Clear inspection list
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
