# Adding work to the site

All your work lives in two folders:

- `src/content/projects/` is the big projects. Each one gets a card in the Work section and its own page.
- `src/content/studies/` is the smaller work, sorted into groups (Design Studies, Photography). Each group is a big name in the Studies list and gets a page with every piece.

Each folder holds an `index.md` (the text) and the images and videos. The site reads them when it builds.

Keep full-size exports in `originals/` (same folder names inside). Git ignores that folder, so it stays on your Mac and never bloats the site.

A project's page is at `/work/<folder name>` (`/work/vita-lenta`), and a group's page at `/studies/<folder name>` (`/studies/photography`).

---

## Add a piece to a group (the quick one)

1. Put the image in the group's folder, for example `src/content/studies/design-studies/`. Use a simple name: lowercase, dashes, no spaces (`crunchys-taco-night.jpg`).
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

`order:` sets where the card sits in the Work section.

With three or fewer projects showing, the cards sit side by side. At four or more, the Work section switches to the sideways scroll on its own. Crunchy's, Spotify and Alpha Sigma Phi are already set up with `hide: true`, waiting for their images.

On the project page, everything under `images:` goes in a grid. Each row shares one height and every piece keeps its own shape, so nothing gets cropped. `title` and `caption` show under the piece; leave them out and you just get the picture. Add `wide: true` to give a piece a row of its own.

### Videos

Put the video in the project folder and add it under `images:` like this:

```yaml
  - video: ./film.mp4
    poster: ./film-poster.jpg   # optional still shown before it plays
    ratio: 1.78                 # width ÷ height: 1.78 for 16:9, 1.5 for 3:2
    wide: true                  # optional: a row of its own
    loop: true                  # optional: short clips play silently on a loop
    alt: What the video shows
    title: Brand film
```

Without `loop: true`, the video shows play controls and only loads when someone presses play.

Shrink a video before you add it. The host won't take files over 25 MB, and smaller loads faster. Run this in the project folder, changing the two file names:

```bash
ffmpeg -i "originals/projects/vita-lenta/My Export.mp4" -vf "scale=1600:-2" -c:v libx264 -preset slow -crf 25 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart src/content/projects/vita-lenta/my-video.mp4
```

For a clip with no sound, swap `-c:a aac -b:a 128k` for `-an`. To grab a poster still from 4 seconds in:

```bash
ffmpeg -ss 4 -i src/content/projects/vita-lenta/my-video.mp4 -frames:v 1 -q:v 2 src/content/projects/vita-lenta/my-video-poster.jpg
```

## Things that trip people up

- **Spaces matter.** The lines under `items:` and `images:` start with two spaces, then `- `. The lines under that start with four spaces. Copy an existing block and change the words.
- **Quotes.** If your text has a colon (`:`) or starts with `[` or `"`, wrap the whole thing in "double quotes".
- **Image names must match exactly**, including `.jpg` vs `.jpeg` and capital letters.
- **Exports:** JPG, about 2400px on the long side, under 1 MB if you can. The site makes the smaller sizes itself. To shrink a big export (this keeps the original and writes a web copy):

  ```bash
  sips -s format jpeg -s formatOptions 85 -Z 2400 "originals/projects/vita-lenta/Big Export.png" --out src/content/projects/vita-lenta/my-image.jpg
  ```
- **Folders starting with `_`** (the templates) never show on the site.

If something's wrong, the dev server or the build stops with a message naming the file and the line. Paste it to Claude.

## Then put it online

```bash
git add -A
git commit -m "Add Taco Night poster"
git push
```
