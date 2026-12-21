# portfolio

Personal site for Donghao Zeng, live at https://saintsauceee.github.io.

Next.js (static export) + Tailwind CSS v4 + Framer Motion.

## Editing content

Experience, publications, education and awards live in `src/data.ts`.
The intro text is in `src/app/page.tsx`; colours and theme tokens are in `src/app/globals.css`.

## Local development

```bash
npm install
npm run dev
```

## Deploying

Pushing to `main` builds the site and deploys it to GitHub Pages via `.github/workflows/nextjs.yml`.
