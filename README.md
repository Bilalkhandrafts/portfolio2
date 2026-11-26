# Bilal Khan portfolio

An illustrated portfolio built with Next.js App Router, TypeScript, and Tailwind CSS. The supplied design provides the illustrations and client marks.

## Run locally

Requires Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Use `npm run lint`, `npm run typecheck`, and `npm run build` to verify changes. The production build exports the site to `out/` for any static host.

## Structure

- `src/app/` contains the landing route, metadata, and global styles.
- `src/components/` contains the hero, reusable project gallery, brand strip, and contact footer.
- `src/content/portfolio.ts` contains project collections, brand labels, and contact details.
- `public/illustrations/` contains optimized WebP assets cropped from the supplied artwork.

## Add portfolio work

Place media under `public/projects/`. In `src/content/portfolio.ts`, add an entry with a unique title to the relevant collection's `projects` array. Supply an `image`, a `video`, or an external `href` as appropriate, and optionally a description. Use root-relative URLs like `/projects/reel.mp4` for local media. The gallery shows the first four items in grid sections and the first item in the UI section. The section's “More” button opens the full list.
