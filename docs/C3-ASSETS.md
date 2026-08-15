# index3 — asset ledger

Every file the page loads, where it came from, and what may be claimed about it.
The source project — `C:\____WORK\CHICAGO MOTOR CARS` — was treated as **strictly
read-only**: nothing there was edited, renamed, moved or deleted. Everything below
was derived into `assets/img/c3/`, `assets/video/c3/` and `assets/fonts/c3/`.

Provenance carries one of three states. **Confirmed** means Alex has confirmed the
origin on the record. **Pending** means the file is visually suitable and its origin
is *not* established — permitted for this private internal concept, **not
production-cleared**. **Excluded** means it was inspected and rejected.

---

## Moving image

| Shipped | Source | Derivation | Provenance |
|---|---|---|---|
| `video/c3/hero-approach-1600.mp4` · `.webm` | `assets/video/hero-video.mp4` — 1920×1080, 30 fps, 46.87 s, 3.78 Mbit/s | 10.4 s → 15.6 s, scaled to 1600×900, H.264 CRF 25 / VP9 CRF 36. 1.13 MB / 0.63 MB | **Pending.** The film reads as a manufacturer campaign film of a Lamborghini Revuelto. The project's own `assets/video/README.txt` confirms the origin of the *walkthrough* file only, and says so explicitly |
| `video/c3/hero-approach-720.mp4` · `.webm` | same | 10.4 s → 13.8 s, cropped 608×1080 from x=656 then scaled to 720×1280. Cut short deliberately: past ~14 s the car outgrows a portrait frame and its silhouette is damaged | **Pending** |
| `video/c3/hero-poster-1600.jpg` · `hero-poster-720.jpg` | same | The clip's own first frame, in both formats. This is the authored still that reduced-motion, save-data, blocked-video and script-off visitors receive | **Pending** |

**Why this interval.** Frames were sampled at 1 s across the whole 47 s. From 10.4 s
the camera is near-static and the car approaches from the far end of a garage: at
10.4 s it occupies ~18 % of the frame width, by 15.6 s ~45 %. The left and right
thirds stay dark for the whole interval, which is where the reading zone was placed
— chosen before the crop, not found after it. The clip plays once and holds on its
closing frame; it does not loop, so nothing on the page moves after five seconds.

**Not used, and why:** the bridge interval (4–7 s) is brighter and the car crosses
frame too quickly to hold type; 17–23 s brings the car to a close-up that leaves no
air; the dashboard insert at 7 s carries burnt-in instrument text.

---

## Still image

| Shipped | Source | Derivation | Provenance |
|---|---|---|---|
| `img/c3/forecourt-1920.jpg` | `assets/img/warranty/warranty_upd.png` (1920×1080) | Scaled, JPEG q3. Porsche 911 GT3 RS, Lamborghini Revuelto, Ferrari 488 Spider on a concrete plaza | **Pending.** No `gen-` prefix and none is owed — it is a photograph, not synthetic. Origin not established. Chosen because its left 45 % is empty lit concrete: the search apparatus sits in a reading zone the frame already has |
| `img/c3/floor-muscle-1600.jpg` | `assets/video/visual_brake_video.mp4` @ 20.4 s | Single frame, scaled to 1600 | **Confirmed.** Client-supplied walkthrough; origin confirmed by Alex 2026-08-10 in `assets/video/README.txt`. This is the only image on the page with the standing to read as their own premises, which is why the trust figures are stated on it and nowhere else |
| `img/c3/karma-panel-1280.jpg` | `assets/video/karma-tech-headlight.mp4` @ 4.1 s | Cropped 780×710 from x=340, so the lit running light is the subject rather than blank bodywork | **Pending.** Reads as Karma's own product film. It is the only Karma asset in the library, which is why the Karma chapter is one frame of it and a record — no Karma vehicle is invented, and none is shown as standing on their floor |
| `img/c3/breadth-1900.jpg` | `assets/img/financing/fin-lineup-2473.jpg` (2473×1545) | Scaled to 1900. Mercedes-AMG GT Black Series, a Ducati, a 1967 Shelby Mustang, a Mercedes V-class | **Pending.** Its right third is near-black (`#010206` sampled), which is the reading zone for the closing chapter |
| `img/c3/car-*.webp` ×4 | `assets/img/inventory/cutout-*.png` | WebP q88. Regera, Aventador SVJ Roadster, 812 GTS, 911 GT2 RS | **Client-supplied.** `assets/img/inventory/README.txt`: transparent PNGs supplied by Alex with a soft contact shadow already baked in under the wheels. **No second shadow is added in CSS** — the same file records that doing so is what made them read as pasted |
| `img/c3/ig/*.jpg` ×12 | `assets/img/instagram/` | Copied unchanged | **Client's own feed**, read off the live Smash Balloon feed on chicagomotorcars.com per that folder's README |

### Inspected and excluded

| File | Why |
|---|---|
| `assets/img/hero/gen-hero-*.jpg` | Synthetic placeholders; the source project's own sidecar records `GI5 FAIL` |
| `assets/img/warranty/gen-brake-wheel*.jpg` | Synthetic, `gen-` prefixed. A generated brake close-up on a warranty chapter would be a synthetic image doing evidential work |
| `assets/img/hero/hero_d.jpg` | 4.1 MB McLaren Senna, origin unestablished by its own sidecar |
| `assets/img/sell/sell_page_image*.jpg` | Carries a third party's signature inside the frame |
| `assets/img/backgrounds/cmc-mclaren-showroom*.jpg`, `story_upd_background.jpg` | Reads as a McLaren press image; the back wall carries another manufacturer's mural and printed driver portraits |
| `assets/img/backgrounds/cmc-ford-gt-showroom*.jpg`, `assets/img/1.jpeg` | Origin unestablished per its own README; `1.jpeg` is byte-identical to it |
| `assets/img/site/cmc-building.jpg` | Not a photograph — a screenshot of their current site's contact band, with type burnt in. Used as **content** evidence for the four locations, never as imagery |
| `assets/img/stock/*.jpg` | Genuinely theirs, ~326×210 — too small to ship |
| `assets/img/inventory/cmc-*.jpg` | Their own frames, but the studio sweep and the Kansas industrial space have both already carried a rejected or superseded concept |
| `refferences/**` | Benchmarks, esquisses and review captures — reference material, not page assets |

---

## Type

Self-hosted in `assets/fonts/c3/`, latin + latin-ext, fetched from Google Fonts
2026-08-15. **No serif anywhere on the page** — verified in the render as 0 elements
resolving to a serif family.

| Family | Role | Weights |
|---|---|---|
| **Space Grotesk** | every headline, figure, price and label | 400 · 500 · 700 |
| **Instrument Sans** | everything meant to be read continuously | 400 · 500 · 600 |

Instrument Sans is the body face the working Chicago Motor Cars project already
runs, and is carried through under REDESIGN. The display voice is *not* the working
homepage's Inter Tight, and is not a condensed automotive face.

---

## Figures, and where each one came from

| Stated | Source |
|---|---|
| Since 2003 · 30,000+ vehicles sold · $2B+ worldwide sales | Their own homepage About copy |
| 301 vehicles on the floor, *dated 7 Aug 2026* | Live listing capture. The count was 299 at an earlier capture, which is why the date is printed beside it |
| The four vehicles, with year, mileage and asking price | One live-listing capture, sorted high to low, on 7 Aug 2026 |
| The four-step sell process | Their own homepage, verbatim |
| The four reviews | Their own homepage, verbatim and attributed. No rating and no review count is stated, because neither is verified |
| Four locations, addresses and phone numbers | Their own contact band |
| CARFAX on every vehicle | A CARFAX badge appears on every inventory card on their own site |

Nothing else is asserted. No location count, no warranty term, no delivery window and
no review score appears anywhere on the page.
