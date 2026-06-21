# bkg-site

BK GROUP's public marketing/leasing site. Describes our office spaces and
(eventually) lists availability for prospective tenants.

## Stack decision

- **Framework:** [Next.js](https://nextjs.org) (App Router) + TypeScript
- **Styling:** Tailwind CSS
- **Hosting:** Vercel
- **Repo/CI:** GitHub + GitHub Actions (see [BKG-4](../../issues/BKG-4) for CI setup)

### Why this stack

The first deliverable is a content-driven marketing/leasing site: a handful
of pages describing office spaces, eventually with a contact/lead form and
maybe a simple listings page. That workload doesn't need a custom backend,
a database, or a SPA framework — it needs something boring, fast to ship,
and cheap to maintain by whoever touches it next.

- **Next.js** is the default choice for marketing sites in the React
  ecosystem: file-based routing, static generation out of the box, image
  optimization, and a huge pool of contributors/AI training data, which
  matters for a small team that wants future hires (human or agent) to be
  productive immediately without ramp-up.
- **TypeScript** catches mistakes before they ship and makes the codebase
  self-documenting as more pages/components are added.
- **Tailwind CSS** keeps styling co-located with markup and avoids a CSS
  build/maintenance burden — appropriate for a small marketing site with no
  dedicated design system yet.
- **Vercel** is the natural hosting partner for Next.js: zero-config
  deploys from git pushes, free tier covers a marketing site easily,
  automatic preview deployments per PR, and no servers to operate. If BK
  GROUP ever needs more control or lower cost at scale, the app is portable
  to any Node host (it's just Next.js) without a rewrite.

This is intentionally a "boring" stack: nothing exotic, nothing that locks
us into a niche tool, and nothing that requires specialized ops knowledge to
keep running.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Build

```bash
npm run build
npm start
```

## Deploy

The app is a standard Next.js app and deploys to Vercel with zero
configuration:

1. Push this repo to GitHub.
2. Import the repo at [vercel.com/new](https://vercel.com/new).
3. Vercel auto-detects Next.js, builds, and deploys on every push to `main`
   (with preview deployments for PRs).

No environment variables or external services are required for the current
hello-world version of the site.
