import { ArrowDownRight, Download, Github, Linkedin, MapPin } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      data-hero-section
      className="relative mx-auto max-w-5xl px-5 pt-14 pb-20 sm:px-8 sm:pt-24 sm:pb-28"
    >
      {/* Subtle masked grid accent behind hero */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-x-0 -top-16 bottom-0 -z-10 opacity-45 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,#000_25%,transparent_100%)]"
      />

      <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-10">
        <div>
          <div
            data-hero-item
            className="mb-6 inline-flex items-center gap-2 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs text-[var(--accent)]"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
            />
            <span>{portfolio.profile.availability}</span>
          </div>

          <h1
            data-hero-item
            className="font-serif text-5xl font-medium tracking-tight text-[var(--ink)] sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]"
          >
            {portfolio.profile.name}
          </h1>

          <p
            data-hero-item
            className="mt-5 max-w-xl text-lg leading-relaxed font-normal text-[var(--ink-secondary)] sm:text-xl"
          >
            {portfolio.profile.headline}
          </p>

          <p
            data-hero-item
            className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-[0.95rem]"
          >
            {portfolio.profile.intro}
          </p>

          <div data-hero-item className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] dark:text-[#06211e]"
            >
              View Projects
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href={portfolio.profile.resumeUrl}
              download={portfolio.profile.resumeFileName}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div
            aria-hidden="true"
            data-hero-rule
            className="mt-10 h-px w-full max-w-xl bg-[var(--border)]"
          />

          <div
            data-hero-item
            className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[var(--ink-muted)] sm:text-sm"
          >
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              {portfolio.profile.location}
            </span>
            <a
              href={portfolio.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={portfolio.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[var(--accent)]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              LinkedIn
            </a>
          </div>
        </div>

        {/* Minimal editorial summary card — purely resume facts */}
        <aside
          data-hero-card
          aria-label="Profile snapshot"
          className="card-surface relative rounded-2xl p-6 sm:p-7"
        >
          <div className="mb-5 flex items-center justify-between">
            <span className="font-mono text-[11px] tracking-widest text-[var(--ink-muted)] uppercase">
              Snapshot
            </span>
            <span
              data-hero-float
              aria-hidden="true"
              className="inline-flex h-2 w-2 rounded-full bg-[var(--accent)]"
            />
          </div>

          <dl className="space-y-4">
            <div className="border-b border-[var(--border)] pb-3.5">
              <dt className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                University
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                VIT Chennai
              </dd>
              <dd className="text-xs text-[var(--ink-muted)]">
                B.Tech CSE · 2023 – 2027
              </dd>
            </div>
            <div className="border-b border-[var(--border)] pb-3.5">
              <dt className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                Academic Standing
              </dt>
              <dd className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
                8.41 <span className="font-sans text-sm text-[var(--ink-muted)]">/ 10 CGPA</span>
              </dd>
            </div>
            <div className="border-b border-[var(--border)] pb-3.5">
              <dt className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                Recent Experience
              </dt>
              <dd className="mt-1 text-sm font-medium text-[var(--ink)]">
                Cloudside Technologies
              </dd>
              <dd className="text-xs text-[var(--ink-muted)]">
                SWE Intern · RAG on GCP
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                Core Stack
              </dt>
              <dd className="mt-2 flex flex-wrap gap-1.5">
                {["Python", "FastAPI", "Next.js", "Qdrant", "Docker", "GCP"].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--ink-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
