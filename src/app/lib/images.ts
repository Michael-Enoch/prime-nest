import type { SyntheticEvent } from "react";

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg width="600" height="800" viewBox="0 0 600 800" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Property image unavailable"><rect width="600" height="800" fill="#F3F5F7"/><rect x="76" y="132" width="448" height="380" rx="0" fill="none" stroke="#C6A15B" stroke-width="6" opacity=".8"/><path d="M150 505V310L300 205l150 105v195" fill="none" stroke="#0E2436" stroke-width="10" stroke-linejoin="round"/><path d="M236 505V382h128v123" fill="none" stroke="#0E2436" stroke-width="10"/><path d="M194 330h72M334 330h72" stroke="#C6A15B" stroke-width="8" stroke-linecap="square"/><text x="300" y="620" text-anchor="middle" fill="#0E2436" font-family="Georgia, serif" font-size="30">PrimeNest Realty</text><text x="300" y="660" text-anchor="middle" fill="#66737F" font-family="Arial, sans-serif" font-size="18">Property image placeholder</text></svg>'
  );

export function imageUrl(src: string, params: string): string {
  if (src.startsWith("data:")) return src;
  const separator = src.includes("?") ? "&" : "?";
  return `${src}${separator}${params}`;
}

export function handleImageError(event: SyntheticEvent<HTMLImageElement>) {
  const image = event.currentTarget;
  image.onerror = null;
  image.src = FALLBACK_IMAGE;
}
