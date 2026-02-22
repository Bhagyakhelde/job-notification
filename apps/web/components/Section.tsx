type SectionProps = React.HTMLAttributes<HTMLElement> & {
  label?: string;
  title: string;
  children: React.ReactNode;
};

export function Section({
  label,
  title,
  children,
  className = "",
  id,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-section mx-auto max-w-6xl px-6 ${className}`}
      {...props}
    >
      {label && (
        <p className="section-label mb-2" aria-hidden>
          {label}
        </p>
      )}
      <h2 className="font-display text-2xl md:text-3xl font-normal text-brand-text mb-block">
        {title}
      </h2>
      {children}
    </section>
  );
}
