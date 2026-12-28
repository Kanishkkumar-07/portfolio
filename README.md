# Kanishk Kumar — Portfolio

A minimal, responsive personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **GSAP** (respecting `prefers-reduced-motion`). Ready for zero-config deployment on **Vercel**.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To verify the production build:

```bash
npm run build
npm run start
```

## Edit Content

**All portfolio content lives in one file:**

`src/data/portfolio.ts`

Update your bio, experience, projects, tech stacks, links, skills, education, certifications, or final Vercel URL (`siteUrl`) there.

### Remaining TODOs to Fill In

1. **Resume PDF:** Place your chosen resume PDF at `public/resume.pdf` so the **Download Resume** button serves it directly.
2. **Project Links:** Add `githubUrl` and `demoUrl` values for each project in `src/data/portfolio.ts` (currently `null`, shown gracefully as `Repo soon` / `Demo soon`).
3. **NetGuard IDS recall %:** Insert the exact recall percentage in `src/data/portfolio.ts` if you want it displayed (it was omitted in the source PDF text).
4. **Live Site URL:** After deploying on Vercel, update `siteUrl` in `src/data/portfolio.ts` for accurate SEO sitemap/Open Graph canonical URLs.

## Redeploying on Vercel

After editing `src/data/portfolio.ts` or replacing `public/resume.pdf`:

```bash
git add .
git commit -m "Update portfolio content"
git push
```

Vercel automatically builds and deploys every push to `main`.
