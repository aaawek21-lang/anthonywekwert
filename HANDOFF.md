# Handoff: anthonywekwert.com

Written Nov 30, 2026, end of day. Covers the Nov 30 session, where the site was rebuilt on the layout and interactions of leandropuca.it. Replaces every earlier handoff.

Read this first, then CLAUDE.md. CLAUDE.md's palette, typography and "one typeface" sections are out of date. This file wins where they disagree.

---

## 1. Where things stand

- **Everything is committed and pushed to `main`.** Cloudflare Workers Builds (project `anthonywekwert`) builds every push to `main`; the last builds passed. The workers.dev address is in the Cloudflare dashboard.
- **The domain still points at Cargo.** Don't bring up the domain or deploys unless Anthony does (see section 5).
- **Left out of git on purpose:**
  - `.agents/`, `.claude/skills/`, `skills-lock.json`: the 43 MB tasteskill install.
  - `src/content/studies/graphics/`: his unfinished Design Studies files (`Artboard 1.png`, `Project 3.pdf`). Not wired in.
- **Placeholder text that is live right now:**
  - Vita Lenta's Overview, Brief and Approach say "[Your words: …]".
  - The home page Process section is my draft copy, with a "Draft copy" tag.
  - The fourth stat on the home page is "00 / Your number here".

## 2. What we did today, in order

1. Folded Lumina into Design Studies instead of its own project.
2. Rebuilt the site on leandropuca.it's layout and interactions, in original code with his content. Gray wireframe at `/wireframe` first, styling second.
3. His answers up front: mixed navy and white screens; a condensed face for big headings; his surname cropped big in the hero; a giant type list for side work; process cards.
4. Hero: a headshot he made with Higgsfield (after several rounds; earlier ones looked older and too polished), the surname WEKWERT sitting low (version B of three), tagline "Brand designer and art director".
5. Colored in the four blues from his brand guidelines PDF. Heading font: **Anybody** (option C of three).
6. Built the content system: folders plus an `index.md` per project and per group, explained in `ADDING-WORK.md`.
7. Work section: only Vita Lenta and Twisted Toons for now. Crunchy's, Spotify and Alpha Sigma Phi wait with `hide: true`.
8. Wired in his new exports. Renamed and shrunk them, built a grid that keeps every piece at its own shape, and compressed the Vita Lenta videos with ffmpeg (installed via Homebrew with his OK). Full-size files live in `originals/`, which git ignores.
9. Merged Posters and Graphics into one Design Studies group in the Studies list. He's still adding to it.
10. Renamed Twisted Toonz to Twisted Toons to match the cans.
11. Moved the new design to the real addresses and deleted the old design's code (Wire and Kit layouts, old project data, image copies, scroll moments, old about and credits pages). Added redirects, a new 404 and a new share image.
12. Fixes he pointed at:
    - the "art director" marker overlapping the line above
    - the two hero blurbs starting at different heights
    - the About statement now the paragraph from his resume, word for word
    - the skill pills now the 8 skills from his resume, 4 across
13. New home page order: Work, Studies, About, Experience, Process, Contact. Work is navy right under the hero (his call). "Let's talk" is white on the home page (his call).

## 3. How the site works now

**Pages**
- `/` home: `src/pages/index.astro`
- `/work/<folder>` project pages: `src/pages/work/[slug].astro`
- `/studies/<folder>` group pages: `src/pages/studies/[group].astro`
- 404: `src/pages/404.astro`
- `/about`, `/work` and `/wireframe` redirect to `/#about`, `/#work` and `/` (`redirects` in `astro.config.mjs`). There's no separate about page.

**Shared shell:** `src/layouts/Site.astro` holds the nav, cursor, hover peek, the "Let's talk" contact, the color tokens and every interaction script. Its props:
- `ground`: the first screen's color, so the nav starts right.
- `contactNo`: the number on the contact label ("06").
- `contactGround`: the contact's color. Set it to the opposite of the section above it. The home page passes `light`; project pages work it out.

**Home page sections and grounds**

| # | Section | Ground |
|---|---|---|
| | Hero | navy |
| 01 | Work | navy |
| 02 | Studies | white |
| 03 | About | navy |
| 04 | Experience | white |
| 05 | Process | navy |
| 06 | Contact | white |

**Look**
- Colors: navy `#112D4E`, blue `#3F72AF`, pale `#DBE2EF`, white `#F9F7F7`. Blue is text only on white (4.6:1). On navy the accent is pale, and blue is a fill: the hovered card, cursor, resume button and the marker behind "art director".
- Grounds come from the classes `.g-dark` and `.g-light`, which set `--soft`, `--rule`, `--acc`, `--pill` and `--panel`. Use those tokens rather than fixed colors, so a section can switch ground. The About statement's dim color is the one exception, set per ground.
- Type: Anybody at 60% width, weight 800, uppercase for headings (`.d`); Inter Tight for everything else. Both load from Google Fonts.
- The hero headshot is tinted navy with `mix-blend-mode: luminosity` over a navy box. Work photos stay in full color.

**Interactions** (plain TypeScript in `Site.astro`, no React):
- Lenis smooth scroll.
- The nav takes the color of the screen under it.
- The About statement lights up word by word as you scroll.
- Stats count up when they come into view.
- A cursor dot that grows into "View" over cards.
- The giant Studies list shows a peek image on hover.
- The resume button is magnetic.
- The hero letters thin out near the cursor (variable font weight).
- Looping videos play only while in view.
- The Work section turns into a pinned sideways scroll at four or more projects. At three or fewer, the cards sit side by side.

**Content** (Astro content collections, schema in `src/content.config.ts`)
- `src/content/projects/<folder>/index.md` plus images and videos. The `images:` list takes `image:` or `video:` entries (`poster`, `ratio`, `loop`, `wide`, `title`, `caption`).
- `src/content/studies/<folder>/index.md`: a group with `items:`.
- Folders starting with `_` are templates and never show.
- The project grid packs rows to about a 2.6:1 strip, so every piece keeps its shape. `wide: true` gives a piece its own row.
- Videos go through `import.meta.glob` with `?url`. Keep each under Cloudflare's 25 MiB file limit; the largest now is 5 MB.

**Copy that should match his resume** (`public/resume.pdf`): the About statement and the skill pills. If the resume changes, change these too. The pills list is `skills` near the top of `index.astro`.

**Preview servers** (`.claude/launch.json`)
- `wireframe`: the dev server on port 4322, with `--ignore-lock` because another session's server often holds 4321. The name is left over from the wireframe stage.
- `built`: serves the production build on 4323, after `npx astro build`.
- When Anthony runs `npx astro dev` himself while 4322 is taken, his copy lands on 4323.

**Share image:** `public/share.jpg` is a 1200×628 headless Chrome shot of the hero, taken from the built site so the dev toolbar doesn't show. Re-shoot it when the hero changes:
1. Run `npx astro build`.
2. Start `built`.
3. Shoot it: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=1200,628 --virtual-time-budget=6000 --screenshot=share.png http://localhost:4323/`
4. Turn it into a JPG: `sips -s format jpeg -s formatOptions 85 share.png --out public/share.jpg`

## 4. Open items

**Work to do**
1. **Design Studies.** When he says it's done:
   - Turn `Project 3.pdf` (the vector Lumina map) into a sharp image.
   - Offer the higher-res NBA infographic from git history (`src/content/studies/graphics/artboard.jpg` in commit `c9cd6a0`) in place of his 576px `Artboard 1.png`.
2. **Case-study words for Vita Lenta.** His words, not mine. Then project years.
3. **Process copy.** Mine, marked draft. He should rewrite it or cut the section.
4. **The fourth stat.** It's still "Your number here".
5. **Repetition.** "Creative Advertising at Michigan State, graduating May 2027, runs brand and social" appears in the hero blurb, the About statement and the paragraph under the street photo. Rewriting that paragraph is the fix. I flagged it; he hasn't decided.
6. **Twisted Toons flavor names.** The lineup says Royal Peach and Lieut. Lemon, but the single cans say Peach Panic and Lemon Ace. He should pick one set.
7. **A third project.** Crunchy's is the quickest. Its folder is ready with `hide: true`.
8. **An about page in the new style**, if he wants one. The old "I am…" list and hobbies are still in `src/data/site.ts`.
9. **Stale docs.** `DESIGN.md` and `PRODUCT.md` still describe an old system (MuseoModerno, red, Toonz). `.impeccable/config.json` still has a gradient-text exception for a deleted file.
10. **One full check** of the finished pages, such as `/impeccable audit`. Only quick browser checks have run so far.
11. **Small things:**
    - Self-host the two fonts.
    - Overscrolling past the white contact on the home page shows navy, because `html` is navy.
    - The studies pages run white, white, then a navy contact.

**Waiting on Anthony:** the Vita Lenta words, project years, the flavor names, the rest of Design Studies, the fourth stat, and whether to keep the Process section.

## 5. Working with Anthony

**Likes**
- Multiple-choice questions with a recommended pick.
- Preview links, and versions to flip between before he picks.
- Honest critique.
- Plain explanations of terminal output.
- A commit after each approved step.
- He usually runs `git push` himself. Today he asked me to push.

**Doesn't like**
- Glow, blur, tilt and stock textures.
- Long silent checks. Give quick updates instead.
- Deploy or domain talk he didn't start. Today he asked for the push himself, so it was fine to report on Cloudflare. Still don't raise the domain move unprompted.

**How he gives feedback:** he clicks an element in the browser pane and says what's wrong in a few words ("these are not even heights", "this should match the paragraph off my resume"). Fix that thing, check it at 1440, about 1000, 768 and phone widths, and say what changed.

## 6. What worked and what didn't

**Worked**
- Questions up front, then a gray wireframe, then color.
- Measuring with JavaScript in the browser pane (row widths, overlaps, line counts, grounds in order) at several widths, instead of eyeballing.
- Headless Chrome for crisp screenshots at exact sizes.

**Didn't, and how to avoid it**
- **Another session's dev server on 4321 served stale content.** Run your own on 4322 with `--ignore-lock`.
- **The browser pane closes or hides between turns.** Reopen it with `preview_start` and a `url`. After switching to the mobile preset, reload the page; once the layout came out at the wrong width.
- **zsh globs.** Quote patterns (`--include='*.astro'`) and paths with brackets (`'src/pages/work/[slug].astro'`). An unquoted glob that matches nothing aborts the whole command chain.
- **`git rm` then `git mv` into the same folder fails**, because the folder is gone. Run `mkdir -p` first.
- **Anthony edits and deletes files himself mid-session.** Check `git status` before moving or deleting anything, and ask about files you didn't make.
- **CSS gotchas from today:**
  - An inline background on tightly leaded text paints the font's full height and covers the line above. Use `inline-block`.
  - Grid `1fr` columns with `nowrap` text come out unequal. Use `minmax(0, 1fr)`.
  - Stretching flex items to fill rows blows up a short last row. Equal grid cells look better.

## 7. Asking for changes (template)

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

## 8. Next steps

1. Fill in the Vita Lenta words and the fourth stat, and decide on Process.
2. Finish Design Studies, then wire in its new pieces.
3. Add Crunchy's as the third project.
4. Rewrite `DESIGN.md` and `PRODUCT.md` for this design.
5. Run one full check of the finished pages.
6. When he says the site is done: point the domain here (see CLAUDE.md), then cancel Cargo.
