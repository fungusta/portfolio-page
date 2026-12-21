# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start development server
npm run build      # Build for production (also copies CNAME to out/)
npm run lint       # Run ESLint
npm run deploy     # Build + deploy to GitHub Pages (gh-pages → out/)
```

No test suite is configured.

## Architecture

**Stack:** React 19 + Next.js 15 (App Router) + TypeScript + Tailwind CSS. Deployed as a fully static export (`output: 'export'`) to GitHub Pages at peterjosephfung.com.

**Pages:** `/` (the whole site at a glance: a small round photo (`public/images/headshot-avatar.jpg`, a 256px square face crop of `mountains.jpg`; the site serves images unoptimized, so keep it small) beside the name, short intro, then one-line index rows of writing, work and projects, each row linking straight to its own page), `/experience/[slug]` (one page per role, `experience-entry.tsx`), `/projects/[slug]` (one page per project, `project-entry.tsx`) and `/blog` (posts, see below). Slugs live in the data (`slug` in `work-experience.ts` / `projects.ts`). By the owner's choice there are no list pages for experience or projects: the home page is the only index, so `/experience` and `/projects` 404. Each page wraps its content in `SiteFrame` (`src/components/site-frame.tsx`): a single narrow reading column (`max-w-xl`) and a one-line Contact footer. There is no menu anywhere: the home page is the index, and every page opens with the same photo, name and role block (`profile-header.tsx`). On `/` the name is the h1 and the Short / Yap toggle sits beside it; on inner pages the whole block links home. This follows emilkowal.ski and alexcarpenter.me from deadsimplesites.com, which the owner picked.

**Scrolling and motion:** Plain native browser scrolling with no snapping or scroll-jacking (the owner tried both and prefers free scroll). Content is simply there: no scroll-reveal or entrance animations, no pointer-tracking effects, no decorative shapes, no hover zoom or lift. Nothing on the site moves.

**Blog (`content/posts/*.md` → `src/lib/posts.ts`):** Posts are Markdown files with frontmatter (`title`, `date` as YYYY-MM-DD, optional `description`, optional `draft: true`); the file name is the slug, and `_`-prefixed files are ignored (`_example.md` is the authoring template). `posts.ts` reads them at build time and renders HTML with unified (remark-gfm, rehype-slug, rehype-pretty-code/shiki), so posts ship no client JS. Drafts show only in `npm run dev`. Post bodies are styled by `@tailwindcss/typography` (`prose`), themed in `tailwind.config.ts`. The home page's Writing section stays hidden until a post is published. With zero posts, `/blog/[slug]` builds one `no-posts-yet` placeholder that renders the 404 page, because a static export refuses a dynamic route that builds nothing.

**Data layer (`src/constants/`):** Portfolio content lives here as typed constants: `projects.ts` (featured and archived projects), `work-experience.ts` (timeline roles), `resources.ts` (older content), `site.ts` (per-page metadata helper).

**Analytics (`src/constants/analytics.ts`):** Umami Cloud, cookieless. `layout.tsx` loads the script with the (public) website ID from `analytics.ts`, and `data-domains` means only visits on peterjosephfung.com are counted, never localhost. Page views are automatic; clicks are tracked by spreading `trackClick(event, props)` onto a link, which adds `data-umami-event-*` attributes (works in server components). Current events: `resume-download` (location), `contact-click` (channel), `project-click` (project, link: `page` from the home page, else `live` / `app-store` / `code`), `company-click` (company), `length-toggle` (version).

**Design: minimal blog.** The owner moved away from neumorphism to a plain, text-first blog look; keep it that way. Off-white page (`#FCFCFB`), no shadows, cards or raised surfaces: separate things with whitespace and hairline rules (`border-ink/10`, `ENTRY_DIVIDER`). Text colours are `ink` `#1C1B22` (headings), `ink-soft` `#55535F` (body) and `ink-faint` `#6E6B78` (dates, small notes); the site is greyscale (no accent colour; `secondary` indigo is no longer used). Links are ink with a soft grey underline (`TEXT_LINK`); small grey "All posts →" style links use `MORE_LINK`. Links are underlined text, not buttons. Index rows on the home page use `LeaderRow` (`src/components/ui/leader-row.tsx`): title, grey detail after an em dash (on its own line on phones), a dotted leader and a small grey date on the right (rows without a date, like projects, have no leader). The home lists have no visible section titles by the owner's choice; each keeps an `sr-only` h2. The home page has a Short / Yap toggle (`src/components/length-view.tsx`; "Yap" is the owner's name for the long version, `long` in code): both versions are in the HTML and `<LengthView>` flips `data-length`, so mark content with `SHORT_ONLY` / `LONG_ONLY` (`styles.ts`) and give rows a `longNote`. Short lists only the roles and projects whose slugs are in `SHORT_COMPANIES` / `SHORT_PROJECTS` (`page.tsx`; rows outside them get `isLongOnly`); Yap adds the fuller bio, every role and project, and one line of detail per row. It starts short. Headings are semibold, not bold, and body-sized: page titles and entry titles are the same size as the text, set apart only by weight and space (the owner found larger titles too loud). The only larger text is the name in the header. Type: Source Serif 4 (`font-serif`, the body default) for headings and reading text; Nunito Sans (`font-sans`) only for small UI text such as dates and the Short / Yap toggle. Role and project pages don't show tech stacks (the owner removed them); the `techStack` / `stack` data is kept but unused. Shared class strings live in `src/constants/styles.ts` (not a `'use client'` module, so server components can import them).

## Code Conventions (from .cursorrules)

- **Tailwind only** — no custom CSS or inline styles
- Use early returns for readability
- All interactive elements need `tabIndex`, `aria-label`, and `onKeyDown` handlers (accessibility)
- Name event handlers with `handle*` prefix
- Declare components as `const` arrow functions with explicit TypeScript type annotations
- All components that use browser APIs or React hooks must have `'use client'` at the top
