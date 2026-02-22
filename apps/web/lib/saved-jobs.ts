const STORAGE_KEY = "job-tracker-saved";

export type SavedJob = {
  id: number;
  external_id: string;
  source: "linkedin" | "indeed" | "naukri";
  title: string;
  company: string;
  location: string;
  source_url: string;
  application_url: string | null;
};

export function getSavedJobIds(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as SavedJob[];
    return Array.isArray(arr) ? arr.map((j) => j.id) : [];
  } catch {
    return [];
  }
}

export function getSavedJobs(): SavedJob[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const arr = JSON.parse(raw) as SavedJob[];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

export function saveJob(job: SavedJob): void {
  const list = getSavedJobs();
  if (list.some((j) => j.id === job.id)) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...list, job]));
}

export function removeSavedJob(id: number): void {
  const list = getSavedJobs().filter((j) => j.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

export function isJobSaved(id: number): boolean {
  return getSavedJobIds().includes(id);
}
