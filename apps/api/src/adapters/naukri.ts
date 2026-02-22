import type { JobInsert } from "../db/schema.js";

/**
 * Naukri jobs via third-party API (e.g. ScrapingBee, ScrapeIt).
 * Set NAUKRI_API_KEY and NAUKRI_API_BASE to enable.
 * Without key, returns [] so ingestion continues for other sources.
 */
export async function fetchNaukriJobs(opts?: {
  query?: string;
  location?: string;
  limit?: number;
}): Promise<JobInsert[]> {
  const apiKey = process.env.NAUKRI_API_KEY;
  const base = process.env.NAUKRI_API_BASE || "https://app.scrapingbee.com/api/v1";
  if (!apiKey) return [];

  const query = (opts?.query ?? "software developer").replace(/\s+/g, "-");
  const limit = Math.min(opts?.limit ?? 30, 100);

  try {
    // Third-party Naukri scraper/API: adjust target URL per provider (e.g. ScrapingBee, GetOdata)
    const path = query ? `/${query}-jobs` : "/jobs";
    const target = encodeURIComponent(`https://www.naukri.com${path}`);
    const url = `${base}/?api_key=${apiKey}&url=${target}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const html = await res.text();
    if (!html || html.length < 100) return [];
    // Stub: real integration would parse HTML or use provider's JSON API and map to JobInsert[]
    // See plan: use third-party Naukri job APIs (ScrapingBee, ScrapeIt, GetOdata) for structured data
    return [];
  } catch {
    return [];
  }
}
