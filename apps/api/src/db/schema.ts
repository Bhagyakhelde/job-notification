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

export interface JobInsert {
  external_id: string;
  source: JobSource;
  title: string;
  company: string;
  location: string;
  description: string | null;
  source_url: string;
  application_url: string | null;
  posted_at: string | null;
}
