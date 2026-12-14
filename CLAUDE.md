# Emory NLP website

Static [Astro](https://astro.build/) site for the Emory NLP lab. Requires Node.js 22.12+.

## Commands

- `npm run dev` — local development server
- `npm run check` — type and content schema check
- `npm run build` — production build into `dist/`
- `npm run preview` — serve the built site

## Layout

- `src/content/` — Markdown with YAML frontmatter; the filename is the URL slug
- `src/content.config.ts` — schema for the content collections (source of truth)
- `src/pages/`, `src/components/`, `src/layouts/`, `src/styles/` — site UI
- `src/lib/` — listing, sorting and linking logic
- `public/` — static assets, including photos
- `scripts/` — photo resizing, slide upload and one-off migration scripts

See `README.md` for notes on each content section.

## Deployment

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy-pages.yml`), so a push publishes the site.

## Claude Code setup

- `.claude/skills/` — adding news, members, papers and seminars; uploading presentation slides; converting photos; updating the director's profile page
- `.claude/rules/` — constraints that apply when editing matching files

## Keep the director's profile current

`src/content/people/jinho-choi.md` summarizes the rest of the site. After adding or changing papers, news, people or theses, run the `update-profile` skill in the same task.
