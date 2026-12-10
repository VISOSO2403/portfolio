# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun dev        # Start dev server (localhost:4321)
bun run build  # Build for production
bun preview    # Preview production build
```

The project uses **bun** as the package manager (lockfile: `bun.lock`). There are no lint or test scripts configured.

## Architecture

This is an **Astro 5** personal portfolio site deployed to Netlify (`https://visosodev-portfolio.netlify.app/`). It uses:

- **Tailwind CSS v4** via `@tailwindcss/vite` plugin (configured in `astro.config.mjs`, imported in `src/styles/global.css`)
- **Preact** (`@astrojs/preact`) for interactive components
- **`@astrojs/rss`** for blog RSS feed

### Key patterns

**Data lives in components, not files.** The `Experience` and `Projects` components hold their data arrays inline (no CMS or separate data files). The exception is `src/data/badges.ts`, which exports the tech stack badge list used on the homepage. `src/data/projects.ts` is an intentional exception too: the Projects section's localized, typed project list lives there and is shared by the components under `src/components/projects/`.

**Static content structure:**
- `public/icons/` — SVG tech icons referenced by `badges.ts`
- `public/img/` — Avatar and project screenshots
- `public/projects/` — Project images (untracked)
- `public/files/` — Downloadable CV PDF

**Layout:** `BaseLayout.astro` wraps all pages with `Header`, `Footer`, and the mobile menu script (`src/scripts/menu.js`). It applies the gradient background (light/dark) defined in `global.css`.

**Theming:** Dark mode is toggled by adding the `dark` class to `<html>`. `ThemeIcon.astro` handles the toggle. Styles use `dark:` Tailwind variants and the `html.dark` CSS selector in `global.css`.

**Blog:** Pages under `src/pages/blog.astro`, `src/pages/tags/`, and `src/layouts/MarkdownPostLayout.astro` support a markdown-based blog with tag filtering. RSS is served at `/rss.xml`.

**Custom font:** `Quantico` (Google Fonts) is defined as `--font-quantico` in the `@theme` block in `global.css` and referenced via `font-quantico` Tailwind class.
