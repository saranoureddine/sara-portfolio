# Sara Nour Eddine — Software Engineering Portfolio

Personal portfolio for Sara Nour Eddine, a software engineer focused on full-stack development, backend engineering, enterprise systems, and applied artificial intelligence.

## Technology stack

- Next.js App Router
- React and TypeScript
- Tailwind CSS v4 and CSS modules
- Geist and Geist Mono typography
- SVG-based technical illustrations and responsive CSS animations

## Portfolio features

- Responsive hero with an animated Python code editor
- About, professional experience, featured projects, and professional contributions
- Technical skills represented across frontend, backend, data, and applied AI layers
- Academic Blueprint education section
- Animated Contact Portal with email, LinkedIn, GitHub, and CV actions
- Scroll-aware navigation, reduced-motion support, and keyboard-visible focus states
- Featured project case-study actions intentionally disabled for Version 1.0 until the detailed pages are complete

## Local development

Use Node.js 22 or newer and npm:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npm run lint
npx tsc --noEmit
npm run build
git diff --check
```

## Public-release notes

- The downloadable CV is stored at `public/Sara_noureddine_cv.pdf`.
- Project and research imagery is retained with the existing attribution and reconstructed-visualization captions.
- Case-study data and reusable components remain in the repository, but their Version 1.0 actions are disabled through `FEATURED_CASE_STUDIES_ENABLED` in `components/projects-data.ts`.
- Do not commit `.env*`, `.next`, `out`, `build`, `node_modules`, credentials, or temporary files; these are covered by `.gitignore`.
