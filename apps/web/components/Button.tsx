import { forwardRef } from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
  asChild?: boolean;
  href?: string;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", children, ...props }, ref) => {
    const base =
      "inline-flex items-center justify-center rounded-button px-5 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-brand-bg disabled:opacity-50";
    const variants = {
      primary:
        "bg-brand-accent text-brand-bg hover:bg-brand-accent-hover active:opacity-90",
      secondary:
        "border border-brand-border bg-transparent text-brand-text hover:bg-brand-surface",
      ghost:
        "bg-transparent text-brand-text-muted hover:text-brand-text hover:bg-brand-surface",
    };
    return (
      <button
        ref={ref}
        className={`${base} ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "secondary" | "ghost";
}) {
  const base =
    "inline-flex items-center justify-center rounded-button px-5 py-2.5 text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-brand-accent focus:ring-offset-2 focus:ring-offset-brand-bg";
  const variants = {
    primary:
      "bg-brand-accent text-brand-bg hover:bg-brand-accent-hover active:opacity-90",
    secondary:
      "border border-brand-border bg-transparent text-brand-text hover:bg-brand-surface",
    ghost:
      "bg-transparent text-brand-text-muted hover:text-brand-text hover:bg-brand-surface",
  };
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
