# Chicago Motor Cars — Concept 4

A standalone homepage concept. Static, no build step.

```
python3 -m http.server 8412       # then open http://localhost:8412
```

Opening `index.html` directly also works — fonts, images and styles are all
local, so the page renders identically offline.

```
index.html                 one page, sections commented in place
assets/css/tokens.css      colour, type scale, spacing — the only source of values
assets/css/main.css        layout and surface
assets/js/main.js          one thing: tells the bar when it has left the hero
assets/fonts/              Newsreader · IBM Plex Sans · IBM Plex Mono, self-hosted
assets/img/                three photographs, two generated wall strips
assets/logos/              the wordmark, the compact mark, the favicon
docs/DESIGN-READ.md        the Read, the Composition Read and Plan, the ledger
docs/GATES.md              Gate 1 measurements, Gate 2 structural review
docs/ASSETS.md             provenance for every file, and what was excluded
docs/CRITIQUE.md           the five-critic panel and its disposition table
shots/                     the four screenshots presented for review
```

## ⚠ CSS and JS are versioned

The stylesheet and script links carry `?v=N`. **Edit `tokens.css`, `main.css` or
`main.js` and bump the number in `index.html`,** or the browser serves the cached
file. This already cost one iteration here: a scroll-state change appeared to do
nothing because the JS was correct and never loaded.

## The direction, in one line

One car at a time, in a room emptied for it — and the page's own ground is that
room's floor, sampled from the photograph, so the picture has no frame and every
section stands on the same surface the car stands on.

## What must not be re-derived without an argument

- **The hero's geometry is the photograph's, not the layout's.** The grid rows are
  computed from the vehicle's measured bounding box (x 15.6–84.1%, y 42.6–69.1% of
  a 1.5015 frame). Change the frame and the rows have to be re-measured.
- **`--floor-0` is sampled, not chosen.** It is the hero frame's own bottom-row
  average. If the hero image changes, the ground changes with it or the seam
  appears.
- **The wall extension's amplitude is set by contrast, not by taste.** It is capped
  at the frame's darkest top-row column because below that the 14px label register
  drops under 4.5:1.
- **Two grounds, one change.** Floor carries the collection, room carries the
  company, and the page moves between them exactly once, at the point where the
  subject stops being the car and starts being the business.
- **No cards.** The register is type. This dealer's own photography is a turntable,
  a grey curtain and a burned-in watermark, and a wall of it at card scale is what
  the page is built to avoid.
- **Nothing on this page is synthetic**, and only frames with confirmed origin are
  used. That is why the sell section has no photograph.

## Before this goes to a client

1. **Re-pull the live figures.** `301`, and the four prices and mileages, were read
   off a dated capture of their own listing; the count was 299 at an earlier one.
2. **Ask for the hero frame at 2×.** It is their own file at the size their CDN
   serves, and it is the LCP element.
3. **Ask for a photography brief.** Three frames in their library arrive with a
   composition already in them. The other seven do not, and that is the constraint
   this concept is built around rather than one it solves.

Design system: https://github.com/Sigovs/design_dna
