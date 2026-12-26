# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) and other coding agents when working with code in this repository.

Vietnamese-language couple's blog ("Bubu Dudu"): a Next.js App Router frontend for a separate Strapi 5 CMS. All user-facing text is Vietnamese.

## Commands

```bash
npm run dev      # development, http://localhost:3000
npm run build    # production build, also type-checks
npm start        # serves the last build; does NOT pick up source changes without a new build
npm run lint     # ESLint
```

There is no test suite. Force a seasonal effect without touching the CMS with `SEASON=tet npm run dev` (any value listed in `src/lib/season.ts`).

`NEXT_PUBLIC_API_URL` in `.env.local` is the Strapi base URL. Requests go to `/home` and `/posts` directly on it, with no `/api` prefix added in code.

## Architecture

**Data comes only from Strapi, fetched in server components.** There are two access paths, and the difference matters:
- `src/lib/axios.ts` is used by the pages. Axios bypasses the Next.js fetch cache, so these requests hit Strapi on every render.
- `getSeason()` in `src/lib/season.ts` uses `fetch` with a 60s `revalidate`, because the root layout and the home page both call it.

Every request passes `locale=vi`; Strapi has i18n enabled and stores values per locale. List requests with `fields[...]` return 400 if the field does not exist in the deployed Strapi schema.

**The `/home` single type drives the home page**, and its optional fields must degrade quietly:
- `season` selects the falling effect. `src/lib/season.ts` maps CMS values (`lunar_new_year`, `christmas`, ...) to an internal `Season`; unknown or missing values become `default`. To add a season, extend that map and `EFFECTS` in `src/components/SeasonalEffect.tsx`. `Banner` also receives the season for extra decorations.
- `loveDate` (`yyyy-mm-dd`) drives the day counter via `src/lib/loveDate.ts`. When it is missing or invalid the counter is hidden; do not add an env or hardcoded fallback. The start date counts as day 0.

**Prefer server components.** `HeartBurst` and `Pagination` need the browser; the falling effect and the count-up number are deliberately server-rendered and animated in CSS. `SeasonalEffect` uses index-based pseudo-random values instead of `Math.random()`.

**Dates** are always computed and displayed in `Asia/Ho_Chi_Minh`. Use `formatDate()` (dd/mm/yyyy) for display.

**Images** are hosted on Cloudflare R2. The hostname is allowlisted in `next.config.ts`, so `next/image` fails if the CMS storage domain changes. Post bodies are HTML strings from Strapi rendered with `dangerouslySetInnerHTML`, so their images are not optimized.

**Styling** is CSS Modules plus theme variables in `src/app/globals.css`. Dark mode follows `prefers-color-scheme`, so new UI needs to work in both. `.main-content:has(article)` changes the layout for the post page, and `SeasonalEffect` relies on the same `<article>` element to keep effects behind the text there; avoid using `<article>` elsewhere.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
