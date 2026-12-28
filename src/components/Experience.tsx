import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      data-reveal-section
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <SectionHeading
        index="02"
        title="Experience"
        description="Internships spanning production RAG pipelines on GCP and cross-platform mobile application development."
      />

      <div data-timeline-wrap className="relative pl-7 sm:pl-10">
        {/* Static track line */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-[var(--border-strong)] sm:left-[9px]"
        />
        {/* GSAP scroll-scrubbed accent progress line */}
        <div
          aria-hidden="true"
          data-timeline-spine
          className="absolute top-2 bottom-2 left-[7px] w-[1.5px] origin-top bg-[var(--accent)] sm:left-[9px]"
          style={{ transform: "scaleY(0)" }}
        />

        <ol className="space-y-8 sm:space-y-10">
          {portfolio.experience.map((item) => (
            <li key={item.id} data-reveal-item className="relative">
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className="absolute top-6 -left-7 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--accent-border)] bg-[var(--bg)] sm:-left-10 sm:h-5 sm:w-5"
              >
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>

              <article className="card-surface rounded-2xl p-6 sm:p-7">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[var(--ink)] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-[var(--accent)]">
                      {item.company}
                    </p>
                  </div>
                  <time className="shrink-0 font-mono text-xs text-[var(--ink-muted)]">
                    {item.period}
                  </time>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)] opacity-75"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
