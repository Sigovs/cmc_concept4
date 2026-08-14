# Chicago Motor Cars — Concept 4 · Design Read

> Recorded before the build, and not shown to Alex before his verdict on the
> screenshots. Gate 3 is his and the system may not pre-answer it.

---

## Delivery mode

```
Delivery: BUILD
```

One direction, taken to completion. EXPLORE was the wrong answer here: the brief
names the deliverable, the mandate, the hero behaviour and the exclusions, and it
explicitly forbids asking Alex to choose between directions.

## The Design Read

```
Reading this as a dealership homepage for a buyer spending $0.9m–$2.9m on one
  specific machine, leaning studio-catalogue / archival-specification.
Mandate: REDESIGN — the handwritten wordmark, red #CB141D, the Karma franchise,
  the four showrooms and the fact set carry through untouched; palette,
  typography, composition, structure and surface are in scope.
Style mode: PURE — auction-editorial. Its subject is the singular lot composed
  as a record, which is what a collector-car dealership sells; the compatibility
  is named rather than assumed.
Dimensionality: ABSENT — depth is carried by one photographed room and by tone.
  A constructed scene would compete with a photograph that already has real
  light, a real floor and a real cast shadow.
```

**Carried through untouched, named as a list before anything was designed:**

| Carrier | State in this concept |
|---|---|
| the handwritten script wordmark | inline SVG, not one control point moved; colour is `currentColor` and a 0.7px non-scaling stroke returns hairlines that fall under one device pixel at bar size |
| red `#CB141D` | the page's only saturated value, undesaturated |
| Karma franchise | named in the closing chapter |
| four showrooms, addresses, phone numbers | the closing chapter, read off their own contact band |
| the fact set — 2003, 30,000+, $2B+, ~301 on the floor | the credibility mass and the register |
| real CMC photography of real CMC cars | every image on the page, provenance in `docs/ASSETS.md` |

**Not carried, and deliberately:** the navy ground, `Instrument Serif` /
`Instrument Sans` / `JetBrains Mono`, the cut-out stage, the section entry-motion
system. This is a separate concept, not a variant of the working one.

---

## The hero declaration

> **FULL-SCREEN SCENE, NOT FULL-FRAME OBJECT.**

| Field | Decision |
|---|---|
| **viewport ownership** | the hero owns 100% of the first screen at every tested viewport |
| **scene treatment** | a seamless studio cyclorama. The page's own ground is sampled from the photograph's floor, so the picture has no frame: the room continues past it and every later section stands on the same floor |
| **object scale** | the source frame's own — the vehicle occupies 68.5% of the frame's width and 26.6% of its height, measured off the file. It is never scaled up to reach a viewport edge |
| **focal point** | the front wheel arch and the cockpit line, low and left of centre; the eye enters at the headline, drops to the car, exits at the route |
| **negative-space region** | the wall above the car (38.9% of the first screen at 1440×900) holds the claim; the floor below it (33%) holds the lede, the route and the wall label, and runs off the bottom edge into the page |
| **text safe zone** | reserved from the frame's geometry *before* the crop: rows computed from the measured bounding box, so the claim zone ends 52px above the car and the foot zone starts 27px below it |
| **desktop crop** | frame set to viewport width, anchored to the bottom edge; the crop is taken from the top of the sweep, which is the emptiest region |
| **mobile crop** | decided separately. The frame is not cropped at all at 390px — it sits as a band on the floor and the wall above it is extended upward from the frame's own top rows |
| **asset suitability** | yes, and it was chosen for it. Two candidate frames were measured; the Nevera was taken over the Regera because its silhouette survives grayscale and thumbnail, which is [C3](../../design_dna/skills/academic-composition/SKILL.md#invariant) |

`object-fit: cover` and `background-size: cover` appear nowhere in the hero.

**The wall extension.** Where a viewport is taller than the frame, the scene grows
and the object does not: `hero-sky.png` is 48 rows extrapolated from the frame's
own vertical gradient, its bottom row identical to the frame's top row, drawn at
the same scale the photograph is drawn at so the gradient's slope is continuous
across the junction. Its amplitude is capped at the frame's own darkest top-row
column, because below that the 14px label register drops under 4.5:1 — the
constraint that set the amplitude was measured, not chosen.

---

## Composition Read

```
1.  Context:        a 23-year-old multi-state dealer of $0.9m–$2.9m machines;
                    real photography of real stock, most of it shot on a
                    turntable against a curtain with a watermark burned in;
                    four verified full records and eight verified model names.
2.  Artistic image: a room emptied for one object, and the page standing in it.
3.  Format forces:  scroll as sequence; first screen owned; the frame's own
                    1.5015 ratio governs where every hero row falls.
4.  Major masses:   (1) a full-screen graded field — dark volume above, light
                    floor below, one low dark object between them, a compact
                    type mass held in the upper-left air;
                    (2) a near-empty light field carrying one claim and three
                    widely separated numerals on a hairline;
                    (3) a dense ruled band: one very large numeral, one large
                    quiet photographic plate, four tabular lines, a run of
                    small type;
                    (4) two unequal fields of type on bare floor, no image;
                    (5) a full-bleed dark photographic mass falling into a
                    deep ground that holds low-density pale marks.
5.  Centres:        semantic centre governs — the vehicle. Made by isolation
                    and by every other mass deferring to it. Secondary centre
                    is the numeral in mass 3, which strengthens rather than
                    competes: it is the same subject counted.
6.  Dominance:      dominant = the vehicle in its field. Subordinate = the
                    claim. Support = the wall label, the route, the bar.
                    Counterweight = the type mass left, the car right.
7.  Balance:        intentionally off-centre and stable; the car's mass to the
                    right is held by the headline block to the left.
8.  Direction:      the car faces LEFT, back into the page, so its direction
                    returns the eye to the type rather than exiting the frame.
                    Vertical: claim → car → route → floor → next mass.
9.  Rhythm:         open (screen) · pause (near-empty) · dense (register) ·
                    pause (two doors) · close (dark room). Two long pauses, one
                    dense passage, one culmination.
10. Negative space: the wall above the car is the active shape — it is the
                    volume of the room, and it is what the claim is printed on.
                    The floor below is the second: it runs off the bottom edge
                    and becomes the page.
11. Tension:        one — the car is low and right, the type high and left, and
                    nothing sits between them. Resolved by the floor, which
                    carries the eye back left to the route.
12. Spatial depth:  photographic only. No constructed depth, no elevation, one
                    shadow in the whole page and it is inside a photograph.
13. Edges:          the hero bleeds on all four sides; the register plate is
                    committed to the shell with visible gutters; the room
                    bleeds. Nothing sits in the ambiguous middle.
14. Unity:          one ground sampled from one photograph, one label device
                    (mono key over display value on a hairline), one control
                    family, two image states of one subject.
15. Typography:     display carries claims and names; mono carries every label,
                    key and figure; body carries the two passages meant to be
                    read. Type is mass in the hero and texture in the register.
16. Imagery:        two states of one subject — the car alone (studio sweep)
                    and the car among others (the collection room). The second
                    is the page's only ground change and it never reverses.
17. Responsive:     the desktop counterweight is a wall label 900px to the
                    right of the lede, which does not survive one column. At
                    ≤56rem the hero recomposes: claim and lede take the wall,
                    the car keeps a clear band, the label moves under it onto
                    the floor. The register's four columns become three rows.
18. Functional:     find a car · sell one · judge the business · call. Means:
                    the register and two routes into inventory; the second
                    door; three figures and four addresses; four tel: links.
19. Diagnosis:      the opportunity is that this dealer's own studio frames
                    already contain the composition — air, a floor, a whole
                    silhouette. The risk is that a page this quiet reads as
                    thin, which is why the register is dense and the numeral
                    is large.
```

## Composition Plan

- **mass scheme** — five, as above; the bar is counted as a sixth persistent one
  at 8.1% of the first screen.
- **primary centre** — semantic (the vehicle), made by isolation.
- **hierarchy mechanism** — scale and air first, tone second, colour last. The
  one saturated value on the page appears twice.
- **centre of gravity** — slightly right and low in mass 1, returning left in
  every mass after it.
- **static or dynamic** — static. The subject is a stationary object in a still
  room; a page whose headline is *seen standing still* cannot arrive by sliding.
- **eye path** — claim → car → route → (scroll) → claim → figures → numeral →
  plate → record → run → second door → room → contact.
- **density distribution** — 1 low · 2 very low · 3 high · 4 low · 5 medium.
- **rhythm and intervals** — sections bottom-heavy at 1:1.5–1:2; one 192px
  chapter break before every ground-level change of subject.
- **negative-space strategy** — the wall and the floor are the two active
  shapes and both belong to the photograph.
- **tension and counterweight** — one, named above, resolved by the floor.
- **image ↔ typography** — type never crosses the vehicle's bounding box; the
  register's first line is the plate's caption and they touch.
- **sectional development** — buildup through mass 3, culmination at the
  numeral and the plate, release across mass 4, close on the dark room.
- **edge and cropping strategy** — commit or clear; two full bleeds, one
  committed inset plate.
- **responsive recomposition** — per format, as line 17.
- **functional realisation** — as line 18; every route keyboard-reachable and
  labelled before commitment.
- **dialect** — auction-editorial, PURE.
- **unresolved dependencies** — the live figures (301, the four prices) move
  daily and must be re-pulled before this goes to the client.
- **validation criteria** — the measurable commitments below.

### Measurable commitments — declared before the build

| # | Commitment |
|---|---|
| 1 | The hero owns **100%** of the first screen at 1440×900 and 390×844 (above the A1 floor) |
| 2 | The vehicle occupies **≤70%** of viewport width and **≤32%** of viewport height on desktop; **0px** of its bounding box clipped at 1440×900, 1920×1080, 768×1024, 390×844 |
| 3 | Clear air above the vehicle **≥30%** of viewport height; clear floor below **≥20%** |
| 4 | **≥24px** clearance between the lowest glyph above the vehicle and its bounding box, and between the box and the topmost glyph below; **0** text elements overlapping the box |
| 5 | Full-bleed masses: exactly **2**, each marking a chapter change |
| 6 | Ground changes: exactly **1**, and it never reverses |
| 7 | Display : body type ratio **≥3.4×** at 1440 |
| 8 | Persistent overlays: **1** maximum at any time; the bar **≤11%** of the first screen |
| 9 | Every text/ground pair clears AA **measured on the composited render, glyph-located** |
| 10 | **0px** horizontal overflow at 320 / 390 / 768 / 1440 / 1920 |
| 11 | **0** elements of functional text below 14px |
| 12 | **≤3** photographs, **100%** with declared provenance, **0** synthetic images |
| 13 | **0** scroll-triggered entrance animations; a complete reduced-motion path |

Results: `docs/GATES.md`.

---

## Art direction block

```
STYLE MODE:               PURE
CENTRAL IDEA:             one car at a time, in a room emptied for it.
ANCHOR DIALECT:           auction-editorial
ANCHOR RESPONSIBILITIES:  composition, hierarchy, rhythm, space, typography,
                          colour, image behaviour, motion — all of them.
CONTRAST DIALECT:         n/a
CONTRAST RESPONSIBILITIES:n/a
SIGNATURE INFLUENCE:      n/a
SIGNATURE JOB:            n/a
UNIFYING PRINCIPLE:       n/a under PURE.
CONTROL MAP:              every domain → auction-editorial.
COLLISION RISKS:          none from dialects. The real risk is that a page
                          holding only three photographs reads as thin rather
                          than as edited.
COHERENCE GUARDRAILS:     the section-language ledger below; the device budget;
                          the reduced full-page read at two scales.
REJECTED ALTERNATIVES:    a HYBRID with technical-luxury for the register was
                          considered and dropped — the register's authority
                          comes from tabular figures and hairlines, which
                          auction-editorial already owns, so the second dialect
                          would have answered a question that was not open.
WHY THIS DIRECTION FITS:  concept. The dialect's subject is the singular lot
                          composed as a record; this business sells exactly
                          that, and the compatibility is nameable rather than
                          a fallback.
```

---

## Selection lines — what each significant decision strengthens

| Decision | Strengthens | The specific intended effect |
|---|---|---|
| The page ground is sampled from the hero photograph's floor | central concept | the picture loses its frame, so the first screen is a room the page is standing in rather than a picture the page contains — and every section after it stands on the same floor |
| The wall is extended upward from the frame's own top rows rather than the car being scaled up | central concept | the scene grows to fill a tall viewport while the object keeps the size the photographer gave it, which is the difference between a scene and an enlarged photograph |
| Two photographs of one subject — alone, then among others | central concept | the page argues *one car at a time* and then answers *and there are three hundred of them* in the only place where quantity is desirable: a room full of them |
| The standing floor is set as a ruled register, not as cards | hierarchy | 301 becomes a fact you can read in one glance instead of twelve thumbnails you have to scan, and the prices form a column that can be compared |
| The register's first line touches the plate | hierarchy | the photograph and the line read as one record rather than as an image with a caption, so the plate inherits the row's authority and the row inherits the plate's scale |
| The second door carries no photograph | brand character | every image on the page has confirmed provenance; the frames that would have sat here do not, and a page that will not print an unattributed picture is making a statement about the ones it does print |
| One saturated value, used twice | usability | the red marks the two moments where the visitor is asked to act, and marks nothing else, so it stays findable |
| No entrance choreography anywhere | central concept | the page claims that some cars have to be seen standing still, and then holds still |
| The bar takes the closing chapter's ground | usability | a light bar held over the dark chapter draws a hard edge across it; one component with two grounds keeps the chapter whole |
| The hero lede at full ink rather than dimmed | usability | on the wall the dimmed rank measures 2.91:1 and the ceiling for any ink on that ground is 4.73:1, so the rank is carried by size and family instead of by tone |

---

## Section-language ledger

Read down the columns.

| section | ground | type voice | borders / containers | image treatment | depth | motion | signature device |
|---|---|---|---|---|---|---|---|
| bar | transparent → floor → room | mono | 1px hairline under, when opaque | none | none | colour crossfade | none |
| 1 · the sweep | the photograph, bleeding | display + mono + body | none | full-bleed studio sweep | photographic | none | mono key + display value on the floor |
| 2 · the record | floor | display + mono + body | one hairline | none | none | none | the same key/value pair, as three figures |
| 3 · the register | floor | display + mono + body | hairline rules only | studio sweep, committed inset | none | none | the same pair; the plate's caption is the first row |
| 4 · the second door | floor | display + mono + body | hairline rules only | none | none | none | the same pair, as three ways |
| 5 · the room | room (the one change) | display + mono + body | one hairline, one inverted | full-bleed collection space | photographic | none | the same pair, inverted |

**Every column change, named.** *Ground* changes once, at mass 5, and it is the
page's argument moving from the car to the company; the bar follows it because a
light bar over a dark chapter is the failure [U13](../../design_dna/skills/anti-patterns/SKILL.md#invariant)
names. *Image treatment* has two values and they are the two states of one
subject. *Borders* never becomes a box. *Type voice* never changes — only size,
weight and tone do, which are roles rather than voices
([typography I8](../../design_dna/skills/typography-taste/SKILL.md#invariant)).
Nothing in the ledger is drift.

## Device budget

| Device | Its one job | Kept? |
|---|---|---|
| the sampled ground | removes the frame from every photograph | yes |
| the wall extension | lets the scene grow without the object growing | yes |
| mono key over display value on a hairline | names an object, a figure, a place — one device, five uses | yes |
| the ruled record | makes prices comparable | yes |
| the very large numeral | states scale once, at a scale words cannot | yes |
| solid red fill | marks the two moments of action | yes |
| ~~a scrim over the hero~~ | was doing legibility work the image did not need | **cut** — measured 9.44:1 without it |
| ~~a second image treatment for the register~~ | would have been a third room | **cut** |
| ~~entrance choreography~~ | had no job the static page did not do | **cut** |

---

## Motion Read

```
Subject          a stationary object in a still room. Not temporal.
Journey          look · read the claim · read the register · decide · call.
Static verdict   the page works with nothing moving. It is designed that way.
Time adds        nothing. There is no moment where time carries meaning the
                 static layout cannot.
Register         ordinary.
Primary idea     none.
Stable           everything.
Roles            bar ground -> feedback. hover/focus -> feedback. Nothing else.
Transport        the reader, entirely. No scroll is taken, delayed or hijacked.
Learning         nothing. No mechanism has to be worked out.
Mobile           re-authored by being identical: there is nothing to scale down.
Reduced motion   the durations collapse to 1ms and smooth scrolling reverts to
                 instant; nothing is hidden, so nothing needs revealing.
Cost             none paid in delay, learning, payload or attention.
Cut              a section entry-reveal system (headline in per line, lede from
                 below, CTA settle) was proposed and rejected: it is the working
                 concept's language, it would have arrived on a page arguing for
                 stillness, and MJ5 is satisfied without it. A crossfading
                 vehicle stage was rejected for the same reason plus one more —
                 it would have made the register an interaction instead of a
                 record.
```

---

## Vault

```
Vault: 31 references in the library, 18 relevant by compositional operation or
       by subject, 0 unusable for missing notes.
```

Read by **compositional operation** — `active-negative-space`, `dominant-mass`,
`intentional-crop`, `tonal-structure`, `visual-silence`, `editorial-inventory`,
`structured-specification`, `compositional-resolution` — as well as by subject
(`luxury-automotive`, `supercar`, dealership).

**Project exclusions declared before retrieval:** `projects/chicago-motor-cars-concept-2`
and `projects/fixtures/cmc-concept-3` were not opened, not read, and not used as
references in either direction. They appear in this system as regression fixtures;
using a rejected concept as a negative reference would have let it shape this one.
The working navy concept was inspected for **verified facts, content, inventory
and assets only** — never for visual direction.

**What was taken, as principles rather than artefacts:**

- `vault/semlerpremium-dk-showroom` (3, `in`) solves *inventory utility and
  desire usually cancel each other out* by **removing dealership chrome from the
  listing rather than disguising the listing as an editorial** — the photograph
  takes the space and the comparison data takes a deliberate subordinate rank.
  Which here, on a homepage rather than an SRP, means **the standing floor is a
  typeset register**: one photograph carries desire at object scale and a ruled
  column carries breadth without becoming a grid. Its recorded weakness —
  *"large-format cards depend heavily on consistently excellent photography;
  mixed crops, weak lighting or ordinary dealer images would become more
  noticeable at this scale"* — is why no card grid was built from this dealer's
  turntable frames.
- `vault/rolls-roycemotorcars-com-en-us-home-html` (3, `in`) solves *an interface
  over cinematic imagery reads as a layer stuck on top* by **making UI, media and
  ground one continuous environment**. Which here means **the page's ground is
  sampled from the hero photograph's own floor**, so the picture has no edge and
  the sections below it stand on the same surface. Its weakness — frosted
  surfaces whose legibility depends on the footage behind them — is why there is
  no translucent panel anywhere on this page and why contrast was measured on the
  composite.
- `vault/rmsothebys-com` (1, `out`) is the anti-reference and the weaknesses are
  the payload: *"no sustained dominant-subordinate-support relationship after the
  hero … negative space acts as passive separation … the repeated card cadence
  becomes metronomic … arbitrary tonal alternation."* Which here means the page
  has **one** ground change with a stated reason, **no** card cadence at all, and
  a dominant that is re-established in every mass. Its other recorded failure —
  *"VIEW LOT reads as prose, not as an action"* — is why the two routes out of
  the register are a filled control and a ruled action link, not sentences.
- `vault/hispanosuizacars-com` (2, `in`): *heritage feels contemporary when it is
  used as creative material rather than displayed as an archive.* Which here
  means 2003 / 30,000+ / $2B+ are set as the page's own typographic answer to a
  stated doubt, not as an "About us" strip. Its weakness — *"the visitor receives
  evocative statements before understanding what makes the cars important"* — is
  why the first screen names the category and the count in plain words.
- `vault/oilstainlab-com` (3, `in`): *if the logo disappeared the experience would
  still feel specific.* Its weakness — technique used so often it becomes noise —
  is the device budget above.
- `vault/organimo-com` (3, `in`): uppercase reserved for small labels, normal case
  for everything read, one italic word as controlled contrast rather than
  decoration.
- `vault/EVIDENCE.md` **A1** (demonstrated, restored 2026-08-13) is met above its
  floor: one governing event owns 100% of the first screen. **A2** — identity
  carried by one system: the sampled ground, not an accumulation of devices.
  **A3** — the interface is subordinate, with the floor at
  [typography I7](../../design_dna/skills/typography-taste/SKILL.md#invariant),
  which is why nothing on this page is below 14px. **C2e** is why the light ground
  is not treated as a preference in either direction: darkness does not
  discriminate between approval and rejection in this evidence set.

---

## Invariants applied, and where they bit

| Invariant | Where it bit |
|---|---|
| **A1** (Gate 1 floor) | committed above it at 100% rather than at the floor |
| **C3** tonal structure before colour | decided the hero car: the Regera's white body dissolves against a light ground at thumbnail; the Nevera's dark body survives grayscale and squint |
| **C9** intentional edges | a faint slope-break where the extended wall met the photograph read as an almost-intentional horizon; the extension was rebuilt from the frame's own gradient at the photograph's own scale until the junction was continuous |
| **C13 / C20** | the dominant is the vehicle; addresses, phone numbers and logistics are all below the fold in the closing chapter, after the desire has been delivered |
| **C17** asset dependency | declared: the identity is carried by the **ground and the register**, not by the photography. Swap the Nevera for an ordinary frame and the page still reads as a viewing room, because the ground, the intervals, the label language and the ruled record hold without it |
| **C18** first screen identifies | the eyebrow names the category and the year; the lede names the business, the count and the record |
| **C22** full-screen field is a scene | the whole hero declaration above |
| **U6** | 320px swept element by element; the bar's key moves to assistive text below 368px rather than being clipped |
| **U10** | the bar is counted in the mass scheme and every anchor carries `scroll-margin` equal to it |
| **U13** | the bar goes opaque only where its bottom edge meets the hero's, and takes the dark chapter's ground rather than cutting a light edge through it |
| **color I6** | every hero pair measured by screenshot diff on glyph pixels, not on tokens. Two failures were found this way and fixed: the eyebrow at 3.94:1 and the mobile lede at 2.91:1 |
| **typography I7** | zero elements below 14px |
| **typography I10** | the display face was chosen against this system's own recorded failure of a didone below 40px, and verified in the render at 26px, 36px, 46px and 72px on both grounds |

## Dialect yields

| Rule | Yield | Condition |
|---|---|---|
| `color D1` — dark first | the base is a light concrete grey | *"the brand palette is established … or ambient use conditions favour light."* The ground is not chosen, it is sampled from this dealer's own photography; building dark would have meant discarding the only asset in their library that arrives with a composition already in it. The off-black/off-white rule outlives the direction and is honoured: no `#fff`, no `#000` |
| `color D2` — desaturated accent | `#CB141D` is used at full saturation | the brand's own value under REDESIGN. Rationed instead of re-hued: two appearances on the page, under 0.4% of pixels |
| `typography D1` — didone display | Newsreader, a moderate-contrast editorial serif | *"the rendering environment can't do a didone justice … at small sizes."* This system's own record: Bodoni Moda rendered "4.8" as "1.8" at 26px, and Newsreader held every stroke in the same test. The display rank here runs down to 26px on the wall label and the register rows |
| `spacing D2` — bottom-heavy sections | held everywhere except the hero, whose lower field is set by the photograph's floor rather than by padding | the hero's proportions belong to the frame; imposing a padding ratio on it would move the car |
| `motion-taste D1` — crossfade over travel | no travel and no crossfade except the bar's ground | *yields toward less, not more* |
| `anti-patterns D6` — one primary CTA | two filled red controls on the page: *View the collection* and *Call 630 221 1800* | they are not the same action repeated; one is the collection, one is the telephone, and they are 5,000px apart. The register's route and the second door are deliberately demoted to a ruled link and an outlined control so the ranking is truthful ([U1](../../design_dna/skills/anti-patterns/SKILL.md#invariant)) |

## Judgment calls

- **Which car opens the page.** The Regera is the most expensive object in the
  verified record and the obvious choice. It lost to the Nevera on C3: white on a
  light sweep does not survive the thumbnail, and the hero has to work at squint
  before it works at full size. The Regera keeps the register's first line, where
  its price does the work its silhouette could not.
- **No price in the hero.** The Nevera's frame is CMC's own and their listing had
  it, but no price for it is on record. A dealership hero that prints a number is
  making a factual claim about a specific car; the wall label names the object and
  the register carries the four figures that are verified.
- **Three photographs on a car dealer's homepage.** The alternative was a card
  grid built from 326px turntable frames with a watermark burned into them. The
  register carries breadth as type; the closing film carries it as a room.
- **A Jeep Gladiator is on their floor and is not in the run.** The run is
  presented as *a selection*, not as an inventory. Including it would have been
  true and would have cost the passage its register.
- **The wall extension took four rebuilds.** A flat stretch left a Mach band; a
  slope-matched gradient fixed the band and broke AA on mobile; the shipped
  version is slope-matched with its amplitude capped by the contrast floor. The
  cheaper answer — accept the faint horizon — was rejected because C9 names
  "almost but not clearly intentional" as the failure.

## Known compromises

None that violate an invariant. Two facts the build cannot fix:

1. **The live figures move.** 301, and the four prices, were read off this
   dealer's own listing at a capture that is now dated; the source project's own
   record says the count was 299 earlier. They must be re-pulled from the feed
   before this goes in front of the client. The page says so in its own
   colophon.
2. **The hero frame is 1920px.** At a 2× 1440 viewport it is being asked for
   2880. It is CMC's own file at the size their CDN serves; a larger master
   should come from them rather than be upscaled.

---

## Would a regular visitor recognise this as the same brand?

**Yes** — and the evidence is specific rather than assertive. The handwritten
script wordmark is present in its original lockup at the top of the page and again
at the foot of it, with not one control point moved. `#CB141D` is the only
saturated colour on the page, and it is theirs. The photography is Chicago Motor
Cars' own frames of Chicago Motor Cars' own cars, read off their own image CDN.
The four showrooms, the four telephone numbers and the fact set — 2003, 30,000+,
$2B+ — are theirs and are unchanged. What has changed is the ground it all stands
on, which is what a REDESIGN mandate puts in scope.
