# CLAUDE.md

This file gives Claude Code guidance for working in this repository.

## Project overview

BudsArena is an earbuds discovery and comparison website built with Nuxt. Users can explore earbuds, browse by brand, view product details, compare two models side by side, and read buying guides and news/reviews.

## Tech stack

- Nuxt 4 (Vue 3, Vue Router), `app/` directory layout
- Plain JavaScript with `<script setup>` (no TypeScript in components)
- Pinia (`@pinia/nuxt`) for state
- `@nuxt/icon` with `@iconify-json/material-symbols` for icons
- `@nuxt/fonts` loading Poppins (400/500/600/700) from Google
- Scoped CSS per component, plus global styles in `app/assets/css/main.css`

## Commands

```bash
npm install        # install dependencies (runs nuxt prepare)
npm run dev        # dev server at http://localhost:3000
npm run build      # production build into .output/
npm run start      # run the production build (node .output/server/index.mjs)
npm run generate   # static site generation
npm run preview    # preview the production build
```

There is no test runner or linter configured.

## Project structure

```
app/
  app.vue                  # root layout: AppToolbar, <NuxtPage />, BottomToolbar
  assets/css/main.css      # global styles (.page-wrap container, Poppins font)
  components/layout/       # AppToolbar.vue, BottomToolbar.vue (used as <LayoutAppToolbar /> etc.)
  composables/
    useBrands.js           # (unused) static brand list
  pages/                   # file-based routes
    index.vue              # /
    explore.vue            # /explore (search, filters, sort)
    brands/index.vue, brands/[slug].vue
    earbuds/[slug].vue     # earbuds/index.vue redirects (301) to /explore
    compare/index.vue, compare/[slug].vue
    buying-guide.vue, News-reviews.vue, about.vue, contact-us.vue,
    affiliate-disclosure.vue, privacy-policy.vue, profile.vue
public/images/brands/      # brand logos, referenced as /images/brands/<slug>.png
server/db/                 # Drizzle schema (brands, earbuds) and Neon client
server/api/                # /api/earbuds, /api/earbuds/:slug, /api/brands, /api/brands/:slug
scripts/seed.ts            # seeds Neon: npm run db:seed (npm run db:push for schema changes)
nuxt.config.ts             # modules, global CSS, fonts
```

## Conventions

- Components and composables are auto-imported by Nuxt; do not add manual imports for them.
- Components in subfolders are prefixed by folder name (`components/layout/AppToolbar.vue` is `<LayoutAppToolbar />`).
- Pages use `<script setup>` without TypeScript, set SEO with `useSeoMeta`, and keep styles in `<style scoped>`.
- Wrap page content in `.page-wrap` (max width 1180px) for consistent layout.
- Brands and earbuds live in Neon PostgreSQL (DATABASE_URL in .env) and pages load them with useFetch from /api. Use slugs (lowercase brand/product ids) for routing and lookups.
- Use Material Symbols icons through `<Icon name="material-symbols:..." />`.
- Use 4-space indentation and single quotes, matching the existing code.

## Working notes

- Don't fix bugs or refactor unless asked.
- Project-only skills live in `.claude/skills` (ponytail, playwright-skill). Prefer project-only installs over global ones.
- To check changes in the browser, run `npm run dev` and open http://localhost:3000.
- Generated folders (`.nuxt`, `.output`, `.data`, `node_modules`) are git-ignored; never edit them.
