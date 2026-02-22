import { Card } from "@/components/Card";
import { Button } from "@/components/Button";

export function JobCardPlaceholder() {
  return (
    <Card as="article" className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="min-w-0">
        <p className="font-display text-lg text-brand-text">Job title (placeholder)</p>
        <p className="text-sm text-brand-text-muted mt-0.5">Company name</p>
        <p className="text-xs text-brand-text-muted mt-1">Location · Source</p>
      </div>
      <div className="flex-shrink-0">
        <Button variant="primary" disabled>
          Apply
        </Button>
      </div>
    </Card>
  );
}
