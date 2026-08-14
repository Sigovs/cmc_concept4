# Critique panel — Concept 4

Run after the build, against what was declared. No consensus required; the
panel's value is the disagreement that survives contact with the artefact.

---

## 1 · Composition critic

The single central idea is **one car at a time, in a room emptied for it**, and
the page carries it structurally rather than rhetorically: the ground is the
photograph's floor, so every mass stands on the same surface the car stands on.
The mass scheme survives the reduced full-page read — five masses, one dense
passage, two long pauses, one culmination, one ground change.

The eye path holds. The vehicle faces left, back into the page, so its direction
returns the reader to the type instead of walking them off the right edge; the
counterweight is the headline block, and at one column it is re-established by
stacking rather than abandoned.

The weakest seam is between mass 2 and mass 3. The three figures end on a hairline
and 192px later the numeral begins — two typographic events on the same ground with
nothing between them but interval. It resolves, but it resolves by distance rather
than by a change of force, and it is the one place the page pauses twice in a row.

**The six standing questions.**
1. *The single central idea* — one car at a time, in a room emptied for it. One
   sentence.
2. *Devices that strengthen it* — the sampled ground; the wall extension; the
   register set as type rather than as cards; the two image states of one subject;
   the single ground change placed exactly where the subject changes.
3. *Devices that compete* — none found. The nearest candidate is the very large
   numeral, which could read as a second dominant; it does not, because it is the
   same subject counted rather than a different one introduced.
4. *Sections belonging to a different art direction* — none. Read down the
   ledger's columns, only `ground` and `image treatment` change, twice and once,
   and both changes are the concept.
5. *Roles confused with voices* — no. Three voices, each with a stated systemic
   job; every other distinction is size, weight or tone.
6. *Would removing 20% of the devices improve it?* — **No, and the honest answer
   is the opposite: three were already removed and a fourth would cost something
   real.** The hero scrim went (the image did not need it: 9.44:1 without),
   the register's second image treatment went, the entrance-reveal system went.
   The next candidate is the wall label, and removing it strengthens nothing — the
   frame would then contain an unnamed object on a page whose whole argument is
   that this specific car is standing on their floor.

## 2 · Craft critic

Numbers, not impressions. Contrast measured by screenshot diff on glyph pixels,
not on tokens: worst case over the photograph is **4.73:1** at 390 against a 4.5
requirement, and **5.08:1** at 1440; worst case on the flat grounds is **4.55:1**;
`--rule-strong` at **3.57:1** clears the 3:1 UI-boundary floor. Two failures were
found by the diff and fixed — 3.94:1 and 2.91:1 — neither visible in the token
table.

Zero elements below the 14px functional floor. Focus rings at 2px, ≥10.8:1 on the
floor and ≥16.5:1 on the room, present on all 19 stops. Zero horizontal overflow at
320; the bar's key moves to assistive text below 368px rather than being clipped.
Zero keyframes, zero `animation`, seven transitions all on colour, border or
transform, all collapsing to 1ms under `prefers-reduced-motion`.

Token discipline holds: the only sub-token values in the stylesheet are a 2px focus
ring, 1px hairlines, and a named 0.7px optical correction on the wordmark's
hairlines. A 0.50-alpha ink was measured at 3.13:1 and deleted from the token file
rather than shipped as a "micro-label" colour.

**One finding.** The hero photograph is 1920px and a 2× 1440 viewport asks for
2880. It is Chicago Motor Cars' own file at the size their CDN serves. Not a build
defect — an asset request — but it is the LCP element and it should be named.

## 3 · User advocate

**Job 1 — find a car worth buying.** Land, read the claim, scroll once to the
register, read four priced lines, click *All 301 vehicles*. Two taps. The prices
are in tabular figures and right-aligned, so the four are genuinely comparable,
which is the actual task and which a card grid does worse.

**Job 2 — sell or trade.** Two taps from the top: the bar's *Sell or trade*, or
scroll to the second door. Three ways are distinguished in one line each before
committing, which is the thing most dealer pages leave to a form.

**Job 3 — decide whether these people are real, and call.** The three figures
answer the doubt at the top; four addresses and four telephone numbers sit in the
closing chapter; the bar's telephone is present from the first screen.

**What will annoy on the fiftieth use.** The register shows four priced cars and
names eight more; a returning buyer wants the floor, not a selection, and has to
leave the page to get it. That is correct for a homepage and it will still be the
friction. Second: the page is long and has no in-page way back to the top other
than scrolling — the bar carries routes, not a return.

## 4 · Brief advocate

The brief says *"the hero should normally own the complete first viewport … the
image or visual field may fill the screen, but the vehicle itself must not
automatically be enlarged to the viewport edges."* Served, and measurably: 100% of
the first screen, the vehicle at the source frame's own 68.5% of frame width, zero
pixels of its box clipped at five viewports, and a wall extension built precisely
so that a tall viewport grows the scene instead of the object.

*"Preserve intentional negative space … safe zones for navigation, headline,
supporting copy and CTAs"* — the hero's grid rows are computed from the measured
bounding box, so the safe zone exists before the crop rather than being discovered
after it.

*"Do not default to a generic luxury/exotic dealership layout, predictable hero →
cards → grid sequence, repeated vehicle cards."* No cards exist on this page. The
sequence is scene → claim → register → door → room, and the one place a dealership
template would put twelve thumbnails, this puts a numeral and four ruled lines.

**Drift check.** The one place form could be accused of leading function is the
decision to show three photographs on a page selling cars. It is defensible — the
closing film delivers "many cars" photographically and the register delivers
breadth as fact — but it is the assumption most worth testing against a real
buyer, and it is recorded as an assumption rather than as a result.

## 5 · Contrarian

**Mandatory dissent, and I agree with the result.** The strongest case against
this page is that its restraint is doing double duty: it is both an aesthetic
position *and* a way of not solving the hardest problem this client has, which is
that their photography is a turntable, a grey curtain and a burned-in watermark.
Three excellent frames were found and everything else was excluded. That is
editing, and it is also avoidance — the real brief includes the other 297 cars,
and this page has not shown what they look like at any scale.

Second: a $2.9M object is being sold on a page whose emotional register is
*quiet*. Quiet reads as confidence to people who already know the category. To a
buyer arriving from a Google search for "Regera for sale", a near-empty grey page
with one blue car may read as a gallery that does not want to sell them anything.
Restraint has no value by itself and neither does loudness — but the case that
this brief wants restraint rests on the dialect, and the dialect is a default
until the buyer confirms it.

**The one alternative most worth considering:** invert masses 3 and 5. Open the
second screen with the collection room — the dark band, twenty cars, reflections,
the noise of a real floor — and *then* cut to the register's silence. The page
would trade its calm second screen for proof of volume at the moment the visitor
is most likely to be deciding whether this is a serious operation, and the numeral
would land against a room instead of against another quiet field. It is a real
alternative, it is not obviously worse, and it is a different concept rather than a
revision of this one.

---

## Disposition

| # | Point | From | Disposition |
|---|---|---|---|
| 1 | Masses 2 → 3 resolve by interval rather than by a change of force; the page pauses twice in a row | Composition | **accept** — the register's density and the plate's arrival were strengthened rather than the interval shortened: the numeral now opens the mass and the photograph closes it, so the second pause ends on an event instead of on more type |
| 2 | Removing 20% would weaken it; three devices already cut | Composition | **accept** — recorded in the device budget; the scrim, the second image treatment and the entrance-reveal system are gone, and the wall label stays |
| 3 | Hero frame is 1920px against a 2× 1440 need | Craft | **accept** — recorded in `DESIGN-READ.md` under *Known compromises* as an asset request to the client, not a build defect. It is not fixed by upscaling |
| 4 | No in-page return to the top on a 5,400px page | User advocate | **reject** — the bar is persistent and carries every route from the first screen, so the return is already there; adding a second floating control would put two persistent overlays on the page, which [U10](../../design_dna/skills/anti-patterns/SKILL.md#invariant) forbids |
| 5 | A returning buyer wants the floor, not a selection | User advocate | **reject** — correct for a homepage. The floor is one labelled route away and the label states the count, so the choice is legible before it is made |
| 6 | Three photographs on a page selling cars is an assumption, not a result | Brief advocate | **accept** — stated as an assumption in the report rather than as a finding, and it is the first thing to test |
| 7 | Restraint may be doing double duty for a photography problem | Contrarian | **accept, and named** — it is true that the weak frames were excluded rather than solved. The correct fix is a photography brief to the client, not a layout change; the page is built so that ordinary frames would not break it ([C17](../../design_dna/skills/academic-composition/SKILL.md#invariant)), which is the most a build can do about it |
| 8 | The quiet register may not read as desire to a cold buyer | Contrarian | **accept as the core question, and it is Gate 3's, not the panel's** — no `defer` is available on customer desire or perceived value. The panel's position, stated so it can be judged against the artefact: the dominant mass on the first screen *is* the thing the customer wants, at a scale nothing else on the page competes with, and the second screen answers the buyer's first doubt with three verified numbers rather than with adjectives. If the screenshots do not carry that, the concept is wrong and the panel was wrong with it |
| 9 | Invert masses 3 and 5 — open on the room, then cut to silence | Contrarian | **reject, with the reason** — it puts the page's only ground change before the register, which would make the closing chapter a return to light rather than an arrival, and it spends the page's proof of volume before the visitor has been given anything specific to want. It is a legitimate second concept and it is recorded as one |

**No `defer` stands on the central proposition, the dominant composition, the
Anchor, customer desire or perceived value.** Point 8 is the core objection and it
is answered above rather than handed to the reviewer as a question.
