import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section
      id="about"
      data-reveal-section
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <SectionHeading index="01" title="About" />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr] lg:gap-12">
        <div className="space-y-4">
          {portfolio.about.paragraphs.map((paragraph, idx) => (
            <p
              key={idx}
              data-reveal-item
              className="text-[0.975rem] leading-[1.75] text-[var(--ink-secondary)]"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <dl
          data-reveal-item
          className="card-surface grid grid-cols-2 gap-4 rounded-2xl p-6 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-[var(--border)] lg:p-6"
        >
          {portfolio.about.facts.map((fact) => (
            <div key={fact.label} className="lg:py-3.5 lg:first:pt-0 lg:last:pb-0">
              <dt className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
                {fact.label}
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
