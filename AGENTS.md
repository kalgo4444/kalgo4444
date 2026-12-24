# AGENTS.md

Personal portfolio site for Abdulaziz Abdugafurov: a single-page Next.js 16 App Router app (React 19, React Compiler, Tailwind CSS v4).

## Commands

Use Bun (lockfile is `bun.lock`; `packageManager` is `bun@1.4.4`).

- `bun install`
- `bun run dev`
- `bun run lint` (oxlint with `@cloudflare/oxlint-config`)
- `bun run format` / `bun run format:check` (Prettier; `.prettierignore` skips `*.md`)
- `bun run build`

There is no test suite and no typecheck script.

## Code layout

- `src/app/(home)/page.tsx` is the only page. Contact links, labels, and icons live in a local `links` array there; `docs/index.md` is the human contact reference.
- `src/app/(home)/brand-icons.tsx` holds inline-SVG brand icons (Simple Icons paths). Use `lucide-react` for non-brand icons.
- `src/app/layout.tsx` sets metadata and the document shell; `src/app/not-found.tsx` is the 404.
- All route files use default exports (Next.js convention). Everything else uses named exports.

## Styling

- Tailwind v4 tokens are defined in `src/app/globals.css` under `@theme` (`--color-*`, `--radius-*`, `--font-*`). Reuse those tokens; don't introduce hex colors or new arbitrary values.
- Tailwind is wired through the `@tailwindcss/turbopack` loader in `next.config.ts`, not PostCSS.
- `DESIGN.md` is the design system spec (Ollama-style minimal black/white palette, pill buttons, no gradients/shadows, SF Pro Rounded display font). It describes a broader surface than the current page; follow its tokens and restraint for UI work.
- Prettier config differs from generic defaults: tabs (`useTabs: true`), semicolons enabled, single quotes, `jsxSingleQuote`, `arrowParens: 'avoid'`.

## Build and deploy

- `next.config.ts` enables `output: 'standalone'`, `cacheComponents`, `partialPrefetching`, and `reactCompiler`.
- `Dockerfile` builds with Bun and runs the standalone server with Node (`server.js`); `docker-compose.yml` runs the single `web` service on port 3000.
- `opencode.jsonc` loads the `abugent` plugin; `.claude/settings.json` denies reading `.env`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
