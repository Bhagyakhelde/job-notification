import { forwardRef } from "react";

export const Card = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & { as?: "div" | "article" }
>(function Card({ className = "", as: Component = "div", ...props }, ref) {
  return (
    <Component
      ref={ref as React.Ref<HTMLDivElement>}
      className={`rounded-card border border-brand-border bg-brand-surface p-spacing-card ${className}`}
      {...props}
    />
  );
});

export function CardTitle({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={`font-display text-lg font-normal text-brand-text ${className}`}
      {...props}
    />
  );
}

export function CardDescription({
  className = "",
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={`mt-1 text-sm text-brand-text-muted leading-relaxed ${className}`}
      {...props}
    />
  );
}
