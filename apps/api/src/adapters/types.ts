import type { JobInsert } from "../db/schema.js";

export interface JobAdapter {
  name: string;
  fetchJobs(): Promise<JobInsert[]>;
}
