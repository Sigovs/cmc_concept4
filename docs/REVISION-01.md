# Revision 01 — after Alex's REVISE, 2026-08-14

Verdict on the first pass: **REVISE.** Direction approved; do not redesign the
visual language. Three issues named, three answered. Nothing in the KEEP list was
touched: the desktop hero architecture, the serif editorial typography, *"Nobody
buys a car like this from a stranger."*, the large fact typography, the inventory
editorial list, the dark showroom ending and the restrained red are all unchanged.

---

## Issue 1 — desktop pacing

*"The full page stays in essentially the same light grey tonal field for too long
… find ONE controlled change of density / automotive intensity before the final
showroom chapter."*

**The register now closes on a full-bleed dark band: a red 911 GT2 RS standing in
the Kansas building.** One change, in the one place the light stretch was
longest — after the ledger, before the second door.

It introduces **no new vocabulary.** Every part of it already existed on the page:
a full-bleed photograph (the hero's), a directional scrim fixed at the background
layer (the closing film's), and a mono key over a display value on a hairline (the
page's one repeated micro-device, now in its fifth use). What changes is density
and tone, which is what was asked for.

It also **strengthens the ending rather than competing with it**: one car in a real
room, then a room full of them. The band is 544px against the closing film's 640px
plus its dark ground, the subject moves from one to many, and the two formulas do
not match — a plate with a caption versus a chapter door with none.

Provenance: Chicago Motor Cars' own frame off their own image CDN. The Kansas
building is the only environment in their library shot without a turntable, a grey
curtain or a burned-in watermark, which is why it was the only candidate.

Supporting compression, so the light middle is shorter as well as broken:
`trust` 128/192 → 96/128, `floor` bottom padding removed and given to `sell`, and
the hero's floor now blends into the next section's ground instead of stepping.

## Issue 2 — mobile hero

*"Far too much empty vertical space … the Rimac becomes too small and looks parked
at the bottom of an unfinished viewport."*

Four changes, and **none of them is a crop**:

| | before | after |
|---|---|---|
| vehicle | 267 × 69 | **342 × 88** — the frame drawn at 128% of viewport width, +28% |
| side air | 61px each | 24px each — still whole, still uncropped |
| vehicle top | 695 | **593** — lifted 102px into the lower-middle |
| gap, last control → vehicle | **200px** | **64px** |
| wall label | at the viewport's foot | **24px under the vehicle** |
| floor beneath | 49px | 130px |

Two mechanisms made the lift possible. The type was **re-stacked** so the claim
sits down against its own lede rather than up against the bar — the air moves to
where a room's air belongs, above the reader. And the **floor is now extended
downward** out of the frame's own last row, the same technique the wall already
used upward, so the vehicle can come off the bottom edge without a seam appearing
under it. Measured across the junction: no step, ≤1/255.

A short-phone fallback (≤36rem wide **and** ≤47rem tall — 360×640, 320×720) gives
the lift back first and then the intervals, because the vehicle zone is fixed by
the frame's geometry and the type is what runs out of room. Verified: no
collision, no overflow, clearances held.

## Issue 3 — mobile page rhythm

*"The long light editorial middle becomes too monotonous on 390px."*

Four moves, all inside the existing language:

- **image prominence** — the register's plate goes full-bleed at one column, so it
  carries the same width the hero does instead of sitting inset;
- **scale** — `301` was collapsing to its clamp floor at 72px on a phone; the
  floor is now 104px and it reads as the page's typographic event again;
- **density** — the ledger was three stacked lines per vehicle; it is now two, the
  name on the first and every figure on the second, so four records read as a
  column rather than as twelve lines;
- **compression and release** — the two quiet masses lose a step so the dense one
  and the three photographic ones gain by comparison.

The mobile scroll now reads: **blue car · quiet · 301 + white car + ledger · RED
CAR · quiet · dark room** — three photographic events instead of one.

---

## Re-verification after the revision

| | |
|---|---|
| Hero owns the first screen | 100% at 1440×900, 1920×1080, 768×1024, 390×844, 360×640, 320×720 |
| Vehicle clipped | 0px at every one of them |
| Clearances, phone | claim → vehicle 64px · vehicle → label 24px · floor below 130px |
| Contrast, phone hero, glyph-located on the composited render | bar 4.73:1 · eyebrow 6.29:1 · headline 6.06:1 · lede 9.14:1 · label key 15.87:1 · label value 15.87:1 — all pass |
| Contrast, the new band caption | key 4.63:1 · value 6.14:1 — measured, and the scrim was raised from 0.74 to 0.80 to get there. Fixed at the background layer, not on the type |
| Horizontal overflow | 0 at 320 / 360 / 390 / 768 / 1440 / 1920. The two bleeds were rebuilt off `100vw`, which includes the scrollbar and was pushing 7.5px of vehicle off each edge |
| Functional text below 14px | 0 |
| Motion | still zero keyframes, zero entrance choreography |
| Full-bleed masses | **3** (was 2) — the commitment is revised, not quietly exceeded, and the new one marks a chapter change: what we have → what you have |
| Ground changes | still **1**, and it still never reverses |
