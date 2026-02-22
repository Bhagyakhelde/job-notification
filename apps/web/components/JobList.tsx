"use client";

import { useEffect, useState, useCallback } from "react";
import { fetchJobs, type Job, type JobsResponse, type JobSource } from "@/lib/api";
import { getSavedJobIds, saveJob, type SavedJob } from "@/lib/saved-jobs";
import { JobCard } from "./JobCard";

const SOURCES: { value: "" | JobSource; label: string }[] = [
  { value: "", label: "All" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "indeed", label: "Indeed" },
  { value: "naukri", label: "Naukri" },
];

function formatLastUpdated(iso: string | null | undefined): string {
  if (!iso) return "";
  try {
    const d = new Date(iso);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins} min ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  } catch {
    return "";
  }
}

function jobToSavedJob(job: Job): SavedJob {
  return {
    id: job.id,
    external_id: job.external_id,
    source: job.source,
    title: job.title,
    company: job.company,
    location: job.location,
    source_url: job.source_url,
    application_url: job.application_url,
  };
}

export function JobList() {
  const [data, setData] = useState<JobsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<"" | JobSource>("");
  const [freshOnly, setFreshOnly] = useState(true);
  const [savedIds, setSavedIds] = useState<number[]>([]);

  const refreshSaved = useCallback(() => setSavedIds(getSavedJobIds()), []);

  useEffect(() => {
    refreshSaved();
  }, [refreshSaved]);

  useEffect(() => {
    setLoading(true);
    fetchJobs({
      limit: 50,
      source: source || undefined,
      freshHours: freshOnly ? 24 : undefined,
    })
      .then(setData)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setLoading(false));
  }, [source, freshOnly]);

  if (loading && !data) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="rounded-card border border-brand-border bg-brand-surface p-spacing-card h-24 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error && !data) {
    return (
      <p className="text-brand-text-muted">
        Could not load jobs. Make sure the API is running at{" "}
        {process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm text-brand-text-muted">Source:</span>
        <div className="flex gap-1" role="tablist" aria-label="Filter by source">
          {SOURCES.map(({ value, label }) => (
            <button
              key={value || "all"}
              type="button"
              role="tab"
              aria-selected={source === value}
              onClick={() => setSource(value)}
              className={`rounded-button px-3 py-1.5 text-sm font-medium transition-colors ${
                source === value
                  ? "bg-brand-accent text-brand-bg"
                  : "bg-brand-muted text-brand-text-muted hover:text-brand-text"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-brand-text-muted cursor-pointer">
          <input
            type="checkbox"
            checked={freshOnly}
            onChange={(e) => setFreshOnly(e.target.checked)}
            className="rounded border-brand-border"
          />
          Last 24h
        </label>
        {data?.lastUpdated && (
          <span className="text-xs text-brand-text-muted ml-auto">
            Updated {formatLastUpdated(data.lastUpdated)}
          </span>
        )}
      </div>

      {loading && data ? (
        <div className="space-y-4">
          {data.jobs.slice(0, 3).map((job: Job) => (
            <JobCard
              key={`${job.source}-${job.external_id}`}
              job={job}
              saved={savedIds.includes(job.id)}
              onSave={() => {
                saveJob(jobToSavedJob(job));
                refreshSaved();
              }}
            />
          ))}
          <div className="rounded-card border border-brand-border bg-brand-surface p-spacing-card h-24 animate-pulse" />
        </div>
      ) : !data?.jobs?.length ? (
        <p className="text-brand-text-muted">
          No jobs yet. Run <code className="text-brand-text">npm run ingest</code> in the API to fetch jobs.
        </p>
      ) : (
        <div className="space-y-4">
          {data.jobs.map((job: Job) => (
            <JobCard
              key={`${job.source}-${job.external_id}`}
              job={job}
              saved={savedIds.includes(job.id)}
              onSave={() => {
                saveJob(jobToSavedJob(job));
                refreshSaved();
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
