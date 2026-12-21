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

**Pages:** `/` (Hero, About Me, links to the other pages), `/projects` (one post-style entry per project, `project-entry.tsx`) `/experience` (chronological role list, `experience-list.tsx`) and `/blog` (posts, see below). Each page wraps its content in `SiteFrame` (`src/components/site-frame.tsx`): a single narrow reading column (`max-w-2xl`) with a plain header (`site-nav.tsx`) and the Contact footer.

**Scrolling and motion:** Plain native browser scrolling with no snapping or scroll-jacking (the owner tried both and prefers free scroll). Content is simply there: no scroll-reveal or entrance animations, no pointer-tracking effects, no decorative shapes, no hover zoom or lift. The only motion is the hero photo carousel and the rotating hero title.

**Blog (`content/posts/*.md` → `src/lib/posts.ts`):** Posts are Markdown files with frontmatter (`title`, `date` as YYYY-MM-DD, optional `description`, optional `draft: true`); the file name is the slug, and `_`-prefixed files are ignored (`_example.md` is the authoring template). `posts.ts` reads them at build time and renders HTML with unified (remark-gfm, rehype-slug, rehype-pretty-code/shiki), so posts ship no client JS. Drafts show only in `npm run dev`. Post bodies are styled by `@tailwindcss/typography` (`prose`), themed in `tailwind.config.ts`. The nav's Blog link and the home page's Writing section stay hidden until a post is published. With zero posts, `/blog/[slug]` builds one `no-posts-yet` placeholder that renders the 404 page, because a static export refuses a dynamic route that builds nothing.

**Data layer (`src/constants/`):** Portfolio content lives here as typed constants: `projects.ts` (featured and archived projects), `work-experience.ts` (timeline roles), `resources.ts` (older content), `site.ts` (per-page metadata helper).

**Analytics (`src/constants/analytics.ts`):** Umami Cloud, cookieless. `layout.tsx` loads the script with the (public) website ID from `analytics.ts`, and `data-domains` means only visits on peterjosephfung.com are counted, never localhost. Page views are automatic; clicks are tracked by spreading `trackClick(event, props)` onto a link, which adds `data-umami-event-*` attributes (works in server components). Current events: `resume-download` (location), `contact-click` (channel), `project-click` (project, link), `company-click` (company).

**Design: minimal blog.** The owner moved away from neumorphism to a plain, text-first blog look; keep it that way. Off-white page (`#FCFCFB`), no shadows, cards or raised surfaces: separate things with whitespace and hairline rules (`border-ink/10`, `ENTRY_DIVIDER`). Text colours are `ink` `#1C1B22` (headings), `ink-soft` `#55535F` (body) and `ink-faint` `#6E6B78` (dates, stacks); indigo `secondary` `#201A72` is the single accent, used for links (`TEXT_LINK`). Links are underlined text, not buttons. Type: Source Serif 4 (`font-serif`, the body default) for headings and reading text; Nunito Sans (`font-sans`) only for small UI text such as the header nav, dates and tech-stack lines. Shared class strings live in `src/constants/styles.ts` (not a `'use client'` module, so server components can import them).

## Code Conventions (from .cursorrules)

- **Tailwind only** — no custom CSS or inline styles
- Use early returns for readability
- All interactive elements need `tabIndex`, `aria-label`, and `onKeyDown` handlers (accessibility)
- Name event handlers with `handle*` prefix
- Declare components as `const` arrow functions with explicit TypeScript type annotations
- All components that use browser APIs or React hooks must have `'use client'` at the top
