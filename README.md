# Informatici di Quartiere

Website for **Informatici di Quartiere** — a non-profit of developers, sysadmins, and tech professionals bringing digital skills to local communities.

Live site: [quartiere.dev](https://quartiere.dev)

## Tech stack

- **TanStack Start** + TanStack React Router (SSR + file-based routing)
- **React 19** · **TypeScript 6** · **Vite 8**
- **Tailwind CSS 4**
- **Biome** for lint + format
- **Three.js** + React Three Fiber + Rapier (WebGL minigame)
- **Netlify** for hosting
- **pnpm** as package manager

## Features

- Bilingual (IT/EN) with locale-aware routing (`{-$locale}` pattern)
- SSG prerendering of all public routes at build time
- YouTube RSS integration for the latest videos on the homepage
- Interactive pixel-art WebGL minigame at `/game`
- Per-route SEO metadata, hreflang alternates, generated `sitemap.xml`
- Hardened Netlify response headers (CSP, HSTS, X-Frame-Options)

## Routes

- `/` — Home (hero, about, workshops, videos, contact)
- `/manifesto` — Values, mission, and principles
- `/game` — WebGL minigame
- All routes available under `/en/…` for the English locale

## Local development

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm dev
```

Other scripts:

```sh
pnpm build        # production build + prerender
pnpm preview      # preview production build
pnpm typecheck    # tsc --noEmit
pnpm lint         # biome check
pnpm lint:fix     # biome check --write
```

## Project structure

```
src/
├── routes/       # TanStack Router file-based routes
├── components/   # UI, sections, characters
├── game/         # WebGL scene, player, entities, audio
├── i18n/         # translations, locale context, utils
├── lib/          # YouTube RSS, SEO, social, shared helpers
└── assets/       # images, sprites, audio
```

## Deployment

Deployed to Netlify on push to `main`. Config lives in `netlify.toml` (build command, publish dir, redirects, security headers).
