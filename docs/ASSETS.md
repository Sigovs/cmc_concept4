# Assets — provenance

**Nothing on this page is synthetic.** `generated-imagery` therefore does not
bind, and no `gen-` prefix is owed — asserting synthesis is as wrong as asserting
photography. Every file below was copied read-only out of
`/Users/alex/Desktop/WORK/Chicago Motor Cars/`; nothing in that project was
edited, moved, renamed or deleted.

---

## Photographs — three, all with confirmed origin

### `cmc-rimac-nevera.jpg` — 1920 × 1279, 217 KB — **the hero**

Chicago Motor Cars' own frame of a car on their own listing, read off their own
image CDN (`chicagomotorcars.com/imagetag/…`) on 2026-08-07 and recorded in the
source project's `assets/img/inventory/README.txt`. A seamless studio sweep: the
car isolated, no turntable, no grey curtain, no burned-in watermark.

**Measured, because the layout is built from it:**

| | |
|---|---|
| vehicle bounding box | x 15.6% – 84.1%, y 42.6% – 69.1% of the frame |
| vehicle occupies | 68.5% of the frame's width, 26.6% of its height |
| top row, left → right | `#838584` · `#B3B5B4` · `#BEC2C3` · `#C6C7C9` · `#CBCCCE` |
| bottom row average | `#C6C7C5` — this is `--floor-0`, the page's ground |
| frame ratio | 1.5015 — this is `--hero-ar`, and the hero's grid rows are computed from it |

**Why this frame and not the Regera.** Both are studio sweeps of comparable
quality and both are theirs. The Regera is white on a light ground and its
silhouette dissolves at thumbnail and in grayscale, which
[C3](../../design_dna/skills/academic-composition/SKILL.md#invariant) does not
allow of a page's dominant. The Nevera is a dark object on a light field and
survives both. The Regera keeps the register's first line instead, where its price
does the work its silhouette could not.

**No price is printed for it.** Their listing carried the car; it did not carry a
figure this project has on record, and a dealership hero that prints a number is
making a factual claim about a specific car.

### `cmc-koenigsegg-regera.jpg` — 1920 × 1279, 283 KB — **the register plate**

Same origin, same capture, same room language. Drawn at shell width with a
vertical crop only (`object-position: center 62%`), so the silhouette is never cut
at the sides. Its record — 2021, 2,055 miles, $2,900,212 — sits directly beneath
it with no gap, because the plate and the line are one record.

### `cmc-collection-room.jpg` — 1600 × 900, 151 KB — **the closing chapter**

A real frame of the walkthrough film Chicago Motor Cars supplied, captured at
t = 8s off the decoded video rather than drawn or sourced elsewhere. **Origin
confirmed by Alex on 2026-08-10** in the source project's
`assets/video/README.txt` — the only image in that library whose provenance is
closed. It therefore has the standing to read as their own room and their own
cars, which is exactly what this section asks of it.

Subject: two Aventadors on polished concrete under a Lamborghini mural. No people,
no readable plates.

**The 20 MB film itself is not used.** A 27-second 1080p file for a band the
visitor may never reach is a real cost on a phone; the poster frame is the same
room at the same moment and weighs 151 KB. It carries a directional scrim fixed at
the background layer so the band resolves into the ground beneath it — and no text
sits on the photograph at all.

---

## Generated at build time, from the hero frame

### `hero-sky.png` — 1440 × 48, 41 KB · `hero-sky-top.png` — 1440 × 1, 1 KB

Not photographs and not synthetic imagery: an **extrapolation of the hero frame's
own vertical gradient**, computed from its top rows so a viewport taller than the
frame can be filled without the vehicle being scaled up to reach the edges.

- the strip's **bottom row is identical to the frame's top row**, so the junction
  has no value discontinuity — measured at ≤2/255 across it;
- it is drawn at **20.8cqw**, the same scale the photograph is drawn at, so the
  gradient's *slope* is continuous too. A flat stretch left a Mach band that read
  as an unintended horizon ([C9](../../design_dna/skills/academic-composition/SKILL.md#invariant));
- its **amplitude is capped at the frame's own darkest top-row column**, because
  below that the 14px label register drops under 4.5:1. The constraint that set
  the amplitude was measured, not chosen;
- `hero-sky-top.png` repeats the strip's topmost row above it.

---

## Identity

`cmc-wordmark.svg` · `cmc-mark.svg` · `favicon.svg` — Chicago Motor Cars' own
handwritten script mark, inlined as an SVG symbol. **Not one control point has
moved.** Two things around it changed and both are recorded: the fill is
`currentColor` so one file serves both grounds, and in the bar it carries a 0.7px
non-scaling stroke because the script's thinnest strokes are 2.5 units of 1271 —
under one device pixel at that size, where they antialias away entirely.

---

## Typefaces

Self-hosted, latin + latin-ext subsets only, fetched from Google Fonts 2026-08-13
and served from `assets/fonts/` so the page renders identically offline.

| | | |
|---|---|---|
| **Newsreader** | display | Chosen against this system's own recorded failure: Bodoni Moda rendered a review score's "4.8" as "1.8" at 26px on a shipped page, and Newsreader held every stroke in the same test. The display rank here runs down to 20px, so a high-contrast face was out on evidence rather than on taste. |
| **IBM Plex Sans** | body | Two passages on this page are meant to be read continuously; they get a face, size, measure and leading built for it. |
| **IBM Plex Mono** | data, labels, plates | The systemic job no proportional face can do: a fixed advance width makes a column of prices scan as a ledger. Same superfamily as the body, so the two share skeletons. |

---

## Deliberately **not** used, and why

| Asset | Reason |
|---|---|
| `assets/img/hero/gen-*.jpg` | synthetic placeholders. The source project's own sidecar records `GI5 FAIL` on them — the reading zone was not held at generation and contrast was rescued afterwards with scrims |
| `assets/img/hero/hero_d.jpg` | origin unestablished. Its own sidecar says so: whether the McLaren Senna is CMC's frame or a press image is unconfirmed |
| `assets/img/backgrounds/cmc-ford-gt-showroom.jpg` | origin unestablished, per its own README |
| `assets/img/sell/sell_page_image.jpg` | origin unestablished; reads as a render rather than a photograph, and carries a third party's signature in the frame |
| `assets/img/stock/*.jpg` | genuinely CMC's, but ~326 × 210 — fine for judging a card system, too small to ship. They are also the reason this page has no card grid: turntables, grey curtains and a burned-in watermark are what a wall of them would show |
| `assets/img/inventory/cmc-porsche-*.jpg` | theirs and clean, but a third room. Two image states were built — the car alone and the car among others — and a third would have been a third language |
| `assets/img/inventory/cutout-*.png` | the working concept's mechanism; this is a separate concept, not a variant |
| `assets/video/*.mp4` | 20–21 MB each. The poster frame carries the same room at 151 KB |

**The second door carries no photograph at all** as a direct consequence of this
table: the frames that would have sat there are the ones whose origin is open.

---

## Live figures — re-pull before this goes to a client

`301`, and the four prices and mileages, were read from Chicago Motor Cars' own
live listing sorted high to low. The source project records the count as 299 at an
earlier capture and 301 at a later one. **Prices, mileage and stock move daily.**
The page states this in its own colophon; the feed should replace the hard-coded
values before anyone sees it as a live page.
