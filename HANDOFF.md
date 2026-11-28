# Handoff: anthonywekwert.com

Written Nov 28, 2026. Read this first in a new session, then CLAUDE.md. It covers where the site is, what Anthony liked and didn't, what worked and didn't in how we built it, how to spend fewer tokens next time, and how to ask for things so the first try lands.

---

## 1. Where things stand

- **Live code:** commit `2f2aa23` on `main`, pushed to GitHub. Astro, no React.
- **Look:** navy `#071B2B` ground, cream `#E4E2DD` text, red `#C3303A` accent (Anthony's red `#7A1E24` lightened in the same hue so buttons pass contrast on navy). Font: Host Grotesk. Built with the tasteskill design skill; its kit lives in `public/assets/`.
- **Pages:** home (`src/pages/index.astro`), about, work list, four project pages (`src/pages/work/[slug].astro`), credits, 404. They all share `src/layouts/Kit.astro` (head, nav, footer).
- **Content lives in:** `src/data/projects.ts` (projects, words, image paths), `src/data/site.ts` (email, LinkedIn, Instagram, resume, About content). Images go in `src/assets/work/<project>/`, never in `public/`.
- **Checks:** home page passed the tasteskill gate (`GATE: PASS`, one logged waiver in `.taste-skill/waivers.json`, a false alarm). Every page is clean on the layout check at 1440, 1024, 820, 768 and 390, and copy-lint is clean on all nine pages.

**Still missing (Anthony to supply):**
- Headshot (`public/anthony.jpg` or into `src/assets/`).
- A cover image for Design Studies (it shows its title on a block for now).
- More Lumina images (its page has only the map).
- Project years and a few lines per project (brief, idea, decisions).

**Out of date:**
- `DESIGN.md` still describes the old MuseoModerno, cropped-type system. Fix with `/impeccable document`, or delete it if Impeccable is retired.
- `PRODUCT.md` still mentions React Bits components that were removed.
- The tasteskill install (`.agents/`, `.claude/skills/`, `skills-lock.json`, 43 MB) is not committed on purpose. Commit it only if you want it in the repo.

---

## 2. What Anthony liked

- **The palette.** Navy, cream and red survived every redesign. It's the one thing never in question.
- **Real content over filler.** Pulling his real project names, words and images from the old Cargo site made the biggest jump in quality. "This looks really good" came right after that.
- **His old site's hierarchy:** "Hi, I am:" / name / "I am a:" / rotating title / pitch line.
- **Plain, honest critique.** Catching things like "the cups project is Vita Lenta, not ULM" and "torn paper is the texture you banned."
- **Super 8 Studio as a reference** (navy page, big type, clean project cards) over Reframe.
- **The React Bits portfolio template's two-column grid** for showing work.
- **Plain-language explanations** of git output and of what each step does.
- **Being asked**, with clear options, before big choices ("ask questions, don't assume").

## 3. What Anthony didn't like or changed his mind on

- **Project-first home page** ("in your face"). He wanted a landing that says who he is first.
- **The cropped WEKWERT banner hero.** Replaced by React Bits.
- **React Bits heroes:** Pin Screen, then Stipple Type, then all React Bits removed in the final rebuild.
- **Reframe HK as a reference** (swapped for Super 8 mid-question).
- **Stock photos of hands sketching.** He wanted "a nice abstract" instead.
- **Waiting.** Long check runs with no update ("what is taking so long").
- **Deploy and domain reminders.** Not until he says the site is done.

---

## 4. What worked

- **Up-front multiple-choice questions** with a recommended option. Fast for him to answer, and they removed guesswork.
- **Pulling content from the existing site** instead of writing placeholders.
- **One shared layout** (`Kit.astro`). Fixing the footer once fixed every page.
- **Astro's image pipeline.** The home page went from 988 KB of images to 183 KB on a phone.
- **Measuring in the browser** (section heights, gaps) before rerunning the slow checker. Each browser measure took seconds; each full check took minutes.
- **Saving tool output to a file** and reading only the FAIL lines.
- **Committing after each approved milestone,** so rollbacks were always one command.

## 5. What didn't work

- **Direction churn.** The home page went through six directions in about a week: project cards, banner landing, Pin Screen hero, Stipple hero, old-site hierarchy, then a full tasteskill rebuild. Each one was fully built, checked and then thrown away. This was the biggest cost by far.
- **Two design skills at once.** Impeccable and tasteskill have different rules. The Impeccable hook flagged tasteskill's dealt font, and DESIGN.md went stale.
- **React Bits against the house rules.** Most of its pieces glow, blur, tilt or use WebGL, which the style rules ban. Each one needed edits to its own code to fit, and then got removed anyway.
- **Slow check loops.** The full tasteskill check (five screen sizes) takes 3 to 5 minutes. It ran seven times, plus three gate runs. Most of those runs fixed tablet and phone spacing.
- **My own mistakes that cost rounds:** inline `style` values overriding the CSS I wrote three times; a duplicated import; a fix that made the hero name disappear. Each cost a rebuild and a recheck.
- **Changes mid-run.** The reference site and the photo direction changed after research was already done, so that research was wasted.
- **Crawling reference sites with screenshots.** Many screenshots per site to understand a layout he could have described in three lines.

---

## 6. How to make this cheaper (tokens and time)

1. **Lock the direction before any code.** Write a short `DIRECTION.md` (template in section 7) and agree on it first. Changing a direction in writing costs almost nothing; changing it after a build costs a full rebuild.
2. **Use one design skill per project.** Pick Impeccable or tasteskill. If tasteskill stays, run `/impeccable hooks off` so the two don't argue, and drop or regenerate DESIGN.md.
3. **Bring references as screenshots plus three bullets:** what to take, what to ignore. Drag the screenshots into the chat. That's cheaper than me crawling the site.
4. **Put assets in one folder before starting** (for example `inbox/`): headshot, covers, logos, a text file of captions and facts. No scraping, no stock hunts.
5. **Batch feedback.** One message with every change ("keep / change / kill" list) instead of several small ones. Interrupt a running task only for a direction change.
6. **Ask for quick checks while iterating and a full check at the end.** Say "quick check" (one or two sizes) or "full check" (all five sizes plus the gate).
7. **Name the scope:** "home page only", "project pages only", "whole site". Scope creep inside one request is where long turns come from.
8. **Start a fresh session per phase** and point it at this file. A long session re-reads its whole history on every reply, so each message gets more expensive over time. Use a new session after each milestone, or `/compact`.
9. **When you know the answer, say it as an instruction** ("make the hero headline 20% smaller on phones") instead of a question.
10. **Skip "run the whole skill" when you don't need it.** Name the steps you want, for example "build and quick check only, no report."
11. **Commit after each approved step** (keep doing this), so trying something bold is cheap to undo.

---

## 7. How to say what you want so the first try lands

### A brief template (copy, fill in, paste)

```
Goal: what this page or change is for, in one line
Pages: which pages are in scope (and which are not)
Reference: link or screenshot + "take: …" + "ignore: …"
Locked: things that must not change (palette, font, copy, a section)
Avoid: things you don't want (glow, stock people, centered layouts…)
Content: file paths or pasted text; what's real, what's a placeholder
Done when: how you'll judge it (e.g. "work visible in first screen on phone")
Ask first: yes/no, and how many questions max
```

### Ways to give feedback

- **Keep / change / kill.** Three short lists after looking at a screenshot.
- **Point at one thing.** "The about photo crop loses the red stripe on phones" beats "make the about section better."
- **Score it.** "7/10. Fix the hero spacing and the footer and it's a 9."
- **Use decision words.** "Lock" (never change again), "try" (an experiment I can drop), "compare" (show me two versions side by side before building either).
- **Separate taste from rules.** "I like big type" is taste; "the name must be readable on a phone" is a rule. Rules get checked, taste gets proposed.
- **Say when a change applies.** "Stop and switch" (drop the current work now) vs. "after this" (finish, then change).
- **Show, don't describe.** A screenshot with a circle on it is worth a paragraph.

### An example in this project's terms

```
Goal: project pages that make Vita Lenta and Twisted Toonz look strong to a creative director
Pages: /work/vita-lenta and /work/twisted-toonz only
Reference: [screenshot of a case study I like], take: big full-width images and short text blocks between them; ignore: their dark gradient header
Locked: navy/cream/red, Host Grotesk, the home page
Avoid: carousels, captions under images, any 3D or glow
Content: inbox/vita-lenta/ (6 images + notes.txt with the brief and 3 decisions)
Done when: each page reads as brief → idea → 3 decisions → final images, and passes a quick check at 1440 and 390
Ask first: yes, 3 questions max
```

---

## 8. Good next steps

1. Supply the headshot, a Design Studies cover and the per-project notes (years, brief, decisions).
2. Turn each project page into a short case study (brief, idea, decisions) using those notes.
3. Pick one design skill and clean up: regenerate or remove DESIGN.md, update PRODUCT.md.
4. When Anthony says the site is done: point the domain and launch (not before).
