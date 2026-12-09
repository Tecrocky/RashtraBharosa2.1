/**
 * Subdomain Detection Utility for Plan A (Single-Codebase Multi-Tenant Architecture)
 *
 * Supports:
 * - tenders.rashtrabharosagroup.com / procure.rashtrabharosagroup.com -> TENDERS portal
 * - careers.rashtrabharosagroup.com / jobs.rashtrabharosagroup.com -> CAREERS portal
 * - media.rashtrabharosagroup.com / press.rashtrabharosagroup.com -> MEDIA portal
 * - Local testing query param: ?subdomain=tenders | careers | media
 */

export type SubdomainType = "root" | "tenders" | "careers" | "media";

export function getActiveSubdomain(): SubdomainType {
  if (typeof window === "undefined") return "root";

  // Check URL query override for easy local development (e.g., localhost:8080/?portal=tenders)
  const urlParams = new URLSearchParams(window.location.search);
  const portalParam = urlParams.get("portal") || urlParams.get("subdomain");
  if (portalParam) {
    const cleanParam = portalParam.toLowerCase();
    if (cleanParam === "tenders" || cleanParam === "procure") return "tenders";
    if (cleanParam === "careers" || cleanParam === "jobs") return "careers";
    if (cleanParam === "media" || cleanParam === "press" || cleanParam === "news") return "media";
  }

  const hostname = window.location.hostname.toLowerCase();

  // Production subdomain detection
  if (hostname.startsWith("tenders.") || hostname.startsWith("procure.")) {
    return "tenders";
  }
  if (hostname.startsWith("careers.") || hostname.startsWith("jobs.")) {
    return "careers";
  }
  if (hostname.startsWith("media.") || hostname.startsWith("press.") || hostname.startsWith("news.")) {
    return "media";
  }

  return "root";
}
