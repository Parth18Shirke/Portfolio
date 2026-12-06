---
name: Parth Shirke · Portfolio
description: A single-page portfolio drawn as an engineering drawing set, with each project a numbered, dimensioned detail sheet.
colors:
  vellum: "#edefea"
  vellum-shade: "#e4e7e1"
  paper: "#f6f7f3"
  graphite: "#16191d"
  graphite-2: "#454b53"
  graphite-3: "#5c626a"
  hairline: "rgba(22, 25, 29, 0.16)"
  grid-minor: "rgba(56, 112, 166, 0.075)"
  grid-major: "rgba(56, 112, 166, 0.13)"
  revision-orange: "#e2541c"
  revision-text: "#b63f0f"
typography:
  display:
    fontFamily: "Archivo, Archivo Fallback, system-ui, sans-serif"
    fontSize: "clamp(3.4rem, 10vw, 6rem)"
    fontWeight: 760
    lineHeight: 0.9
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, Archivo Fallback, system-ui, sans-serif"
    fontSize: "clamp(2.1rem, 4.6vw, 3.6rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 118"
  metric:
    fontFamily: "Archivo, Archivo Fallback, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6.2vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "'tnum'"
    fontVariation: "'wdth' 115"
  title:
    fontFamily: "Archivo, Archivo Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2.2vw, 1.6rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 110"
  body-lg:
    fontFamily: "Archivo, Archivo Fallback, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.7vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.5
    fontVariation: "'wdth' 104"
  body:
    fontFamily: "Archivo, Archivo Fallback, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Martian Mono, Mono Fallback, ui-monospace, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    lineHeight: 1.7
    fontFeature: "'tnum'"
  label-caps:
    fontFamily: "Martian Mono, Mono Fallback, ui-monospace, monospace"
    fontSize: "0.6rem"
    fontWeight: 400
    letterSpacing: "0.08em"
rounded:
  none: "0px"
  hair: "3px"
  bubble: "50%"
spacing:
  gutter: "clamp(1.25rem, 4vw, 3.5rem)"
  container: "78rem"
  sheet-y: "clamp(4.5rem, 9vw, 7.5rem)"
  sheet-head: "clamp(2.5rem, 5vw, 4rem)"
  cell: "1.15rem 1rem"
components:
  button-primary:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.vellum}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1.15rem"
    height: "2.9rem"
  button-primary-hover:
    backgroundColor: "#2a2f36"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1.15rem"
    height: "2.9rem"
  button-outline-hover:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.vellum}"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    padding: "0.65rem 0.6rem"
  nav-link:
    textColor: "{colors.graphite-2}"
    rounded: "{rounded.hair}"
    padding: "0.45rem 0.7rem"
  nav-link-active:
    textColor: "{colors.graphite}"
  status-built:
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
  status-open:
    textColor: "{colors.revision-text}"
    typography: "{typography.label}"
  title-block-cell:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.graphite}"
    typography: "{typography.label}"
    padding: "0.6rem 0.85rem"
  parts-head:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.vellum}"
    typography: "{typography.label-caps}"
    padding: "0.55rem 1rem"
  detail-bubble:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.bubble}"
    width: "min(100%, 22rem)"
---

# Design System: Parth Shirke · Portfolio

## Overview

**Creative North Star: "The Drawing Set"**

The site is a professional engineering drawing set laid on cool vellum. The page is a stack of numbered sheets; the hero is sheet 01 with a full drafting frame, zone letters and numbers in its margin strip, and an ISO-style title block in the corner. Projects are dimensioned like parts: real metrics sit on dimension lines with arrowheads and extension lines, and everything still changing is ringed by an orange revision cloud.

Everything is drawn in one graphite ink at hairline and 1.5px weights over a faint non-photo-blue grid. Depth is drafted, not lit: borders, doubled frames and inked fills (title-block header rows, key pipeline nodes) stand in for shadows. Type is Archivo, stretched wide for display and normal for reading, with Martian Mono for every callout, number, caption and title-block field.

Motion behaves like a pen: lines draw in once with a long ease-out, numbers count up along their dimension line, and the headshot bubble can be dragged and springs home. Reduced motion and automated browsers get the finished drawing, static.

**Key Characteristics:**
- Vellum ground with a 24px / 120px blue drafting grid on the body
- One graphite ink for type, rules and fills; square corners everywhere except circles
- Circled detail bubbles number sections, the monogram and the headshot
- Dimension lines with arrowheads carry the headline metrics
- Revision orange appears only as revision clouds and open/in-progress status
- Martian Mono for all annotation; Archivo wide for display

## Colors

A near-monochrome drafting palette: cool vellum, graphite ink in three strengths, a blue grid you barely see, and one orange that means "revision".

### Primary
- **Graphite Ink** (graphite): all headlines, body emphasis, every rule, frame and arrowhead, the primary button fill, the parts-list header row and key pipeline nodes. Also the focus ring and text-selection fill.

### Tertiary
- **Revision Orange** (revision-orange): the stroke of revision clouds (scalloped outlines drawn by script around `data-cloud` elements), the ring of the open-status dot and the title-block status pulse. Strokes and dots only; it is never text.
- **Revision Text** (revision-text): the darker orange used when the status word itself must be orange ("In progress", "Prototype"). It holds 4.89:1 on vellum, where Revision Orange holds only 3.29:1.

### Neutral
- **Vellum** (vellum): the page ground and the gap colour for the bubble's double ring.
- **Vellum Shade** (vellum-shade): scrollbar track only.
- **Paper** (paper): raised drawing surfaces: title-block cells, the detail bubble, framed photos and views, row hover in the parts list. Flow and parts tables use Paper mixed 72% over the grid.
- **Graphite 2** (graphite-2): secondary reading text: ledes, sub-headings, captions, notes, stack lines.
- **Graphite 3** (graphite-3): tertiary annotation: zone markers, item numbers, title-block field names, pillar indices.
- **Hairline** (hairline): row dividers inside lists and between parts-list cells.
- **Grid Minor / Grid Major** (grid-minor, grid-major): the body's drafting grid at 24px and 120px. Never used for anything else.

### Named Rules
**The Revision Rule.** Orange marks change, nothing else: a revision cloud around a superseded value or an unfinished project, and the status dot of something open. Finished things are graphite. Never use orange for links, buttons, headings or decoration.

**The One Ink Rule.** Every line, fill and type colour is graphite at one of three strengths. Emphasis comes from weight, width and inked fills, not from a second hue.

## Typography

**Display Font:** Archivo variable (wdth 62–125, wght 100–900), with a metric-matched Arial fallback
**Body Font:** Archivo at normal width
**Label/Mono Font:** Martian Mono 400/500, with a size-adjusted Courier New fallback

**Character:** A wide, heavy grotesque for names and sheet titles reads as stencilled drawing titles; the monospace carries the draftsman's annotation. Width (font-stretch) is a hierarchy lever as much as size and weight.

### Hierarchy
- **Display** (760, clamp(3.4rem, 10vw, 6rem), 0.9, wdth 125): the name in the hero and the closing contact line. 3.1rem under 560px.
- **Headline** (700, clamp(2.1rem, 4.6vw, 3.6rem), 1.02, wdth 118): sheet titles, always led by a circled detail number.
- **Metric** (700, clamp(3rem, 6.2vw, 4.75rem), tabular): dimensioned values; the unit drops to 0.5em at 600.
- **Title** (650, clamp(1.25rem, 2.2vw, 1.6rem), wdth 110): experience roles. Project names use 650 at 1.1rem, wdth 108.
- **Body Large** (400, clamp(1.15rem, 1.7vw, 1.35rem), 1.5): the opening paragraph of a sheet.
- **Body** (400, 1.0625rem, 1.6): reading text, held to 36–46rem measures.
- **Label** (Martian Mono, 0.6–0.82rem, tabular): captions ("Detail 1.1 · ..."), stacks, dates, numbers. Uppercase with 0.08em tracking only for title-block field names and the parts-list header row.

### Named Rules
**The Annotation Rule.** If it is a number, a code, a caption, a date or a field in a block, it is Martian Mono. Prose and titles never are.

**The Width Rule.** Larger means wider: display wdth 125, headlines 118, metrics 115, titles 106–112, body 100.

## Layout

A centred 78rem container with a fluid gutter (clamp(1.25rem, 4vw, 3.5rem)). The page is a sequence of sheets, each separated by a 1.5px graphite rule and padded clamp(4.5rem, 9vw, 7.5rem) vertically. A sheet head is a two-column grid: the circled-number title left, a right-aligned sub-line right; it stacks and left-aligns below 860px.

Content sits in asymmetric two-column grids (1.55fr/1fr hero, 1.25fr/1fr featured, 1.1fr/1fr about) that collapse to one column at 860px. Tabular content is drawn as framed grids: the six-node pipeline (6 → 3 → 2 columns at 1080/560px) and the parts list (four columns, regrouped into number + stacked cells on mobile with the header row hidden).

The hero is the one framed sheet: an outer 1px frame, a 20px margin strip (12px on phones) with tick marks and zone labels 1–4 / A–C, and a 1.5px inner border. The title block is right-aligned beneath the hero grid and goes full width on mobile.

Breakpoints: 1080px, 860px, 560px. The bar is sticky at 3.75rem; on mobile a horizontally scrolling section nav appears beneath it.

## Elevation & Depth

Flat. There is no drop shadow anywhere. Depth is drafted: doubled borders (the hero frame, the headshot bubble's vellum gap plus outer ink ring, drawn with `box-shadow` spread rings, not blur), Paper surfaces against Vellum, and inked fills for headers and key nodes. The sticky bar is the only translucent layer (vellum at 90% with a 10px backdrop blur and a hairline bottom border).

### Named Rules
**The Drawn Depth Rule.** Separate layers with a line or an inked fill, never with a blurred shadow.

## Shapes

Square corners on every rectangle: buttons, frames, title block, tables, photos. Circles are the only other form, and they always mean "detail": the monogram bubble (split horizontally, P over S), the section numbers (2px ring), the headshot bubble ("Detail A") with its leader line and dot, the pillar indices' tag bubble. Arrowheads are clipped triangles on dimension lines and between pipeline nodes. Line weights are 1px for hairlines and inner cells, 1.5px for structural rules and button borders, 2px for detail circles.

## Components

### Buttons
Inked and plain, like stamped labels.
- **Shape:** square (0px), 1.5px graphite border, min height 2.9rem (2.75rem on phones).
- **Primary:** graphite fill, vellum text, optional 1.15rem stroked SVG icon. Used once per context, for Email.
- **Outline:** transparent with graphite border; fills graphite on hover (pointer devices only).
- **Quiet:** no border, underlined at 1px, thickens to 2px on hover. For the résumé download.
- **Active:** 1px downward nudge. **Focus:** 2px graphite outline, 3px offset.
- **Bar résumé button:** outline button at 0.9375rem with a tiny boxed mono "PDF" tag.

### Navigation
Archivo 0.9375rem in Graphite 2. The current sheet (set by scroll position) turns graphite and gets a 1.5px underline that scales in from the left. Below 860px the bar nav hides and a scrolling strip of the same links appears with a bottom-border active state.

### Title Block
A mono `dl` grid of Paper cells separated by 1px graphite gaps inside a 1.5px frame: field names in uppercase label-caps Graphite 3, values at 0.8rem graphite. The status cell carries the orange pulse; the contact cell spans the full width.

### Dimensioned Metric (signature)
A metric value with a dimension line beneath it: 1.5px line with 9px clipped arrowheads at both ends and 30px extension lines. A superseded value sits above it, struck through and ringed by a revision cloud, then an arrow to the new value. On scroll the line draws from the left and the number counts up with its width locked.

### Revision Cloud (signature)
A scalloped outline (arcs every ~9px, 5px padding) generated around any `data-cloud` element, stroked 1.3px Revision Orange, redrawn on resize and font load, drawn in on scroll.

### Status Mark
Mono-adjacent 0.8rem/600 word with a 0.5rem dot: filled graphite for "Built", an orange ring plus Revision Text and a revision cloud for "In progress" or "Prototype".

### Parts List
A framed table on 72% Paper: inked header row in label-caps, 1px graphite row rules, hairline cell dividers, row hover to Paper. Columns: item number, project (name, description, optional screenshot and "View code" link), stack, status.

### Pipeline Flow
A framed row of six numbered nodes with 11px arrowheads between them; the key stages are inked (graphite fill, vellum text). Nodes reveal left to right with a clip-path wipe staggered by 80ms.

### Detail Bubble
A circular Paper frame (2px ring, vellum gap, 1px outer ring) holding the headshot, with a leader line and dot to a "Detail A" tag. Draggable 1:1 with a rubber band past 140px; on release it springs home (stiffness 260, damping 22) from the release velocity and can be caught mid-flight. Leader and tag hide below 1080px.

### Framed Figure
Photos and screenshots sit in a 1.5px frame with 0.6rem Paper matte and a mono caption naming the view ("View B · ...", "View 1.2 · ...").

### Motion
One easing, `cubic-bezier(0.16, 1, 0.3, 1)`. State changes run 0.2s; underlines 0.35s; draw-ins 0.7–1.1s, once, only for elements that start below the fold. Hover effects apply only on `(hover: hover) and (pointer: fine)`. Reduced motion and webdriver sessions get the finished drawing.

## Do's and Don'ts

### Do:
- **Do** keep every line, fill and text in graphite; reserve Revision Orange (#e2541c) for revision clouds and open-status dots, and use Revision Text (#b63f0f) when the orange must be a word.
- **Do** put every number, date, caption, stack line and block field in Martian Mono with tabular figures.
- **Do** number sections with a circled detail bubble and caption figures as views or details ("Detail 1.1 · ...").
- **Do** dimension real metrics with arrowhead dimension lines rather than stat cards.
- **Do** draw motion in once with the single ease-out curve, and show the finished drawing under reduced motion.
- **Do** frame images in a 1.5px border with a Paper matte and a mono view caption.

### Don't:
- **Don't** add blurred drop shadows or rounded rectangles; depth is lines and fills, rounding is only full circles.
- **Don't** use orange for links, buttons, headings, hover states or anything finished.
- **Don't** set Revision Orange as text on vellum or paper; it fails contrast.
- **Don't** use the blue grid colours for anything but the background grid.
- **Don't** apply hover fills on touch devices; hover is gated to fine pointers.
