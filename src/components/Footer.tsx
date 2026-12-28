import { ArrowUp } from "lucide-react";
import { portfolio } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 py-8 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center sm:px-8">
        <p>
          © {new Date().getFullYear()} {portfolio.profile.name}. Built with Next.js, Tailwind CSS, and GSAP.
        </p>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
        >
          Back to top
          <ArrowUp className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
