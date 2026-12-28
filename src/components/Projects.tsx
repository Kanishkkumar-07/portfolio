"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Clock, Github } from "lucide-react";
import { portfolio, type ProjectCategory } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

type FilterValue = "All" | ProjectCategory;

const FILTERS: FilterValue[] = ["All", "AI & Systems", "Data Engineering"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  const visibleProjects =
    activeFilter === "All"
      ? portfolio.projects
      : portfolio.projects.filter((project) => project.category === activeFilter);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !gridRef.current) return;

    const cards = gridRef.current.querySelectorAll<HTMLElement>("[data-project-card]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cards,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.06,
          ease: "power2.out",
          clearProps: "transform",
        }
      );
    }, gridRef);

    return () => ctx.revert();
  }, [activeFilter]);

  return (
    <section
      id="projects"
      data-reveal-section
      className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <SectionHeading
        index="03"
        title="Projects"
        description="Selected engineering work across RAG systems, real-time ML security, computer vision, and data pipelines."
      />

      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        data-reveal-heading
        className="mb-8 inline-flex flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-1"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all duration-200 sm:text-sm ${
                isActive
                  ? "bg-[var(--surface)] text-[var(--accent)] shadow-xs"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Project cards grid */}
      <div
        ref={gridRef}
        className="grid gap-6 md:grid-cols-2"
      >
        {visibleProjects.map((project, index) => {
          const nonFeaturedCount = visibleProjects.filter(
            (item) => !(item.featured && activeFilter === "All")
          ).length;
          const isTrailingOdd =
            nonFeaturedCount % 2 === 1 && index === visibleProjects.length - 1;
          const isWide = Boolean(
            (project.featured && activeFilter === "All") || isTrailingOdd
          );

          return (
            <article
              key={project.id}
              data-reveal-item
              data-project-card
              className={`card-surface group flex flex-col justify-between rounded-2xl p-6 sm:p-7 ${
                isWide ? "md:col-span-2" : ""
              }`}
            >
              <div>
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-medium text-[var(--accent)]">
                        {project.category}
                      </span>
                      {project.year && (
                        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                          {project.year}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-serif text-2xl font-medium tracking-tight text-[var(--ink)] sm:text-[1.7rem]">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Links (graceful TODO indicators when URLs aren't provided yet) */}
                  <div className="flex flex-wrap items-center gap-2">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} GitHub repository`}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Code
                      </a>
                    ) : (
                      <span
                        title="TODO: Add GitHub URL in src/data/portfolio.ts"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-[var(--border-strong)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-muted)]"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        Repo soon
                      </span>
                    )}

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live demo`}
                        className="btn-primary inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-medium"
                      >
                        Live Demo
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        title="TODO: Add live demo URL in src/data/portfolio.ts"
                        className="inline-flex items-center gap-1 rounded-xl border border-dashed border-[var(--border)] px-2.5 py-1.5 font-mono text-[11px] text-[var(--ink-muted)]"
                      >
                        <Clock className="h-3 w-3" aria-hidden="true" />
                        Demo soon
                      </span>
                    )}
                  </div>
                </div>

                {/* Problem + What I Built */}
                <div
                  className={`mt-5 grid gap-5 ${
                    isWide ? "lg:grid-cols-[0.85fr_1.15fr] lg:gap-8" : ""
                  }`}
                >
                  <div>
                    <h4 className="font-mono text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
                      Problem
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.problem}
                    </p>

                    {project.metrics && project.metrics.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.metrics.map((metric) => (
                          <span
                            key={metric}
                            className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                          >
                            {metric}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] font-medium tracking-wider text-[var(--ink-muted)] uppercase">
                      What I Built
                    </h4>
                    <ul className="mt-1.5 space-y-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {project.built.map((point, idx) => (
                        <li key={idx} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)] opacity-75"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Tech stack footer */}
              <div className="mt-6 border-t border-[var(--border)] pt-4">
                <ul className="flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
                  {project.techStack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors group-hover:text-[var(--ink)]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
