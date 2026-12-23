# Personal site — Editorial direction: build spec

A handoff for building Alex Bussey's personal site. Everything here was decided in a design exploration of three directions. **Editorial** won. This file is the full set of decisions, written so you can build without the original conversation.

**Working reference:** `proto-portfolio/index.html` is a single-file prototype of the chosen direction. Open it with `?v=1`. It is the source of truth for exact values, and its CSS block (`V1 — EDITORIAL`) can be lifted almost verbatim. It also contains two rejected variants and harness code (the variant picker, a Writing empty/posts toggle). **Ignore all of that**; it is not part of the product. Hash routing in the prototype is a stand-in for real routes.

**Stack:** not decided. Nothing here depends on a framework. The site is content-first and mostly static. Use whatever the project's owner prefers, and keep it fast and readable without JavaScript where possible.

---

## 1. What the site is

A personal portfolio for **Alexander "Alex" Bussey**, Senior Software Engineer, Philadelphia, PA. Full-stack in practice, though the résumé is frontend-heavy (React and TypeScript).

Goals: simple, calm, a few considered design flourishes. It should feel like a well-set page, not an app.

Pages:

1. **Home**: hero, Writing, Projects, Work, Toolbox, Contact, all on one scrolling page.
2. **Project case-study pages**: one per project (`/projects/<slug>`).
3. **Blog post pages**: one per post (`/writing/<slug>`). Not designed yet (see §12).

Home sections, in order, with numbered labels: **01 Writing, 02 Projects, 03 Work, 04 Toolbox**, then an unnumbered **Contact**.

---

## 2. Design principles

- **Editorial:** a serif-led, single reading column. Hairline rules, small uppercase labels in a left rail, generous vertical space.
- **Restraint:** one accent color, one flourish (the hand-drawn underline), motion only on entrance.
- **Native feel:** system fonts only. No webfonts to load.
- **Dark mode is a first-class theme**, a deep forest green and never black.

---

## 3. Color

Use `oklch()` throughout, with CSS `light-dark()` and `color-scheme` so one set of variables serves both themes.

| Token      | Light                    | Dark                    | Use                                                              |
| ---------- | ------------------------ | ----------------------- | ---------------------------------------------------------------- |
| `--paper`  | `oklch(0.968 0.007 155)` | `oklch(0.21 0.03 166)`  | page background (fog / deep forest)                              |
| `--ink`    | `oklch(0.22 0.03 165)`   | `oklch(0.93 0.012 150)` | primary text                                                     |
| `--mute`   | `oklch(0.44 0.03 160)`   | `oklch(0.74 0.025 155)` | secondary text, labels, nav                                      |
| `--lede`   | `oklch(0.3 0.03 165)`    | `oklch(0.85 0.015 150)` | hero lede                                                        |
| `--accent` | `oklch(0.42 0.09 158)`   | `oklch(0.8 0.1 155)`    | italic headline phrase, section numerals, underline, hover color |
| `--moss`   | `oklch(0.62 0.13 150)`   | `oklch(0.74 0.14 150)`  | status dot and text selection only                               |
| `--btn`    | `oklch(0.35 0.075 158)`  | `oklch(0.8 0.1 152)`    | primary button fill (deep green)                                 |
| `--rule`   | ink at 15% alpha         | ink at 15% alpha        | all hairlines                                                    |
| `--pill`   | ink at 8% alpha          | ink at 12% alpha        | selected state in the theme toggle                               |

Notes:

- Primary button text is `--paper`, so the text flips with the theme.
- Dark-mode accent and button colors were **re-picked by role** on the same hue, not mirrored from light. Do not derive them by inverting.
- Paper chroma is deliberately tiny (0.007). At 0.014 it read as mint instead of fog.
- `::selection` uses moss at 28% (light) or 40% (dark), with ink text.
- Hover on the primary button: `color-mix(in oklch, var(--btn) 82%, var(--moss))`.

### Theme toggle

- Three options: **System (default), Light, Dark**. It is a segmented pill with icon-only buttons: monitor, sun, moon.
- It lives in the header, to the right of the nav.
- Semantics: `role="group"` named "Color theme", with `aria-pressed` on each button and `aria-label` plus `title` ("System theme", and so on). Do not use arrow-key roving.
- Persist the choice in `localStorage` (key `proto-theme` in the prototype; rename freely).
- Set `document.documentElement.style.colorScheme` to `light dark` (System), `light` or `dark`.
- **No flash:** a blocking inline script in `<head>` applies the saved theme and the matching background color before first paint.
- While switching, add a class that sets `transition: none !important` on everything for two frames. This prevents a ragged cascade of per-component transitions.
- Button size 36px (44px on `pointer: coarse`).

---

## 4. Typography

System fonts only.

```css
--serif: ui-serif, "New York", "Iowan Old Style", Charter, Georgia, serif;
--sans:
  ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

- **Serif** for all reading text, headlines, titles and project names.
- **Sans** for chrome: nav, section labels, tags, dates, buttons, link rows, and status text.
- Base: serif, 18px, line-height 1.55. Set `-webkit-font-smoothing: antialiased` and `font-synthesis: none`.

| Role               | Spec                                                                                                                                               |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hero h1            | serif 400, `clamp(40px, 7.2vw, 80px)`, line-height 1.04, tracking −0.03em, `text-wrap: balance`, max-width 13.5em                                  |
| Hero italic phrase | `<em>` in `--accent`                                                                                                                               |
| Lede               | `clamp(19px, 2.2vw, 23px)`, line-height 1.45, `--lede`, max 34em, `text-wrap: pretty`                                                              |
| Section label (h2) | sans 500 12px, line-height 1.4, uppercase, tracking 0.07em, `--mute`. The numeral `<b>` is `--accent` with tabular numbers and a 10px right margin |
| Label description  | sans 13px/1.45, `--mute`, max 16em                                                                                                                 |
| Eyebrow            | sans 500 12px, uppercase, tracking 0.07em, `--mute`                                                                                                |
| Post title (h3)    | serif 24px/1.22, tracking −0.012em, balanced                                                                                                       |
| Project name (h3)  | serif **600** 22px/1.25, tracking −0.01em                                                                                                          |
| Job company (h3)   | serif 28px/1.15, tracking −0.018em                                                                                                                 |
| Body in lists      | serif 16–17px, line-height 1.5, `text-wrap: pretty`, max ~60–62ch                                                                                  |
| Case-study prose   | serif 19px/1.6, max 62ch, paragraph gap 1.6em                                                                                                      |
| Tags and dates     | sans 13px, `--mute`; dates use tabular numbers                                                                                                     |
| Case-study h1      | serif 400, `clamp(36px, 6.4vw, 68px)`, line-height 1.06, tracking −0.03em, `overflow-wrap: anywhere`                                               |

Rules to keep: real typographic characters (' “ ” … –); weight never changes on hover (color does); numbers that change use `tabular-nums`.

---

## 5. Layout

- **Container:** `max-width: 1040px`, centered, horizontal padding `clamp(20px, 5vw, 48px)`.
- **Header:** logo/name left (serif 600 17px, "Alex Bussey"), nav (Writing · Projects · Work · Contact; sans 500 14px, `--mute`, 44px tall hit areas) on the right, then the theme toggle. Under 640px the nav wraps to its own full-width row.
- **Section pattern** (`.sec`): a two-column grid, `180px` label rail + content, with a column gap of `clamp(24px, 5vw, 56px)`. Padding is `56px 0 64px` with a 1px hairline rule on top. Content is capped at `max-width: 720px`.
- **Under 760px:** the grid collapses to one column. The label sits above the content with 24px between, and padding becomes `40px 0 48px`.
- **Hairlines:** `0.5px` on 2× displays, `1px` otherwise (a `--hair` variable). Row dividers use `--rule`.

### Top alignment of label and content (a decided detail)

The label and the first line of content are aligned by **cap-height top**, not by baseline and not by box top. Baseline alignment made the small label look too low. Box-top alignment is also off, because each line box carries different built-in space.

- Grid: `align-items: start`.
- Trim the built-in space above the first line in both columns: `text-box: trim-start cap alphabetic`. Apply it to the label h2, to `.sec-body`, and to the first heading in each list, because `text-box` does not pass through grid items (the first post h3, the first project h3 and tag, the empty-state h3, and the first Toolbox dt and dd).
- Measured result: the ink tops of label and content are within 1px in every section.
- Support is Chrome and Safari. Firefox ignores the property and falls back to plain top alignment, a few pixels off, which is acceptable. If Firefox matters, use fixed offsets instead.

---

## 6. Home page

### Hero

- Eyebrow: `Senior Software Engineer · Philadelphia, PA`.
- **Headline (final): "I build software for the web, _front to back_."** The italic phrase is in `--accent` and carries the hand-drawn underline (below). The wording was chosen to be plain and not tied to any one project. An earlier line about migrations was rejected as too cute and too specific.
- Lede: "Ten years in tech, eight of them shipping React and TypeScript. I've built media and incident-response software used by millions, and I'm at home anywhere in the stack, working closely with product and backend teams."
- Actions: primary pill button **"Say hello"** (mailto) and a text link **"Read the résumé (PDF)"**.
- Status line: a pulsing moss dot plus "Between roles since August and open to remote work. Rebuilding this site and writing in the meantime." Update this copy when the situation changes. The dot pulses (2.4s opacity loop).

### The underline flourish

A hand-drawn wavy SVG stroke under "front to back".

- It spans the phrase exactly: the SVG is absolutely positioned, `left: -2%; width: 104%; bottom: -0.14em; height: 0.2em`, `preserveAspectRatio="none"`, `overflow: visible`.
- Path: `M2 8 C 40 2, 80 12, 120 6 S 180 4, 198 7` in a `viewBox="0 0 200 12"`. Stroke is `--accent`, width 3, round caps, `vector-effect: non-scaling-stroke`.
- **Reveal with a `clip-path` inset animation** (700ms, 650ms delay, the shared ease-out). Do **not** use the `stroke-dashoffset` / `pathLength` trick. It breaks under the stretched SVG and leaves the line short.
- Reduced motion: no animation, fully drawn.

### 01 Writing

Two states.

**With posts:** newest first. Each row is a serif title (a link to the post), a right-aligned sans date and read time (`Oct 12, 2026 · 9 min`), and a one-line summary. The whole row is clickable via a stretched `::after` on the title link. Title color goes to `--accent` on hover. Under 760px the date moves above the title. The label description reads "Newest first. Notes on the web, tooling and the craft of shipping."

**Empty (no posts yet), which is how it ships at first:**

- Label description: "Nothing published yet."
- Content, in this order: an h3 **"Nothing here yet."** (serif 28px), then "I haven't published anything so far. The first posts are in progress, and this is where they'll land, newest first.", then a small uppercase **"On the list"** label with the topics (Frontend architecture · AI-assisted development · Web performance · Video and ad tech), then two text links: "Tell me what you'd like to read" (mailto) and "Follow along on GitHub".
- A small fir-tree line illustration (`--accent` stroke 1.5, 40×52, decorative, `aria-hidden`) sits to the **right** of the text, spanning the first three rows. It must come after the heading in the DOM so the heading aligns with the label. On mobile it stacks above the heading.
- The empty state is the same width as the filled state, so adding the first post does not shift the layout.
- The prototype's "Writing: Posts | Empty" switch and `?w=empty` param are harness only. Build the real thing so the empty state shows when the post list has length 0.
- The topic list is a **placeholder**. Confirm it with the owner.

### 02 Projects

Label description: "Smaller things I build on the side. More on GitHub." (GitHub is a link.)

Each project row has:

- the name, serif 600 22px, linking to the case-study page;
- a small tag at the right, sans 13px (e.g. "Live", "API explorer");
- a one-line description in `--mute`;
- a link row below: **How it's built →**, **Repo ↗**, and **Live ↗**.

Link rules:

- "How it's built" is on every project and goes to `/projects/<slug>`.
- "Repo" is on every project.
- **"Live" appears only if the project is live.** For projects that aren't live, omit the link entirely. Do not render a disabled or grayed-out one.
- The first link is `--ink`, the others are `--mute`. All are sans 500 14px. Visible height is 32px, with the hit area extended to 44px via a `::before` with negative inset, and no hit areas overlap.
- There is no whole-row link. Title and the three links are separate targets.

### 03 Work

Label description: "Four companies since 2015. Full résumé." (link to the PDF.)

One `article` per job, separated by hairlines:

- company (serif 28px)
- a meta line: role, years (tabular numbers, `--ink`), location, in sans 14px
- an italic one-line note
- 2–3 bullets, each with a bold lead phrase ("Legacy platform migration.") and an en-dash marker in `--accent`

### 04 Toolbox

A two-column definition list (`9.5em` + flexible). Terms are small uppercase sans, definitions are serif 16px. Groups: Languages, Frameworks, State & data, Testing, Tooling, AI-assisted, Video & ad tech, and Education. Under 760px it is one column.

### Contact (unnumbered)

A larger closing block with a top hairline: "Open to remote roles. Email is the fastest way to reach me.", then the email address set very large (`clamp(28px, 6.4vw, 56px)`, tight tracking) as a mailto link, then a row of GitHub · LinkedIn · Résumé links. Footer line: "Set in the system serif and sans. Written by hand."

### Entrance animation

Hero elements fade up in sequence (`rise`: opacity 0→1, translateY 8px→0, 560ms, the ease-out below, delay = index × 70ms). Hero only. Nothing else animates in. Reduced motion swaps it for a plain fade.

---

## 7. Project case-study pages

URL: `/projects/<slug>`. These are real pages with real routes, not the prototype's hash routing. Focus moves to the page `h1` when navigating in an SPA.

Structure, top to bottom:

1. Header and nav, as on home.
2. **"← All projects"** back link, going to `/#projects` (44px tall, sans 14px, `--mute`).
3. Eyebrow: "Case study" (the prototype adds "· Draft write-up" while copy is placeholder; drop that once real).
4. **h1** with the project name.
5. Lede: the one-line description.
6. **Action row:** if the project is live, the primary pill **"Visit the live site ↗"** plus a text link **"View the repo ↗"**. If it is not live, **"View the repo ↗"** becomes the primary pill and nothing else appears.
7. **Facts**, a horizontal definition list: _Status_ ("Live" or "Repo only, no live site"), _Built with_ (omit if unknown), _Source_ (the repo path, e.g. `github.com/waxidiotic/show-scout`). Labels are small uppercase sans.
8. Body: reuse the section pattern from home (left-rail label, content column) for four sections: **Why I built it, How it's built, Decisions and tradeoffs, What I'd change.** Prose is 19px/1.6, max 62ch.
9. **Previous / Next** project navigation at the bottom, with a hairline above. Stacks vertically under 760px.

### Projects (data)

| slug                | name              | repo                                    | live                                 | tag            | stack (known)           |
| ------------------- | ----------------- | --------------------------------------- | ------------------------------------ | -------------- | ----------------------- |
| `alexbussey-com`    | alexbussey.com    | github.com/waxidiotic/alexbussey.com    | https://alexbussey.com               | Live           | —                       |
| `show-scout`        | show-scout        | github.com/waxidiotic/show-scout        | none                                 | API explorer   | MLB The Show public API |
| `friendsofamybreen` | friendsofamybreen | github.com/waxidiotic/friendsofamybreen | https://friendsofamybreen.vercel.app | Live on Vercel | Vercel                  |
| `danny-nextjs`      | danny-nextjs      | github.com/waxidiotic/danny-nextjs      | none                                 | Next.js        | Next.js                 |
| `dotfiles`          | dotfiles          | github.com/waxidiotic/dotfiles          | none                                 | Config         | —                       |

Descriptions: alexbussey.com "This site: portfolio, writing and a record of the work." · show-scout "Unofficial explorer for MLB The Show's public API." · friendsofamybreen "A site for Friends of Amy Breen, deployed on Vercel." · danny-nextjs "A Next.js build, written up in its README." · dotfiles "Shell and editor settings files, versioned."

**Placeholder status:** only the alexbussey.com case study has fleshed-out copy, and it describes this site's actual design. The other four are one-line stubs that state only facts known from the repo descriptions. Treat all five as drafts. Get real write-ups from the owner, and don't invent technical details. The repo URLs follow the pattern `github.com/waxidiotic/<name>`. Confirm that they exist and are public, and that the live URLs load.

---

## 8. Interaction and states

- **Hover:** only inside `@media (hover: hover) and (pointer: fine)`. Links transition color to `--accent` or `--ink` in 150ms ease-out. Hover never changes layout and never changes font weight.
- **Press:** buttons use `scale(0.97)`, 150ms.
- **Focus:** a visible `2px solid var(--ink)` outline with 3px offset on every link and button. Never remove it. Include a "Skip to content" link that appears on focus.
- **Hit areas:** at least 44px on touch. Small controls extend theirs with a `::before` pseudo-element, never overlapping.
- **Transitions:** list exact properties. Never `transition: all`.
- **Reduced motion:** the rise animation becomes a fade, the underline is fully drawn, and the status dot is static.
- Easing token: `--ease-out: cubic-bezier(0.19, 1, 0.22, 1)`.
- `scroll-padding-top: 24px` on `html`; `scroll-behavior: smooth`.
- Underlined links use `text-decoration-thickness: .09em`, `text-underline-offset: .2em`, and a decoration color at 35% of the text color that goes to 100% on hover.

## 9. Accessibility

- One `h1` per page. Sections are labelled by their `h2`.
- Landmarks: `header`, `nav` (labelled "Primary"), `main`, `footer`.
- The theme toggle follows §3. Icon-only controls have `aria-label`s, and decorative SVGs are `aria-hidden`.
- Link row labels say what they do: "How _name_ is built", "_name_ repository on GitHub", "_name_ live site".
- Text contrast was chosen for AA in both themes. Re-check if you change any token.
- Everything works at 390px wide and with the keyboard alone.

---

## 10. Content: real vs. placeholder

**Real (from the résumé), safe to use:** name, title, location, GitHub (`github.com/waxidiotic`), LinkedIn (`linkedin.com/in/alexbussey`), the four jobs with dates, roles and bullets (PagerDuty Nov 2023–Aug 2026, Jeli, CommonBond, JW Player), the toolbox, education, and the hero lede.

**Placeholder, must be replaced or confirmed by the owner:**

- **Contact email.** The prototype uses `your-email@example.com`. The real address was never written into any file.
- **Blog posts.** The five sample posts (Backbone.js migration, CLAUDE.md, Lighthouse, VAST/VPAID/IMA, Angular to React) are plausible topics drawn from résumé bullets, with invented dates and read times. The site ships with the empty state until real posts exist.
- Empty-state topic list.
- Project case-study copy (§7).
- The "between roles" status text, which is time-sensitive.
- The résumé PDF path. The prototype links `../Alexander Bussey - Resume.pdf`. Put the file in the site's public folder and link to that.

Résumé-derived numbers ("~25 screens", "Lighthouse 60–70 → 100", "−75% page load", "28+ codebases") appear in the prototype's data but are **not shown on the Editorial home page**. They are fine to reuse in future write-ups, so keep the figures exactly as written in the résumé.

---

## 11. Decisions and what was rejected

- **Editorial over Spec sheet** (a dense grid of cells): best at-a-glance, but busy and with little room for long writing.
- **Editorial over Workspace** (a dark app-shell with panes): fun for engineers, but a cold visitor has to learn the navigation.
- **Warm paper with a vermilion accent**: the first Editorial palette. Replaced by fir green for the Cascadia/forest feel.
- **Mint-tinted paper:** too minty. Dropped chroma to 0.007.
- **Headline "I move big frontends forward without breaking the ones people are using":** too cute, and it ties the identity to migrations.
- **Whole-row link on project rows:** replaced by a title link plus three explicit links, because each project now has multiple destinations.
- **`stroke-dashoffset` underline reveal:** broke under the stretched SVG. Use the `clip-path` reveal.
- **Baseline alignment of label and content:** replaced by cap-top alignment (§5).
- **Arrow-key roving on the theme toggle:** skipped; plain buttons with `aria-pressed` are enough.

---

## 12. Not designed yet (do these next)

1. **Blog post page** (`/writing/<slug>`). Reuse the case-study page's shape: back link, eyebrow (date · read time), a large serif title, a prose column at 62ch and 19px, previous/next. Decide on code blocks, images and footnotes when the first real post exists.
2. **A Writing index page** if the list outgrows the home page. Not needed while there are few posts.
3. **404 page**, plus the page `<title>`, meta description and Open Graph image for each page.
4. **An RSS feed** for the blog.
5. **Workspace and Spec-sheet variants:** dropped. Do not build them.
6. **Clean-up:** delete `proto-portfolio/` and `portfolio-video/` once the real site exists.
