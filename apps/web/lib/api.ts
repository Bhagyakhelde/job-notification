const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export type JobSource = "linkedin" | "indeed" | "naukri";

export interface Job {
  id: number;
  external_id: string;
  source: JobSource;
  title: string;
  company: string;
  location: string;
  description: string | null;
  source_url: string;
  application_url: string | null;
  posted_at: string | null;
  fetched_at: string;
}

export interface JobsResponse {
  jobs: Job[];
  total: number;
  lastUpdated?: string | null;
}

export async function fetchJobs(opts: {
  source?: string;
  limit?: number;
  offset?: number;
  freshHours?: number;
}): Promise<JobsResponse> {
  const params = new URLSearchParams();
  if (opts.source) params.set("source", opts.source);
  if (opts.limit != null) params.set("limit", String(opts.limit));
  if (opts.offset != null) params.set("offset", String(opts.offset));
  if (opts.freshHours === 24) params.set("fresh", "24");
  if (opts.freshHours === 168) params.set("fresh", "168");
  const url = `${API_BASE}/api/jobs?${params.toString()}`;
  const res = await fetch(url, { next: { revalidate: 60 } });
  if (!res.ok) throw new Error("Failed to fetch jobs");
  return res.json();
}

export async function fetchJob(id: number): Promise<Job | null> {
  const res = await fetch(`${API_BASE}/api/jobs/${id}`, { next: { revalidate: 60 } });
  if (!res.ok) return null;
  return res.json();
}
