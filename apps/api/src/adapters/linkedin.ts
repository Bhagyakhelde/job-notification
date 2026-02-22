import type { JobInsert } from "../db/schema.js";

/**
 * LinkedIn jobs via third-party API (e.g. Proxycurl, SociaVault).
 * Set LINKEDIN_API_KEY and optionally LINKEDIN_API_BASE to enable.
 * Without key, returns [] so ingestion continues for other sources.
 */
export async function fetchLinkedInJobs(opts?: {
  query?: string;
  location?: string;
  limit?: number;
}): Promise<JobInsert[]> {
  const apiKey = process.env.LINKEDIN_API_KEY;
  const base = process.env.LINKEDIN_API_BASE || "https://api.proxycurl.com";
  if (!apiKey) return [];

  const query = opts?.query ?? "software";
  const location = opts?.location ?? "";
  const limit = Math.min(opts?.limit ?? 30, 100);

  try {
    const params = new URLSearchParams({ keywords: query });
    if (location) params.set("location", location);
    const url = `${base}/linkedin/job-search?${params.toString()}`;
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${apiKey}` },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { jobs?: Array<Record<string, unknown>> };
    const list = data.jobs ?? [];
    return list.slice(0, limit).map((j: Record<string, unknown>) => ({
      external_id: String(j.id ?? j.job_id ?? Math.random().toString(36)),
      source: "linkedin" as const,
      title: String(j.title ?? "Job"),
      company: String(j.company?.name ?? j.company_name ?? "Company"),
      location: String(j.location ?? "—"),
      description: j.description ? String(j.description).slice(0, 2000) : null,
      source_url: String(j.url ?? j.link ?? "#"),
      application_url: String(j.apply_url ?? j.url ?? j.link ?? "#"),
      posted_at: j.posted_at ? new Date(String(j.posted_at)).toISOString() : null,
    }));
  } catch {
    return [];
  }
}
