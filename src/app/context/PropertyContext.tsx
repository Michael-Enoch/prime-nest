import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { getPropertyById } from "../services/propertyService";
import type { InspectionListItem, PropertyListing } from "../data/types";

interface PropertyContextValue {
  inspectionList: InspectionListItem[];
  savedProperties: PropertyListing[];
  addToInspectionList: (property: PropertyListing) => void;
  removeFromInspectionList: (propertyId: number) => void;
  clearInspectionList: () => void;
  toggleSavedProperty: (property: PropertyListing) => void;
  isSaved: (propertyId: number) => boolean;
  isInInspectionList: (propertyId: number) => boolean;
  inspectionCount: number;
}

const PropertyContext = createContext<PropertyContextValue | null>(null);

const INSPECTION_STORAGE_KEY = "primestate-inspection-list";
const SAVED_STORAGE_KEY = "primestate-saved-properties";

function readStorage(key: string): unknown {
  if (typeof localStorage === "undefined") return null;

  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Continue in-memory if browser storage is unavailable.
  }
}

function normalizeIds(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<number>();

  return value.flatMap((item): number[] => {
    const id =
      typeof item === "number"
        ? item
        : typeof item === "object" && item !== null && "id" in item
        ? (item as { id?: unknown }).id
        : typeof item === "object" && item !== null && "property" in item
        ? (item as { property?: { id?: unknown } }).property?.id
        : null;

    if (typeof id !== "number" || !Number.isInteger(id) || seen.has(id)) return [];
    if (!getPropertyById(id)) return [];
    seen.add(id);
    return [id];
  });
}

function loadIds(key: string): number[] {
  return normalizeIds(readStorage(key));
}

function idsToProperties(ids: number[]): PropertyListing[] {
  return ids.flatMap((id) => {
    const property = getPropertyById(id);
    return property ? [property] : [];
  });
}

export function PropertyProvider({ children }: { children: ReactNode }) {
  const [inspectionIds, setInspectionIds] = useState<number[]>(() => loadIds(INSPECTION_STORAGE_KEY));
  const [savedIds, setSavedIds] = useState<number[]>(() => loadIds(SAVED_STORAGE_KEY));

  useEffect(() => {
    writeStorage(INSPECTION_STORAGE_KEY, inspectionIds);
  }, [inspectionIds]);

  useEffect(() => {
    writeStorage(SAVED_STORAGE_KEY, savedIds);
  }, [savedIds]);

  const addToInspectionList = useCallback((property: PropertyListing) => {
    setInspectionIds((prev) => (prev.includes(property.id) ? prev : [...prev, property.id]));
  }, []);

  const removeFromInspectionList = useCallback((propertyId: number) => {
    setInspectionIds((prev) => prev.filter((id) => id !== propertyId));
  }, []);

  const clearInspectionList = useCallback(() => setInspectionIds([]), []);

  const toggleSavedProperty = useCallback((property: PropertyListing) => {
    setSavedIds((prev) =>
      prev.includes(property.id) ? prev.filter((id) => id !== property.id) : [...prev, property.id]
    );
  }, []);

  const isSaved = useCallback((propertyId: number) => savedIds.includes(propertyId), [savedIds]);
  const isInInspectionList = useCallback(
    (propertyId: number) => inspectionIds.includes(propertyId),
    [inspectionIds]
  );

  const inspectionList = useMemo(
    () => idsToProperties(inspectionIds).map((property) => ({ property })),
    [inspectionIds]
  );
  const savedProperties = useMemo(() => idsToProperties(savedIds), [savedIds]);

  return (
    <PropertyContext.Provider
      value={{
        inspectionList,
        savedProperties,
        addToInspectionList,
        removeFromInspectionList,
        clearInspectionList,
        toggleSavedProperty,
        isSaved,
        isInInspectionList,
        inspectionCount: inspectionList.length,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
}

export function useProperties() {
  const ctx = useContext(PropertyContext);
  if (!ctx) throw new Error("useProperties must be used inside PropertyProvider");
  return ctx;
}
