import { XMLParser } from "fast-xml-parser";
import type { JobInsert } from "../db/schema.js";

const RSS_BASE = "https://rss.indeed.com/rss";

interface IndeedRssItem {
  title?: string;
  link?: string;
  description?: string;
  pubDate?: string;
  "dc:date"?: string;
  "indeed:company"?: string;
  "indeed:location"?: string;
  company?: string;
  location?: string;
}

function parsePubDate(pubDate: string | undefined): string | null {
  if (!pubDate) return null;
  try {
    const d = new Date(pubDate);
    return isNaN(d.getTime()) ? null : d.toISOString();
  } catch {
    return null;
  }
}

function extractExternalId(link: string): string {
  try {
    const u = new URL(link);
    const jk = u.searchParams.get("jk");
    if (jk) return jk;
    return link.slice(-64) || link;
  } catch {
    return link;
  }
}

export async function fetchIndeedJobs(opts: {
  query?: string;
  location?: string;
  limit?: number;
}): Promise<JobInsert[]> {
  const { query = "software engineer", location = "", limit = 50 } = opts;
  const params = new URLSearchParams();
  params.set("q", query);
  if (location) params.set("l", location);
  const url = `${RSS_BASE}?${params.toString()}`;
  const res = await fetch(url, { headers: { "User-Agent": "JobTracker/1.0" } });
  if (!res.ok) throw new Error(`Indeed RSS failed: ${res.status}`);
  const xml = await res.text();
  const parser = new XMLParser({ ignoreAttributes: false });
  const parsed = parser.parse(xml);
  const channel = parsed?.rss?.channel;
  if (!channel) return [];
  let items = channel.item;
  if (!items) return [];
  if (!Array.isArray(items)) items = [items];
  const jobs: JobInsert[] = [];
  for (const item of items.slice(0, limit)) {
    const i = item as IndeedRssItem;
    const link = i.link ?? "";
    const title = (i.title ?? "").trim();
    if (!title || !link) continue;
    const company = (i["indeed:company"] ?? i.company ?? "").trim() || "Company";
    const locationStr = (i["indeed:location"] ?? i.location ?? "").trim() || "—";
    jobs.push({
      external_id: extractExternalId(link),
      source: "indeed",
      title,
      company,
      location: locationStr,
      description: (i.description ?? "").slice(0, 2000) || null,
      source_url: link,
      application_url: link,
      posted_at: parsePubDate(i.pubDate ?? i["dc:date"]),
    });
  }
  return jobs;
}
