# Hardik Patel: portfolio

Source for [hardik041193.github.io](https://hardik041193.github.io), my personal portfolio.

## Stack

- Next.js (App Router) with TypeScript, exported as a fully static site
- React Server Components for content, small Client Components for the theme toggle, typed role animation and scroll reveals
- Plain CSS with custom properties for light and dark themes
- GitHub Actions builds and deploys to GitHub Pages on every push to `main`

## Structure

- `data/profile.ts`: all content (experience, projects, skills) as typed data
- `components/`: shared components and one component per page section
- `app/`: layout, metadata and the single page
- `public/assets/`: CV PDFs and the social preview image

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build   # static output in ./out
```
