import { Award, GraduationCap, Languages } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      data-reveal-section
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <SectionHeading index="05" title="Education & Certifications" />

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Education column */}
        <div data-reveal-item className="space-y-4">
          <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            <span>Education</span>
          </div>

          {portfolio.education.map((edu) => (
            <article key={edu.institution} className="card-surface rounded-2xl p-6">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="font-serif text-xl font-medium text-[var(--ink)]">
                  {edu.institution}
                </h3>
                <time className="shrink-0 font-mono text-[11px] text-[var(--ink-muted)]">
                  {edu.period}
                </time>
              </div>
              <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{edu.degree}</p>
              <p className="mt-3 inline-flex rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent)]">
                {edu.score}
              </p>
            </article>
          ))}
        </div>

        {/* Certifications & Languages column */}
        <div data-reveal-item className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Certifications</span>
            </div>

            <div className="card-surface divide-y divide-[var(--border)] rounded-2xl">
              {portfolio.certifications.map((cert) => (
                <div key={cert.title} className="p-5 sm:p-6">
                  <h3 className="text-sm font-medium leading-snug text-[var(--ink)] sm:text-[0.95rem]">
                    {cert.title}
                  </h3>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[var(--ink-muted)]">
                    <span>{cert.issuer}</span>
                    <span aria-hidden="true">·</span>
                    <time className="font-mono">{cert.date}</time>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-medium tracking-wider text-[var(--accent)] uppercase">
              <Languages className="h-4 w-4" aria-hidden="true" />
              <span>Languages</span>
            </div>
            <div className="card-surface flex flex-wrap gap-3 rounded-2xl p-5">
              {portfolio.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="inline-flex items-baseline gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2"
                >
                  <span className="text-sm font-medium text-[var(--ink)]">{lang.name}</span>
                  <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                    {lang.proficiency}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
