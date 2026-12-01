# Handoff: anthonywekwert.com

Written Nov 30, 2026. Covers the Nov 28–30 session and replaces the Nov 28 handoff. Read this first, then CLAUDE.md. Note: CLAUDE.md's palette and font sections are out of date; this file wins where they disagree.

---

## 0. The current site (Nov 30, later)

Anthony asked to rebuild the site on the layout and interactions of leandropuca.it, in his own colors. It was built as a gray wireframe at `/wireframe`, styled, then moved to the real addresses on Nov 30:

- `/` is the home page, `/work/<folder>` the project pages, `/studies/<folder>` the group pages, plus a 404. The shared shell is `src/layouts/Site.astro`.
- `/about`, `/work` and `/wireframe` redirect to `/#about`, `/#work` and `/` (`redirects` in `astro.config.mjs`). There's no separate about page yet; the home page's About section covers it.
- The old design (Wire and Kit layouts, `src/data/projects.ts`, `src/assets/work/`, `public/assets/` moments, the old about and credits pages) was removed in the same commit. It's all in git history before that commit if anything needs to come back. **Sections 1 onward below describe that old design.** Read them for history and the reasons behind choices, not for how the code works now.
- `public/share.jpg` is a 1200×628 shot of the new hero.
- Work lives in `src/content/projects/` and `src/content/studies/` (Astro content collections, schema in `src/content.config.ts`). `ADDING-WORK.md` explains it in plain words.
- His answers so far: mixed navy and white screens; a condensed display face for big headings: **Anybody** at 60% width, weight 800 (picked Nov 30 over Sofia Sans Extra Condensed and League Gothic); hero is his surname, smaller, sitting low on the bottom strip (he picked version B of three); Studies groups are Posters, Graphics, Photography; extra sections are the giant list and process cards.
- Colored Nov 30 in the PDF blues: navy and white screens; blue is text only on white, pale is the accent on navy, blue is a fill (hovered card, cursor, resume button, the marker behind "art director"). Work photos are in full color. The hero headshot is tinted navy with `mix-blend-mode: luminosity` over a navy box.
- Work section shows only Vita Lenta and Twisted Toons (Crunchy's, Spotify, ASP have `hide: true`). Three or fewer cards sit side by side; four or more turn the sideways scroll back on.
- Project pages show the work in a justified grid (rows share a height, every piece at its own shape) and support video (`video:` entries, compressed with ffmpeg, which is now installed via Homebrew).
- Full-size exports live in `originals/` (gitignored, ~127 MB). Web copies in `src/content` are 2400px JPGs.
- Studies groups: Design Studies (Sanuk, Midnight Manor for now) and Photography. Anthony is still adding to Design Studies: his `Artboard 1.png` (NBA infographic, low-res; a sharper copy is in git history as `graphics/artboard.jpg`) and `Project 3.pdf` (vector Lumina map) sit in `src/content/studies/graphics/`, not wired in yet.
- Preview servers in `.claude/launch.json`: `wireframe` is the dev server (port 4322, `--ignore-lock` so it can sit next to another session's server on 4321; the name is left over from the wireframe stage). `built` serves the production build on 4323 after `npx astro build`.
- Hero photo: `src/assets/about/hero.jpg`, an AI headshot he made with Higgsfield after several rounds (earlier ones looked older and too polished). It fills the hero; the About section still uses the real street photo.

## 1. Where things stand

**Not committed yet.** The last commit is `5a1c74d` (the quieter pass), and it's pushed. Everything below it in this list is sitting uncommitted in the working tree. Commit it first thing:

- the new home and about swapped in at `/` and `/about` (the `/wireframe` pages are gone)
- the project pages moved to the new look
- the four scroll moments
- the new `share.jpg`
- the `.impeccable/config.json` ignores
- the `moments` preview server in `.claude/launch.json`

Leave `.agents/`, `.claude/skills/` and `skills-lock.json` out. That's the 43 MB tasteskill install, kept out of the repo on purpose.

**Where the direction comes from:** Anthony's CAS 204 *Personal Brand Guidelines* PDF (`~/Desktop/FALL 26/CAS 204/Personal Brand Guidelines.pdf`). It's 9 slides: name, "Who am I", bio with a street photo, a mood board (music and DJ life), colors and type.

**Look:**
- **Colors:** the PDF's four blues only. Navy `#112D4E`, blue `#3F72AF`, pale `#DBE2EF`, white `#F9F7F7`. The old red is gone. He chose this over my pushback, so don't reopen it unless he does.
- **Blue as text:** only on white, where it reads at 4.6:1. On pale or navy, blue is a fill or a thin line, never text.
- **Font:** Inter Tight (Google Fonts), standing in for Neue Haas Grotesk, which is paid. He picked Neue Haas over the PDF's Helvetica.
- **Quiet:** after an `/impeccable quieter` pass, white and pale carry the pages, navy opens the home page and closes every page, and blue is the one accent. Weights are lighter, and there are no labels above headings and no arrow characters.
- **Nav:** it takes the color of whatever screen is under it.
- **One screen per section:** every section is exactly one or two screens tall at 1440×900, from the taste skill's layout rules.

**Code:**
- `src/layouts/Wire.astro` is the shared layout for the home, about and project pages: nav, the "Let's talk" close, color tokens, and the moment loader.
  - Its props are `page`, `ground` (the first screen's color, so the nav doesn't flash on load) and `moments` (which moments the page loads).
  - `--bleed` pulls an image off the right edge. It uses only `vw`; see section 5 for why.
- `src/pages/index.astro`, the home page, in order:
  1. Navy hero: the name big, a rotating "brand designer / art director / DJ", and the Vita Lenta cover off the right edge.
  2. Vita Lenta.
  3. Twisted Toons.
  4. Studies and photos (giant type).
  5. The "Who am I?" teaser.
  6. The close.
- `src/pages/about.astro`, in order:
  1. Pale hero: "Who am I?" and the street photo.
  2. Resume, in 4 columns.
  3. "After hours" on navy: music and DJing, with the Midnight Manor flyer.
  4. The close.
- `src/pages/work/[slug].astro`, the project pages:
  1. Hero: the name big, spec rows, the cover off the right edge.
  2. Images in groups of four, laid out by shape:
     - Wide groups (slides, cans) show at their own shape with no panel. They take one screen, or two with one pair per screen.
     - Tall groups (posters, photos) sit whole on pale panels.
  3. Next project.
  4. The close.
  - Design Studies has no cover, so its hero shows a 4-image grid that leads with the Jeep.
- **Still in the old navy, cream and red look (`Kit.astro`):** `/work` (the list), `/credits` and the 404 page.
- `src/assets/about/anthony-street.jpg` is pulled from page 3 of the PDF. It fills the missing headshot.
- `src/data/site.ts`: "A junior in college" is now "A senior in college".
- `public/share.jpg` is a 1200×628 crop of the new navy hero.

**Motion:** taste-skill moments, plain JS with no React. They live in `public/assets/moments/` and are mapped to the palette in Wire's `:root`.

| Moment | Where | Notes |
|---|---|---|
| `giant-type-pass` | Home, Studies and photos | The Jeep shows through "Studies and photos" with `focusY: 44`, aimed at the trees and the red body. |
| `picture-develops` | About hero photo | The film look, about 1.6 s, once. It also plays on phones. |
| `line-carries-colour` | About, After hours | `--mo-from: var(--white)` |
| `iris-opens` | Project pages, Next project | `--mo-from: var(--white)` |

- **Rules:**
  - One or two moments per page, and each moment once per page.
  - `line-carries-colour` and `iris-opens` can't share a page.
  - Both of those need their screen to sit on a different color than the screen before it.
- **Phones and reduced motion:** everything except picture-develops shows as a still page. That's how the moments are built.
- **Expected flags:** the taste skill lists giant type, line and iris as tech-only. Anthony picked them anyway, so `moments.mjs check` will flag them.

**Checks done:**
- Quick browser checks at 1440 and 390: section heights, no sideways scroll, every tap target at least 44px tall.
- Settled shots from the skill's `shoot.mjs`, including one with reduced motion.
- The production build passes.
- **Not done:** the full tasteskill gate on the new pages. Run it once at the end.

---

## 2. Decisions this session

- **A gray wireframe came first, then styling.** He called it "drastically better" and "much cleaner". Structure got approved before any color.
- **The PDF's blues over his red.** His call, over my note that the four blues are a common ready-made palette.
- **Neue Haas Grotesk over Helvetica.** Inter Tight stays as the free stand-in until he licenses it.
- **The quieter pass.** He ran `/impeccable quieter`, and the result was committed.
- **The contact screen.** The email set huge and cropped read as "cut off". It's now "Let's talk" set big, with the email readable underneath.
- **Motion.** He asked for React Bits plus scroll animations and wanted preview links before anything shipped.
  - **React Bits shortlisted but not picked:** Scroll Mask ("type" mode), Loupe Image and Hover Preview. React is not installed.
  - **Picked from the taste skill's gallery:** giant type, picture develops, line carries the colour, and iris opens.
- **The home page studies grid was cut** for the giant type. It can come back as a second screen under the type if he misses it.

## 3. What Anthony liked and didn't

**Liked:**
- The PDF as the source of the look.
- Gray structure first.
- Plain critique.
- Clear multiple-choice questions with a recommended pick.
- Approving motion from links before anything is built.
- Plain explanations of `git push` output. He runs `git push` himself.

**Didn't like (this session):** the cropped email. From earlier sessions, still true:
- glow, blur or tilt
- stock textures
- long silent checks
- deploy or domain talk before he says the site is done

---

## 4. Open items

**Work to do:**
1. Commit the work listed in section 1.
2. Move `/work`, `/credits` and 404 onto `Wire.astro`. After that, check whether `Kit.astro` and the old kit files in `public/assets/` (`system.css`, `system.js`, `ui/`, `layout/`, `motion/`, `moments/pinned-chapters/`) are still used, and remove whatever isn't.
3. **Resume screen:** half empty on desktop. Add a Skills column, or fold it into the about hero.
4. **Lumina:** done Nov 30. It's no longer its own project. The map is a full-width screen inside Design Studies ("Lumina transit map"), and the home page Lumina screen is gone.
5. **The Jeep in the giant type** reads subtle because the photo is dark. The tiger would show through more clearly if he wants it bolder.
6. **Docs:** `DESIGN.md` and `PRODUCT.md` still describe the old MuseoModerno, red and React Bits system. Run `/impeccable document`, or rewrite them.
7. **Impeccable housekeeping:** it reported setup drift, which `/impeccable doctor` fixes, and an update to v4.11.1 (`npx impeccable update`). Neither has been run.

**Waiting on Anthony:**
- A photo of him DJing at Harper's, for the music screen.
- Whether "ANTWEK" on the Midnight Manor flyer is his DJ name. If it is, it goes in the copy.
- A Design Studies cover.
- More Lumina images.
- Project years, plus a few lines per project (brief, idea, decisions) to turn the project pages into short case studies.
- Whether to license Neue Haas or keep Inter Tight. Either way, self-host the font later.

**Small things to know:**
- `.claude/launch.json` has a second preview, `moments` on port 4400. It serves the taste skill's demo gallery (`/moments/gallery.html`) for browsing only and doesn't affect the site.
- Two design-hook exceptions are saved in `.impeccable/config.json`: Inter Tight as an intended font, and "gradient text" in `giant-type-pass/moment.css`. That one is a false alarm: the "gradient" is a flat tint over a photo.

---

## 5. What worked and what didn't

**Worked:**
- Up-front questions (four at once) before building.
- A gray wireframe before styling.
- Pulling real content and the PDF's own photo instead of placeholders.
- Measuring in the browser with JS (section heights, overflow, tap targets) at 1440 and 390, instead of rerunning slow checks.
- The skill's `shoot.mjs` (headless Chrome) for motion end states and reduced motion.
- Preview links for approval: React Bits docs and GIFs, plus the local moment demos.

**Didn't, and how to avoid it:**
- **The browser pane was hidden**, so the page ran as a background page. Animations and timers slowed down, and screenshots caught the hero entrance halfway. Use `shoot.mjs` or `impeccable shot` for anything timed, or ask him to show the pane.
- **The bleed bug.** `100%` inside a custom property resolves against the box where it's used. `margin-right: calc((var(--edge) - 100vw) / 2)` gave a 1011px image frame. The fix is `--bleed`, built from `vw` only.
- **Buttons shrinking on phones.** `flex: 1 1 100%` on buttons in a column made them 18px tall there. Use `width: 100%` instead.
- **Find-and-replace edits failing.** They hit duplicate matches where the phone rules repeat the desktop ones. Anchor with more context.
- **Reading the PDF.** There's no poppler. Pages were rendered with a Swift PDFKit script, and the embedded images came out with `pypdf`.

---

## 6. Asking for changes (unchanged, still useful)

```
Goal: what this change is for, in one line
Pages: which pages (and which not)
Reference: screenshot + "take: …" + "ignore: …"
Locked: what must not change (palette, font, a section)
Avoid: what you don't want
Content: file paths or pasted text; real or placeholder
Done when: how you'll judge it
Ask first: yes/no, how many questions max
```

Feedback that works: keep / change / kill lists, pointing at one thing, and "lock", "try" and "compare". Commit after each approved step.

## 7. Next steps

1. Commit, then push.
2. Move `/work`, `/credits` and 404 to the new look.
3. Add his photos and notes, then turn the project pages into short case studies.
4. Fix the resume screen.
5. Update `DESIGN.md` and `PRODUCT.md`.
6. Run one full check (the tasteskill gate) once every page is on the new look.
