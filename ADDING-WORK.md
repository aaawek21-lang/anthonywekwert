# Adding work to the site

All your work lives in two folders:

- `src/content/projects/` is the big projects. Each one gets a card in the sideways scroll and its own page.
- `src/content/studies/` is the smaller work, sorted into groups (Posters, Graphics, Photography). Each group is a big name in the Studies list and gets a page with every piece.

Each folder holds an `index.md` (the text) and the images. The site reads them when it builds.

Right now the new design lives at `/wireframe`. Once it's done it moves to the real home page, and these folders stay the same.

---

## Add a piece to a group (the quick one)

1. Put the image in the group's folder, for example `src/content/studies/posters/`. Use a simple name: lowercase, dashes, no spaces (`crunchys-taco-night.jpg`).
2. Open that group's `index.md` and add four lines under `items:`, lined up like the ones above them:

   ```yaml
     - image: ./crunchys-taco-night.jpg
       title: Taco Night
       note: Poster, 2026
       alt: Crunchy's taco night poster with a cartoon taco
   ```

3. Save. With the dev server running, the page updates.

The order in the file is the order on the page, reading down each column. Move the four lines up or down to reorder.

## Start a new group

1. Copy `src/content/studies/_template` and rename the copy, for example `src/content/studies/logos`.
2. Put the images in it, and fill in its `index.md`.
3. Change `hide: true` to `hide: false` when it's ready.

`order:` sets where it sits in the Studies list. 1 is first.

## Add a project

1. Copy `src/content/projects/_template` and rename the copy, for example `src/content/projects/crunchys`.
2. Put the images in it, including one called `cover.jpg`.
3. Fill in `index.md`. Delete any section you don't need (`overview`, `brief`, `approach`) and the page skips it.
4. Change `hide: true` to `hide: false` when it's ready.

`order:` sets where the card sits in the sideways scroll.

On the project page, each image in `images:` gets its own row. `title` and `caption` show beside it and stay put while it scrolls past. Leave them out and you just get the number.

## Things that trip people up

- **Spaces matter.** The lines under `items:` and `images:` start with two spaces, then `- `. The lines under that start with four spaces. Copy an existing block and change the words.
- **Quotes.** If your text has a colon (`:`) or starts with `[` or `"`, wrap the whole thing in "double quotes".
- **Image names must match exactly**, including `.jpg` vs `.jpeg` and capital letters.
- **Exports:** JPG, about 2000px on the long side, under 1 MB if you can. The site makes the smaller sizes itself.
- **Folders starting with `_`** (the templates) never show on the site.

If something's wrong, the dev server or the build stops with a message naming the file and the line. Paste it to Claude.

## Then put it online

```bash
git add -A
git commit -m "Add Taco Night poster"
git push
```
