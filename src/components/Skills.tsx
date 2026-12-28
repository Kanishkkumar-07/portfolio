import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      data-reveal-section
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <SectionHeading
        index="04"
        title="Skills"
        description="Core disciplines and technologies I focus on across engineering, AI, cloud, and data."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skills.map((group) => (
          <div
            key={group.title}
            data-reveal-item
            className="card-surface flex flex-col rounded-2xl p-6 sm:p-7"
          >
            <div className="border-b border-[var(--border)] pb-3">
              <h3 className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--accent)] uppercase">
                {group.title}
              </h3>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium tracking-wide text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
