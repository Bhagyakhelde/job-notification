"use client";

import { useState, useEffect, useCallback } from "react";
import { Header } from "@/components/Header";
import { Section } from "@/components/Section";
import { JobCard } from "@/components/JobCard";
import { ButtonLink } from "@/components/Button";
import { getSavedJobs, removeSavedJob, type SavedJob } from "@/lib/saved-jobs";

export default function SavedPage() {
  const [jobs, setJobs] = useState<SavedJob[]>([]);

  const refresh = useCallback(() => setJobs(getSavedJobs()), []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen">
        <Section id="saved" label="Saved" title="Saved jobs">
          <p className="text-brand-text-muted mb-6">
            Jobs you saved from the board. Stored in this browser only — no account.
          </p>
          {jobs.length === 0 ? (
            <div className="rounded-card border border-brand-border bg-brand-surface p-spacing-card text-center py-12">
              <p className="text-brand-text-muted mb-4">No saved jobs yet.</p>
              <ButtonLink href="/#jobs" variant="primary">
                Browse today&apos;s jobs
              </ButtonLink>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map((job) => (
                <JobCard
                  key={`${job.source}-${job.external_id}`}
                  job={job}
                  onRemove={() => {
                    removeSavedJob(job.id);
                    refresh();
                  }}
                />
              ))}
            </div>
          )}
        </Section>
      </main>
    </>
  );
}
