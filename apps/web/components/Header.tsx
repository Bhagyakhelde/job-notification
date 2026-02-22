import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-brand-border bg-brand-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-display text-xl font-normal text-brand-text hover:text-brand-accent transition-colors"
        >
          Job Tracker
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/#jobs"
            className="text-sm text-brand-text-muted hover:text-brand-text transition-colors"
          >
            Today&apos;s jobs
          </Link>
          <Link
            href="/saved"
            className="text-sm text-brand-text-muted hover:text-brand-text transition-colors"
          >
            Saved
          </Link>
          <Link
            href="/#how-it-works"
            className="text-sm text-brand-text-muted hover:text-brand-text transition-colors"
          >
            How it works
          </Link>
        </nav>
      </div>
    </header>
  );
}
