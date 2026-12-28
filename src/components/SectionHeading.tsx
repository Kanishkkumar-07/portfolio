interface SectionHeadingProps {
  index: string;
  title: string;
  description?: string;
}

export function SectionHeading({ index, title, description }: SectionHeadingProps) {
  return (
    <div className="mb-10 sm:mb-12">
      <div className="flex items-baseline gap-3.5" data-reveal-heading>
        <span className="font-mono text-xs font-medium tracking-wider text-[var(--accent)]">
          {index}
        </span>
        <h2 className="font-serif text-3xl font-medium tracking-tight text-[var(--ink)] sm:text-4xl">
          {title}
        </h2>
      </div>
      <div
        aria-hidden="true"
        data-reveal-rule
        className="mt-4 h-px w-full bg-[var(--border)]"
      />
      {description && (
        <p
          data-reveal-heading
          className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base"
        >
          {description}
        </p>
      )}
    </div>
  );
}
