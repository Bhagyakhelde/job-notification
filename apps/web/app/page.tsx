import { Header } from "@/components/Header";
import { Section } from "@/components/Section";
import { Card, CardTitle, CardDescription } from "@/components/Card";
import { ButtonLink } from "@/components/Button";
import { JobList } from "@/components/JobList";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero */}
        <section className="min-h-[85vh] flex flex-col justify-center px-6 mx-auto max-w-6xl">
          <p className="section-label mb-4">I</p>
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-normal text-brand-text leading-tight max-w-3xl">
            Fresh jobs every day. No sign-up.
          </h1>
          <p className="mt-6 text-lg text-brand-text-muted max-w-xl leading-relaxed">
            We aggregate the latest openings from LinkedIn, Naukri, and Indeed.
            One place. Updated daily. Apply on the source site with one click.
          </p>
          <div className="mt-10">
            <ButtonLink href="#jobs" variant="primary">
              View today&apos;s jobs
            </ButtonLink>
          </div>
        </section>

        {/* How it works */}
        <Section
          id="how-it-works"
          label="II"
          title="How it works"
        >
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <Card as="article">
              <span className="text-brand-text-muted text-sm font-medium">01</span>
              <CardTitle className="mt-2">Browse</CardTitle>
              <CardDescription>
                See the latest jobs from LinkedIn, Naukri, and Indeed in one feed. Filter by source or scroll through.
              </CardDescription>
            </Card>
            <Card as="article">
              <span className="text-brand-text-muted text-sm font-medium">02</span>
              <CardTitle className="mt-2">Apply there</CardTitle>
              <CardDescription>
                Click Apply to open the job on the original site. You complete the application where it was posted.
              </CardDescription>
            </Card>
            <Card as="article">
              <span className="text-brand-text-muted text-sm font-medium">03</span>
              <CardTitle className="mt-2">No account</CardTitle>
              <CardDescription>
                No registration or login. Use the board anonymously. Jobs are refreshed every day.
              </CardDescription>
            </Card>
          </div>
        </Section>

        {/* Today's jobs */}
        <Section id="jobs" label="III" title="Today's jobs">
          <p className="text-brand-text-muted mb-6">
            Jobs updated daily from LinkedIn, Naukri, and Indeed.
          </p>
          <JobList />
        </Section>

        {/* Footer */}
        <footer className="border-t border-brand-border py-spacing-section">
          <div className="mx-auto max-w-6xl px-6 text-center text-sm text-brand-text-muted">
            Job Tracker — Aggregated jobs. No login. Apply on source sites.
          </div>
        </footer>
      </main>
    </>
  );
}
