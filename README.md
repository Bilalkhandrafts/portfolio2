# Bilal Khan | Visual Design Portfolio

An illustrated portfolio showcasing Bilal Khan's work in video editing, motion design, graphics, social media design, and UI design. Built with Next.js, React, TypeScript, and Tailwind CSS, the website exports as a static site.

## Features

- Animated hero with illustrated characters, a moving landscape, and rotating creative roles.
- Responsive galleries for video edits, motion and animation, graphics, and web design.
- Muted video previews on hover or keyboard focus, with playback controls in project dialogs.
- Project detail dialogs and full collection browsing through each section's More button.
- Brand showcase, email and phone links, page metadata, and custom favicons.

## Tech stack

- **Next.js 16** with the App Router
- **React 19** and **TypeScript 6**
- **Tailwind CSS 4** and custom CSS animations
- **ESLint 9** with the Next.js configuration

## Getting started

Install **Node.js 22 or newer** and npm, then run these commands from the project directory:

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Source changes appear automatically during development. No environment variables are required for the current site.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run lint` | Check the project with ESLint. |
| `npm run typecheck` | Check TypeScript types without emitting files. |
| `npm run build` | Create the production static export in `out/`. |

## Project structure

```text
public/
  graphics/                Graphic and social media work
  illustrations/           Character artwork and brand marks
  ui/                      UI design showcase
  videos/                  Video projects and poster images
src/
  app/
    globals.css            Global styles and theme
    layout.tsx             Root layout, metadata, and icons
    page.tsx               Portfolio page composition
  components/
    brands/                Brand showcase
    footer/                Contact footer
    gallery/               Project grids and dialogs
    hero/                  Animated introduction and illustrations
    illustrations/         Supporting illustration components
  content/
    portfolio.ts           Projects, collections, brands, and contact details
  styles/
    hero-section.css       Hero layout and animations
next.config.ts             Static export configuration
```

## Customization

### Add or update projects

Place media in the appropriate folder under `public/`, then edit the matching collection in [`src/content/portfolio.ts`](src/content/portfolio.ts). Paths omit the `public` prefix. For example:

```ts
{
  title: "Project title",
  description: "A short description of the work.",
  video: "/videos/project.mp4",
  image: "/videos/project.jpg",
}
```

Use a unique title within each collection. The `image` field serves as a poster for video projects or as the main artwork for image projects. An optional `href` adds a View project link to the detail dialog.

For graphics, use a small WebP `thumbnail` for gallery cards and a larger WebP `image` for the detail view. Existing optimized assets live in `public/graphics/optimized/`; the original artwork remains in `public/graphics/`. If `thumbnail` is omitted, gallery cards use `image`.

Each gallery collection's `slots` value controls how many projects appear on the page. The existing video and graphics sections show four projects each; their More button opens the full collection. The `layout` field accepts `portrait`, `square`, or `wide`.

The UI section uses a manually controlled carousel showing all of its projects. Visitors can scroll each screenshot, select slides with arrows or dots, and open each project's `href` using View live site. Set `imageHeight` to the image height at its 1200-pixel export width to reserve the correct aspect ratio.

For videos, set `preview` to a short, silent clip under `public/videos/previews/` and keep `video` pointing to the full video. Preview clips load near the viewport and play on hover or keyboard focus. Generate a preview with FFmpeg:

```sh
ffmpeg -i public/videos/project.mp4 -t 8 -an -vf "scale=360:-2,fps=30" -c:v libx264 -preset fast -crf 27 -maxrate 650k -bufsize 1300k -pix_fmt yuv420p -movflags +faststart public/videos/previews/project.mp4
```

### Update identity and styling

- Edit contact details and brand labels in [`src/content/portfolio.ts`](src/content/portfolio.ts).
- Update the name and introduction in [`HeroSection.tsx`](src/components/hero/HeroSection.tsx), and rotating roles in [`FlippingRole.tsx`](src/components/hero/FlippingRole.tsx).
- Change the page title, description, and icons in [`src/app/layout.tsx`](src/app/layout.tsx).
- Adjust global styling in [`src/app/globals.css`](src/app/globals.css) and hero styling in [`src/styles/hero-section.css`](src/styles/hero-section.css).

## Production deployment

Run the checks and build:

```sh
npm run lint
npm run typecheck
npm run build
```

The project sets `output: "export"` in `next.config.ts`. Deploy the generated **`out/`** directory to a static hosting service. For a host that builds from this repository, use `npm ci` to install dependencies, `npm run build` as the build command, and `out` as the publish directory.

The deployed site does not require a Node.js server. Images use `unoptimized: true` to support static hosting. Asset URLs are root-relative, so the current configuration assumes deployment at the domain root; hosting under a subpath requires additional path configuration.

## Contact

- **Email:** [bilalkhandesign@gmail.com](mailto:bilalkhandesign@gmail.com)
- **Phone:** [+91 8829998233](tel:+918829998233)
