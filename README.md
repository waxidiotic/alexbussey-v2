# alexbussey.com

Personal site and portfolio for Alex Bussey, a senior software engineer in Philadelphia. It is a mostly static, content-first site built with [Astro](https://astro.build): a single scrolling home page, a case-study page for each project, and a blog that is ready for its first post.

The design is an editorial, serif-led reading column. It uses system fonts only, one accent color in `oklch()`, and a light and dark theme (the dark one is deep forest green, not black). The full design spec lives in [portfolio-handoff.md](portfolio-handoff.md).

## Stack

- Astro 7 with TypeScript (strict) and MDX
- Content collections for posts, projects and jobs
- `@astrojs/sitemap` and `@astrojs/rss`
- Plain CSS in `src/styles/global.css`, no CSS framework
- [oxlint](https://oxc.rs/docs/guide/usage/linter) and [oxfmt](https://oxc.rs/docs/guide/usage/formatter) for linting and formatting
- pnpm, Node 22.23.4 or newer

## Getting started

```sh
pnpm install
pnpm dev
```

The dev server runs at `http://localhost:4321`.

| Command             | Action                                 |
| :------------------ | :------------------------------------- |
| `pnpm dev`          | Start the dev server                   |
| `pnpm build`        | Build the production site to `./dist/` |
| `pnpm preview`      | Preview the production build locally   |
| `pnpm lint`         | Lint with oxlint (type-aware)          |
| `pnpm lint:fix`     | Lint and apply safe fixes              |
| `pnpm format`       | Format with oxfmt                      |
| `pnpm format:check` | Check formatting without writing       |
| `pnpm astro ...`    | Run Astro CLI commands                 |

## Project structure

```text
.
├── public/                  Static files: favicon, résumé PDF
├── src/
│   ├── components/          Header (with theme toggle), Footer, Section, StudyNav
│   ├── content/
│   │   ├── posts/           Blog posts (MD or MDX)
│   │   ├── projects/        Project case studies (MDX)
│   │   └── jobs/            Work history (MDX)
│   ├── content.config.ts    Collection schemas
│   ├── layouts/Base.astro   Page shell
│   ├── lib/site.ts          Site facts, home-page copy, toolbox, collection helpers
│   ├── pages/
│   │   ├── index.astro      Home page
│   │   ├── projects/[slug].astro
│   │   ├── writing/[slug].astro
│   │   ├── rss.xml.ts       RSS feed for posts
│   │   └── 404.astro
│   ├── plugins/             Rehype plugin that lays out case-study sections
│   └── styles/global.css
├── astro.config.mjs
├── .oxlintrc.json
└── .oxfmtrc.json
```

## Editing content

Most changes are content edits, not code.

- **Site facts and short copy** (name, role, links, status line, lede, toolbox, education): edit `src/lib/site.ts`. The status line is time-sensitive, so update it when things change.
- **Writing:** add a Markdown or MDX file to `src/content/posts/` with `title`, `summary`, `date`, `readTime` and optional `draft`. Drafts show in dev and are hidden in production builds. The home page shows an empty state until a post is published.
- **Projects:** add an MDX file to `src/content/projects/` with `name`, `description`, `tag`, `repo`, `order`, and optionally `live` and `stack`. Use `##` headings in the body. Each one becomes a labeled section of the case study. Set `draft: true` to mark the write-up as a draft.
- **Jobs:** add an MDX file to `src/content/jobs/` with `company`, `role`, `years`, `location`, `note` and `order` (most recent first). The body is a bullet list in the form `- **Lead phrase.** Detail.`

The schemas in `src/content.config.ts` are the source of truth for front matter, and Astro will fail the build if an entry doesn't match.

## Linting and formatting

`.oxlintrc.json` enables correctness rules as errors and suspicious rules as warnings, with type-aware linting through `oxlint-tsgolint`. `.oxfmtrc.json` sets tabs, single quotes and a 120-column width. Markdown, MDX and `src/content` are not formatted.

Neither tool type-checks `.astro` files. For that, add `@astrojs/check` and run `pnpm astro check`.

## Deployment

The build output in `dist/` is static, so any static host works. The site URL is set in `astro.config.mjs` (`https://alexbussey.com`) and is used for the sitemap and RSS feed.
