# Handoff: anthonywekwert.com

Written Dec 2, 2026, end of day. Covers Dec 1 and Dec 2. Replaces the Nov 30 handoff.

Read this first, then CLAUDE.md. CLAUDE.md's palette, typography and "one typeface" sections are out of date. This file and DESIGN.md win where they disagree.

---

## 1. Where things stand

- **Everything is committed and pushed to `main`.** Cloudflare Workers Builds (project `anthonywekwert`) builds every push to `main`. The last build (`e3890ec`) passed.
- **The domain move has started** (Dec 2, his call). He added anthonywekwert.com to Cloudflare and emailed Cargo to turn off DNSSEC and switch the nameservers to `colette.ns.cloudflare.com` and `martin.ns.cloudflare.com`. Steps once the zone is Active are in section 4.
- **Left out of git on purpose:**
  - `.agents/`, `.claude/skills/`, `skills-lock.json`: skill installs (tasteskill, impeccable, and the coreyhaines31 marketing skills added Dec 2).
- **Live projects, in order:** Nothing About It Was Natural (Nike), Vita Lenta, Twisted Toons. Crunchy's and Spotify are gone for good (deleted Dec 2, his call).
- **No placeholder copy is live.** Process, the fourth stat and Vita Lenta's empty case-study sections were cut on Dec 1.

## 2. What we did, in order

**Dec 1**
1. Added React to Astro and a React Bits **Scroll Stack** for project pages.
2. Reworked the studies pages: the first piece leads big, the rest sit in rows that fit the screen, never cropped.
3. Design Studies got the rush flyer, a sharp render of the Lumina map from the PDF, and the higher-res NBA infographic. Lumina leads.
4. Home: cut Process and the fourth stat. Contact is now 05 on navy. Rewrote the paragraph by the street photo so it stops repeating the bio.

**Dec 2**
1. New resume in `public/resume.pdf`. The home page matches it.
2. Retitled him to "Junior designer and junior producer". Cut the fraternity copy and moved the ASP logo into Design Studies. His freelance job (Creative East, One10 Marketing, MVP Collaborative, Mar 2026 to now) leads Experience.
3. **Nike project added and live, first in order.** "Nothing About It Was Natural", ADV 475 spec campaign, team Cecilia Nguyen and Jayla Boyd, imagery made in Higgsfield and finished in Photoshop. It has a billboard mockup, the billboard, and three print ads (gifted, freak of nature, raw talent), plus a card cover he made.
   - His calls: the lockup sits in a different spot on each ad on purpose, his handwriting stays (including "sasety" and the sticky note), the cleats stay, and they're print ads, not posters.
4. **Project pages reworked to show the work first.** There's no cover image. The page goes title, then facts, then the work, then overview, brief and approach.
   - Work fills the width: `wide: true` pieces get their own row, and the rest share even rows of up to three.
   - Each project picks `layout: grid` (default) or `layout: stack` in its `index.md`. Only Vita Lenta uses the stack.
5. Vita Lenta got its coffee cup mockup. Twisted Toons got the three-can lineup as a wide lead and a full-width label.
6. Moved the loose design-study source files out of the repo to `~/Desktop/Portfolio source files/`.
7. **Impeccable polish:**
   - step titles line up (subgrid)
   - paragraphs don't end on one word
   - piece numbers are easier to read
   - home card titles, lines and tags line up across cards
8. **Impeccable full pass, every page:**
   - the dim About words are readable (3:1)
   - the scrollbar uses the site's blues
   - phone footer underlines sit tight to the words
   - DESIGN.md rewritten for the real system, and the stale `.impeccable/design.json` deleted
9. Tried cropping "Let's talk" and "Not here" off the right edge. **He wanted them whole again.** Don't crop display type.
10. **Copy rewrite**, then a `/copywriting` pass:
    - "Things I've made lately" became "Recent projects"
    - Nike, Vita Lenta and Twisted Toons summaries and headlines rewritten plain
    - no "X, not Y" lines, repeats or tidy closers
11. **Scroll Stack cards are blue** (`#3F72AF`, same as the "Junior producer" marker) with white type. White and pale both blended in or looked off.
12. **Rounded corners** (his call, even though impeccable discourages them):
    - `--r: 14px` on photos, cards, panels, project images, studies images and the hover peek
    - `--r-sm: 8px` on images inside a card

## 3. How the site works now

**Pages**
- `/` home: `src/pages/index.astro`
- `/work/<folder>` project pages: `src/pages/work/[slug].astro`
- `/studies/<folder>` group pages: `src/pages/studies/[group].astro`
- 404: `src/pages/404.astro`
- `/about`, `/work`, `/wireframe` redirect (`astro.config.mjs`).

**Shared shell:** `src/layouts/Site.astro` holds the nav, cursor, hover peek, contact, color and radius tokens, and every interaction script. Props: `ground`, `contactNo`, `contactGround`.

**Home page sections**

| # | Section | Ground |
|---|---|---|
| | Hero | navy |
| 01 | Work ("Recent projects") | navy |
| 02 | Studies | white |
| 03 | About | navy |
| 04 | Experience | white |
| 05 | Contact | navy |

**Project pages:** grounds alternate from the hero. The work section comes right after the facts with no seam (1px overlap fixes a hairline). Then come Overview, Brief, Approach (each only if filled in), Next project and Contact.

**Look** (full detail in DESIGN.md)
- Colors: navy `#112D4E`, blue `#3F72AF`, pale `#DBE2EF`, white `#F9F7F7`. Blue is text only on white. On navy it's a fill.
- Type: Anybody 60% width, weight 800, uppercase (`.d`) for headings; Inter Tight for the rest. Google Fonts.
- Corners: `--r` 14px, `--r-sm` 8px. Pills fully round. Big type and labels square.
- Display type is big but whole, never cropped by the frame.

**Content** (schema in `src/content.config.ts`)
- `src/content/projects/<folder>/index.md`: `title`, `line`, `summary`, `order`, `hide`, `role`, `madeAt`, `tools`, `year`, `tags`, `cover`, `layout`, optional `overview`, `brief`, `approach`, and `images:`.
- `hide: true` projects still show in local dev (`import.meta.env.DEV`) but never on the live site.
- After a schema change, delete `.astro/data-store.json` and restart the dev server, or the old data sticks.
- `src/content/studies/<folder>/index.md`: a group with `items:`. The `graphics` folder is empty.
- `_` folders are templates.

**Copy that must match the resume** (`public/resume.pdf`): the About statement and the skill pills, word for word.

**Preview servers** (`.claude/launch.json`): `dev` on 4321, `wireframe` on 4322 (`--ignore-lock`), `built` on 4323 after `npx astro build`.

**Share image:** `public/share.jpg`. Re-shoot steps are in the Nov 30 handoff in git history (`9a5f50a`).

## 4. Open items

**Domain** (he started it, so it's fine to pick up). Once Cloudflare says the zone is Active:
1. Delete the 4 Cargo A records.
2. Add `anthonywekwert.com` and `www` as custom domains on the `anthonywekwert` Worker.
3. Uncomment the canonical link in `Site.astro`.
4. Get the EPP code from Cargo and transfer the domain in Cloudflare.
5. Don't cancel Cargo until the transfer finishes.

**Work to do**
1. **"visual systems that help ideas stand out"** in the About statement is the one generic line left. It's locked to the resume, so change the resume first.
2. **Twisted Toons flavor names.** The lineup says Royal Peach and Lieut. Lemon, the single cans say Peach Panic and Lemon Ace. He should pick one set.
3. **Project years** for Vita Lenta and Twisted Toons are empty.
4. **The stats row** (2 Addys, 3 Dean's List terms, 2+ years DJing) is a template look. It's the only place Dean's List shows, so ask before cutting.
5. **Fall 2026 ASP recruitment video and Alpha Sigma Phi** aren't projects. The logo lives in Design Studies.
6. **Small things:** self-host the two fonts, and update the stale `PRODUCT.md` and `.impeccable/config.json` (old Host Grotesk and gradient-text exceptions for deleted files).

## 5. Working with Anthony

**Likes**
- Short, plain answers and quick status lines during long checks.
- A commit after each approved step. He says "push it" when he wants it live. Ask before each push.
- Honest critique, but once he decides, it's decided. Don't re-raise the Nike lockups, the handwriting or the cleats.
- Rounded corners. Blue cards on navy.

**Doesn't like**
- Display type cut off by the screen edge.
- Navy-on-navy cards that blend in.
- AI-sounding copy: "X, not Y", slogans, tidy closers.
- Glow, blur, tilt and stock textures.

**How he gives feedback:** a screenshot or a click in the browser pane plus a few words ("make them this blue", "round these corners"). Fix that thing, check desktop and phone, and say what changed.

## 6. What worked and what didn't

**Worked**
- `impeccable shot <url> --viewport 1440x900,390x844 --full --out <own dir>` for full-page checks. Give each page its own `--out` folder or the files overwrite.
- Measuring with JavaScript in the browser pane. Wait for fonts to load first: a measurement taken before Anybody loaded came out about 40% too narrow.
- Waiting on the Cloudflare check run with `gh api repos/aaawek21-lang/anthonywekwert/commits/<sha>/check-runs` after each push.

**Didn't, and how to avoid it**
- **zsh globs:** quote `--include='*.astro'` and `'src/pages/work/[slug].astro'`.
- **`npx astro check` asks to install a package and hangs.** Use `npx astro build` to check instead.
- **No `timeout` command on his Mac.**
- **No Python imaging library (PIL).** Use `sharp` from the repo via a Node script.
- **Pushes moved to the background still land.** One he stopped partway had already pushed. Check `git status -sb` before redoing anything.

## 7. Next steps

1. Finish the domain move when Cloudflare goes Active.
2. Pick the Twisted Toons flavor names and add project years.
3. Decide on the stats row.
4. Add the next project (the ASP recruitment video is the likely one).
5. Self-host fonts and refresh `PRODUCT.md`.
