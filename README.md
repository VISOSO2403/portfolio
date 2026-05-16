# visoso.dev — portfolio

> Bienvenido. Este es el portfolio personal de Oliver Dornelas (visoso.dev): un sitio estático, bilingüe (ES/EN), pensado como una declaración de oficio. Cero JS por defecto, tipografía con carácter, motion deliberado.

> Welcome. Personal portfolio of Oliver Dornelas (visoso.dev): a static, bilingual (ES/EN) site built as a statement of craft. Zero JS by default, opinionated typography, deliberate motion.

## Manifesto

- **Concepts over code** — fundamentals first, framework second.
- **Static-first** — Astro 5 estático puro, islands solo donde aportan.
- **Tokens as truth** — Tailwind 4 `@theme` es la única fuente de verdad para color, tipografía, motion y spacing.
- **Bilingual by design** — i18n nativa de Astro, ES default en `/`, EN en `/en`.

## Stack

- **Astro 5** (static output, native i18n)
- **Tailwind CSS 4** (`@theme`, sin `tailwind.config`)
- **Motion** (vanilla, lazy-loaded per page)
- **Preact** (islands cuando hagan falta)
- **Geist Sans + Geist Mono Variable** (self-hosted via `@fontsource-variable`)
- **Bun** como package manager
- **Netlify** para deploy

## Commands

| Command         | Action                                    |
| :-------------- | :---------------------------------------- |
| `bun install`   | Install dependencies                      |
| `bun dev`       | Start dev server at `localhost:4321`      |
| `bun run build` | Build production site to `./dist/`        |
| `bun preview`   | Preview production build locally          |
| `bun astro ...` | Run Astro CLI (`astro check`, `add`, etc) |

## Deploy

Deployed to Netlify on push to `main`. Preview deploys per PR.
Production: <https://visosodev-portfolio.netlify.app/>

## License

MIT © Oliver Dornelas
