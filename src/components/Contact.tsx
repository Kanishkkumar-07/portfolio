"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { portfolio } from "@/data/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(portfolio.profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback: leave mailto link clickable
    }
  };

  return (
    <section
      id="contact"
      data-reveal-section
      className="mx-auto max-w-5xl px-5 pt-16 pb-24 sm:px-8 sm:pt-24 sm:pb-32"
    >
      <SectionHeading
        index="06"
        title="Contact"
        description="I am open to software engineering roles and internships across web, backend, AI/RAG, and cloud on GCP. Feel free to reach out directly."
      />

      <div
        data-reveal-item
        className="card-surface rounded-2xl p-6 sm:p-10"
      >
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="font-mono text-xs tracking-wider text-[var(--accent)] uppercase">
              Direct Email
            </p>
            <a
              href={`mailto:${portfolio.profile.email}`}
              className="mt-2 inline-block break-all font-serif text-2xl font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)] sm:text-3xl"
            >
              {portfolio.profile.email}
            </a>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${portfolio.profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] dark:text-[#06211e]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Send an Email
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                aria-live="polite"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Email
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <a
              href={portfolio.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3.5 transition-all duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--surface)]"
            >
              <span className="flex items-center gap-3">
                <Linkedin
                  className="h-4 w-4 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-sm font-medium text-[var(--ink)]">
                    LinkedIn
                  </span>
                  <span className="block font-mono text-[11px] text-[var(--ink-muted)]">
                    /in/{portfolio.profile.linkedinLabel}
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                aria-hidden="true"
              />
            </a>

            <a
              href={portfolio.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3.5 transition-all duration-200 hover:border-[var(--accent-border)] hover:bg-[var(--surface)]"
            >
              <span className="flex items-center gap-3">
                <Github
                  className="h-4 w-4 text-[var(--accent)]"
                  aria-hidden="true"
                />
                <span>
                  <span className="block text-sm font-medium text-[var(--ink)]">
                    GitHub
                  </span>
                  <span className="block font-mono text-[11px] text-[var(--ink-muted)]">
                    @{portfolio.profile.githubHandle}
                  </span>
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)]"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
