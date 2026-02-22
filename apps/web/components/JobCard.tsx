"use client";

import { useState, useCallback } from "react";
import type { Job } from "@/lib/api";
import type { SavedJob } from "@/lib/saved-jobs";

type JobCardJob = Job | SavedJob;

function sourceLabel(source: JobCardJob["source"]) {
  return source.charAt(0).toUpperCase() + source.slice(1);
}

function sourceBadgeClass(source: JobCardJob["source"]) {
  switch (source) {
    case "linkedin":
      return "bg-[#0a66c2]/20 text-[#0a66c2]";
    case "indeed":
      return "bg-[#2164f3]/20 text-[#2164f3]";
    case "naukri":
      return "bg-amber-500/20 text-amber-400";
    default:
      return "bg-brand-muted text-brand-text-muted";
  }
}

export function JobCard({
  job,
  saved,
  onSave,
  onRemove,
}: {
  job: JobCardJob;
  saved?: boolean;
  onSave?: () => void;
  onRemove?: () => void;
}) {
  const applyUrl = job.application_url || job.source_url;
  const [copied, setCopied] = useState(false);

  const copyLink = useCallback(() => {
    navigator.clipboard.writeText(applyUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [applyUrl]);

  const shareJob = useCallback(() => {
    if (typeof navigator.share === "function") {
      navigator
        .share({
          title: `${job.title} at ${job.company}`,
          url: applyUrl,
          text: `${job.title} — ${job.company} (${job.location})`,
        })
        .catch(() => copyLink());
    } else {
      copyLink();
    }
  }, [job.title, job.company, job.location, applyUrl, copyLink]);

  return (
    <article className="rounded-card border border-brand-border bg-brand-surface p-spacing-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h3 className="font-display text-lg text-brand-text">{job.title}</h3>
          <span
            className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium ${sourceBadgeClass(job.source)}`}
            aria-label={`Source: ${sourceLabel(job.source)}`}
          >
            {sourceLabel(job.source)}
          </span>
        </div>
        <p className="text-sm text-brand-text-muted mt-0.5">{job.company}</p>
        <p className="text-xs text-brand-text-muted mt-1">{job.location}</p>
      </div>
      <div className="flex-shrink-0 flex items-center gap-2">
        <button
          type="button"
          onClick={copyLink}
          className="text-xs text-brand-text-muted hover:text-brand-text transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent rounded px-2 py-1"
          aria-label="Copy job link"
        >
          {copied ? "Copied" : "Copy link"}
        </button>
        <button
          type="button"
          onClick={shareJob}
          className="text-xs text-brand-text-muted hover:text-brand-text transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent rounded px-2 py-1"
          aria-label="Share job"
        >
          Share
        </button>
        {onSave && (
          <button
            type="button"
            onClick={onSave}
            disabled={saved}
            className="text-xs text-brand-text-muted hover:text-brand-text transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent rounded px-2 py-1 disabled:opacity-60"
            aria-label={saved ? "Saved" : "Save job"}
          >
            {saved ? "Saved" : "Save"}
          </button>
        )}
        {onRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="text-xs text-brand-text-muted hover:text-brand-text transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent rounded px-2 py-1"
            aria-label="Remove from saved"
          >
            Remove
          </button>
        )}
        <a
          href={applyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center rounded-button px-5 py-2.5 text-sm font-medium bg-brand-accent text-brand-bg hover:bg-brand-accent-hover transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-brand-bg"
          aria-label={`Apply on ${sourceLabel(job.source)}`}
        >
          Apply
        </a>
      </div>
    </article>
  );
}
