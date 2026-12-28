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
        description="Languages, frameworks, cloud platforms, and AI/data tooling drawn directly from my coursework, internships, and projects."
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.skills.map((group) => (
          <div
            key={group.title}
            data-reveal-item
            className="card-surface rounded-2xl p-6"
          >
            <h3 className="font-mono text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
              {group.title}
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--ink)]"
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
