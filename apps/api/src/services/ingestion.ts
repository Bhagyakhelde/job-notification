import { getDb } from "../db/migrate.js";
import { insertJobs } from "../db/jobs.js";
import { fetchIndeedJobs } from "../adapters/indeed.js";
import { fetchLinkedInJobs } from "../adapters/linkedin.js";
import { fetchNaukriJobs } from "../adapters/naukri.js";
import { withRetry } from "../lib/retry.js";
import type { JobInsert } from "../db/schema.js";

function normalize(s: string): string {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

/** Cross-source dedupe: one job per (title, company), prefer order linkedin > indeed > naukri */
function dedupeJobs(jobs: JobInsert[]): JobInsert[] {
  const seen = new Map<string, JobInsert>();
  const order = ["linkedin", "indeed", "naukri"];
  for (const job of jobs) {
    const key = `${normalize(job.title)}|${normalize(job.company)}`;
    const existing = seen.get(key);
    const existingOrder = existing ? order.indexOf(existing.source) : -1;
    const jobOrder = order.indexOf(job.source);
    if (!existing || jobOrder < existingOrder) seen.set(key, job);
  }
  return Array.from(seen.values());
}

export async function runIngestion(): Promise<{
  indeed: number;
  linkedin: number;
  naukri: number;
}> {
  const db = getDb();

  const results = { indeed: 0, linkedin: 0, naukri: 0 };

  const all: JobInsert[] = [];

  try {
    const indeedJobs = await withRetry(
      () =>
        fetchIndeedJobs({
          query: "software developer",
          location: "India",
          limit: 30,
        }),
      { attempts: 3, delayMs: 2000 }
    );
    results.indeed = indeedJobs.length;
    all.push(...indeedJobs);
  } catch (err) {
    console.error("Indeed ingestion failed:", err);
  }

  try {
    const linkedinJobs = await withRetry(
      () =>
        fetchLinkedInJobs({
          query: "software",
          location: "India",
          limit: 30,
        }),
      { attempts: 2, delayMs: 1000 }
    );
    results.linkedin = linkedinJobs.length;
    all.push(...linkedinJobs);
  } catch (err) {
    console.error("LinkedIn ingestion failed:", err);
  }

  try {
    const naukriJobs = await withRetry(
      () =>
        fetchNaukriJobs({
          query: "software developer",
          location: "India",
          limit: 30,
        }),
      { attempts: 2, delayMs: 1000 }
    );
    results.naukri = naukriJobs.length;
    all.push(...naukriJobs);
  } catch (err) {
    console.error("Naukri ingestion failed:", err);
  }

  let toInsert = dedupeJobs(all);
  if (toInsert.length === 0 && process.env.NODE_ENV !== "production") {
    toInsert = [
      {
        external_id: "demo-1",
        source: "indeed" as const,
        title: "Software Developer (demo)",
        company: "Demo Company",
        location: "India",
        description: "Run ingestion with Indeed RSS available to see real jobs.",
        source_url: "https://www.indeed.com",
        application_url: "https://www.indeed.com",
        posted_at: new Date().toISOString(),
      },
    ];
  }
  insertJobs(db, toInsert);
  if (typeof (db as { save?: () => void }).save === "function") {
    (db as { save: () => void }).save();
  }

  return results;
}
