---
name: Anthony Wekwert
description: Portfolio for a brand designer. Four blues, two typefaces, flat navy and white screens, heavy condensed caps.
colors:
  navy: "#112D4E"
  blue: "#3F72AF"
  pale: "#DBE2EF"
  white: "#F9F7F7"
  navy-panel: "#183659"
  navy-pill: "#22426A"
  navy-soft: "#B4C0D3"
  navy-rule: "#2E4766"
  white-soft: "#4A5D73"
  white-rule: "#D9DEE6"
typography:
  display:
    fontFamily: "Anybody, Inter Tight, sans-serif"
    fontStretch: "60%"
    fontWeight: 800
    textTransform: uppercase
    lineHeight: 0.88
    letterSpacing: "-0.01em"
  statement:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.6vw, 56px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "20px"
    lineHeight: 1.45
  body:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "16px"
    lineHeight: 1.6
  small:
    fontFamily: "Inter Tight, system-ui, sans-serif"
    fontSize: "13px"
    lineHeight: 1.5
rounded:
  card: "14px"
  inner: "8px"
  pill: "999px"
spacing:
  section-top: "140px"
  section-bottom: "120px"
  edge: "min(1320px, 100% - 96px)"
  edge-phone: "calc(100% - 40px)"
components:
  card:
    backgroundColor: "{colors.navy-panel}"
    hoverBackground: "{colors.blue}"
    rounded: "{rounded.card}"
  pill:
    backgroundColor: "{colors.navy-pill}"
    rounded: "{rounded.pill}"
  resume-button:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.white}"
    shape: "148px circle"
---

# Design System: Anthony Wekwert

## Overview

A portfolio for creative directors and recruiters who give it seconds. The work shows fast, the type does the rest. Screens alternate flat navy and flat white. No gradients, textures, shadows or glows.

Display type runs very big, but whole: the hero surname, "Not here" on the 404 and "Let's talk" in the contact close fit inside the frame. He chose on Dec 2 not to crop them.

## Colors

The four blues from his Personal Brand Guidelines PDF. Nothing else.

- **Navy `#112D4E`**: ground for dark screens, text on white screens.
- **White `#F9F7F7`**: ground for light screens, text on navy.
- **Blue `#3F72AF`**: the accent. On white it can be text (4.6:1). On navy it is only a fill: hovered card, cursor, resume button, the hero marker, the label square.
- **Pale `#DBE2EF`**: accent text on navy, panels on white, focus rings on navy.

Each ground sets its own secondary tones (`--soft`, `--rule`, `--pill`, `--panel`) as solid tints, never see-through.

### Named rules
**Blue is text only on white.** On navy, accent text is pale.
**Screens alternate.** Two same-ground screens in a row get a 1px rule between them.

## Typography

- **Display:** Anybody at 60% width, weight 800, uppercase, line height .88. Headings, numbers, the name, dates.
- **Everything else:** Inter Tight 300–600.

The display face scales big: card titles 40–56px, section titles 64–128px, list names up to 200px, the contact close up to 320px. Running text uses `text-wrap: pretty` so paragraphs don't end on one word.

## Layout

- One content edge: `min(1320px, 100% - 96px)`, 20px gutters on phones.
- Sections open with a label: blue square, display number, plain name ("■ 01 Selected work"). The numbers follow page order.
- Asymmetric and left-weighted. Dense blocks against open space.
- Project pages go title → facts → the work (full width rows) → overview, brief, approach. Wide pieces get a row each; the rest share even rows of up to three. Vita Lenta uses the Scroll Stack instead, with blue (#3F72AF) cards and white type.
- Studies pages lead with one big piece, then rows that share a height, never cropped.

## Motion

Lenis smooth scroll. The about statement lights up word by word. On desktop with four or more projects, the work screen pins and the cards slide sideways. Hero letters near the mouse thin from 800 to 350. A trailing dot cursor grows into a "View" circle over work. All of it turns off under reduced motion.

## Components

- **Corners:** photos, cards and panels round at 14px; images inside a card at 8px. He chose this on Dec 2.
- **Card:** flat navy panel, image 4:3, title, one line, tags pinned to the bottom. Hover floods blue.
- **Pills:** fully round, 13px (12px small).
- **Giant list:** display names up to 200px with rules between; hover dims the others and shows a preview by the cursor.
- **Steps:** three panels on a subgrid so titles line up.
- **Resume button:** 148px blue circle that leans toward the cursor.

## Do's and Don'ts

### Do
- Set display type big, but keep it whole.
- Keep the work first and large.
- Keep copy plain and matched to the resume.

### Don't
- Add a color outside the four blues.
- Add a second display face, gradients, shadows, glows or textures.
- Center things with even margins.
