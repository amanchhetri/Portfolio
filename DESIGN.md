---
name: Aman Chhetri Portfolio
description: One press sheet being proofed. Three light-emitting inks on near-black stock, pulled into register by the scroll.
colors:
  sheet: "#0e0e12"
  paper: "#f2f2f2"
  teal: "#00e5c0"
  pink: "#ff48b0"
  violet: "#4b3bff"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "24.4vw"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 8.6vw, 10rem)"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 2.6vw, 2.4rem)"
    fontWeight: 900
    lineHeight: 0.84
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.64rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.08em"
    fontFeature: "'tnum'"
rounded:
  none: "0px"
spacing:
  gutter: "max(6vw, 28px)"
  chrome-gutter: "max(4vw, 16px)"
  section-y: "16vh"
  control-x: "1rem"
  control-y: "0.75rem"
  slug-y: "0.95rem"
components:
  button-primary:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.sheet}"
  button-outline:
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  button-outline-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.sheet}"
  button-outline-on-ink:
    textColor: "{colors.sheet}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem"
  button-outline-on-ink-hover:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.pink}"
  nav-item:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.95rem 1rem"
  nav-item-current:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.sheet}"
  proof-slip:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "1.75rem"
    width: "min(78vw, 30rem)"
  sheet-caption:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.sheet}"
    typography: "{typography.label}"
    height: "2.25rem"
    padding: "0 0.75rem"
  swatch-strip:
    backgroundColor: "{colors.teal}"
    textColor: "{colors.sheet}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    width: "clamp(74px, 7.4vw, 118px)"
---

# Design System: Aman Chhetri Portfolio

## Overview

**Creative North Star: "Press Proof"**

The page is a single press sheet on the proofing table, printed in the ink set "Riso Night": three light-emitting inks on near-black stock. Nothing is decorated; things are printed. Colour arrives as a flood of one ink, tone arrives as halftone dots, and emphasis arrives as a plate sliding into register. The scroll is the press: it pulls plates into line, peels sheets off a pile, fans a swatch deck open and drags a roller down the page.

The system is loud and dense in type and sparse in parts. Five colours, two typefaces, one corner radius (none), one border weight family, and one family of ornament (the printer's own marks). Display type runs to the full width of the viewport; body copy stays small, plain and short beside it. Every 3D object is shaded by the same halftone screen as the flat page, so the WebGL layer and the DOM read as one printed surface.

Depth is physical, not atmospheric: sheets lie on the stock, plates float above it in perspective, a roller rides over it. There is no blur, no glow, no gradient fill and no translucency anywhere in the build.

**Key Characteristics:**
- Near-black stock, three inks, one paper white. No tints, no extra greys.
- Whole sections flood with a single ink, and their edges break up into halftone dots rather than fading.
- Archivo at its widest (125%) and heaviest (900), uppercase, set tight, as the only display voice.
- Martian Mono at 0.64rem for press marks: measurements, plate numbers, captions, controls.
- Square corners and 2px rules throughout.
- Fixed press furniture frames every state: crop marks, a slugged nav, a colour bar, a plate counter, a registration target.
- Motion is under-damped spring travel into register; reduced motion lays every pinned sequence out flat.

## Colors

Five flat colours, each used at full strength: one stock, one paper white, three inks that screen together to near-white.

### Primary
- **Proof Teal** (`teal`): the action ink. Filled primary buttons, the Experience flood, the "in register" tick, the default focus ring, the closing line of the About statement, large numerals in the ticker.

### Secondary
- **Hot Pink** (`pink`): the second plate. The Contact flood, the out-of-register ghost on About lines, text selection, the scrollbar hover, registration targets in the ticker.

### Tertiary
- **Press Violet** (`violet`): the flood ink. The rising hero flood and the About section, the roller's stripe on the Experience sheet, the ghost plate behind company names, the scrollbar thumb.

### Neutral
- **Black Stock** (`sheet`): the page itself. Background of dark sections, text on teal, pink and paper, the slug behind every fixed mark, the dot colour of halftone screens laid over ink.
- **Paper White** (`paper`): text on stock and on violet, outline type, 2px rules, caption strips, hover fills for controls, the first patch of the colour bar. Body copy on stock may drop to 85–90% opacity; the counter's denominator drops to 60%. Those are the only opacities in use.

### Named Rules
**The Three Inks Rule.** Every colour on the page is one of the five tokens at full strength. A new hue, a tint or a gradient is a fourth ink, and this press has three.

**The Flood Rule.** An ink that carries a section covers the whole section, edge to edge. Text on a flood is Black Stock on teal and pink, Paper White on violet. Ink text on ink ground appears only at display size (teal on violet).

**The Violet Is Not Small Text Rule.** Press Violet on Black Stock measures about 3:1. It may print display-size type and floods; it never sets body copy or marks on the stock.

## Typography

**Display Font:** Archivo variable (with system-ui, sans-serif), self-hosted, width axis 62–125%, weights 100–900
**Body Font:** Archivo at its normal width (same file)
**Label/Mono Font:** Martian Mono (with ui-monospace, monospace), self-hosted, weights 400–700

**Character:** One family doing two jobs at opposite ends of its range, plus a mono for the trade marks. Archivo stretched to 125% and 900 is a poster face; the same family at 100% and 400 is a quiet text face, so the contrast is in the axes rather than in a second family.

### Hierarchy
- **Display** (900, width 125%, 24.4vw on desktop and 45vw on phones, line-height 0.84, tracking -0.035em, uppercase): the name. On phones it breaks into two lines (AM / AN) so the letters stay enormous. The Contact headline runs at 19vw in the same setting.
- **Headline** (900, width 125%, line-height 0.84, uppercase): section headings, each a fluid clamp sized to its line length: `clamp(2.2rem, 9.4vw, 11rem)` for the four-line About statement, `clamp(2.4rem, 8.6vw, 10rem)` for Experience, `clamp(3rem, 14vw, 16rem)` for Toolkit, `clamp(4rem, 15vw, 17rem)` for the ticker.
- **Title** (900, width 125%, line-height 0.84, uppercase): names inside a section. `clamp(1.5rem, 2.6vw, 2.4rem)` for service titles and the proof slip, up to `clamp(1.35rem, 4.6vw, 5rem)` for the active project and `clamp(1.15rem, 3.8vw, 4.3rem)` for company names.
- **Body** (400, 18px root, line-height 1.55; long passages 1.05rem at 1.6): Archivo at normal width. Measures are capped per block between 26ch and 62ch. Role titles use 600; the Contact lead uses 500.
- **Label** (Martian Mono 400, 0.64rem (11.5px), line-height 1.5, tracking 0.08em, uppercase, tabular numerals; 700 when it is a control or a caption on paper): nav, buttons, dates, sheet captions, plate names, strip numbers, tags, footer.

The Contact email link is the one lower-case use of the display setting (900, width 125%, tracking -0.03em, `clamp(1.25rem, 5.2vw, 5.5rem)`), because an address must be read exactly.

### Named Rules
**The Two Ends Rule.** Archivo appears at 125% / 900 or at 100% / 400–600. Nothing in between, and no third family.

**The Outline Plate Rule.** Outline type (transparent fill, 1.5px stroke in the current colour) marks the unprinted plate: the name before the inks land, and the unit words beside teal numerals in the ticker. It is never a hover state or a generic emphasis.

**The Marks Are Measurements Rule.** Martian Mono sets what a press sheet would actually carry in its margins and what a visitor operates: controls, dates, counts, captions, hostnames. It is at its floor size; never set it smaller than 0.64rem.

## Layout

A full-bleed single page of stacked sheets. Sections are either a flood (About, Experience, Contact) or black stock (hero, Work, Toolkit, ticker, footer), and they alternate. Content sits inside a fluid side gutter of `max(6vw, 28px)`; the fixed press furniture sits in a narrower one, `max(4vw, 16px)`, 16–20px from the top and bottom edges, with crop marks 8px from each viewport corner.

Vertical rhythm is measured in viewport height rather than a fixed scale: sections pad 14–16vh top and bottom, headings sit 9–12vh above their content, and blocks inside a section step by 5–7vh. Fixed rem values are reserved for controls and tight groups (0.75rem gaps between buttons, 1.25rem between stacked paragraphs).

Inside a section the grid is twelve columns from 768px up and a single column below it. The recurring split is copy in four to six columns against an object in the rest: 4 / 8 in Work, 6 / 5 with a one-column gap in About, 3 / 9 for date against role in Experience. Display type ignores the grid and runs to the gutter.

Three sections pin: the hero and Toolkit hold a sticky full-height frame inside a 230vh track, and Work holds one inside a track of one viewport per project plus one. Under reduced motion every track collapses to its natural height and the content is laid out flat in reading order.

Breakpoints in use: 450px (declared), 640px (the nav wordmark gains the surname, the counter gains the plate name) and 768px (grid, type sizes, the name returning to one line).

### Named Rules
**The Bleed Rule.** Floods, halftone edges and display type reach the viewport edge. Only reading copy and controls respect the gutter.

## Elevation & Depth

The system is flat and physical. Nothing blurs, glows or fades with distance; an element is above another because it visibly lies on top of it, with a hard edge.

Stacking has three fixed layers above the page. The single WebGL canvas is fixed over the whole document, so 3D objects draw in front of type and floods. The press furniture sits above the canvas, each mark on its own slug of Black Stock so it stays legible over any flood, object or passing headline. The skip link sits above everything.

Real perspective is reserved for print matter that is moving: the name plates (perspective 1300px) and the work sheets peeling off the pile (perspective 1600px). Static content never tilts in 3D.

### Shadow Vocabulary
- **Offset plate, slip** (`box-shadow: 10px 10px 0 var(--teal)`): the hero proof slip.
- **Offset plate, sheet** (`box-shadow: 14px 14px 0 <ink>`): each project sheet, in the ink assigned to that sheet (teal, pink, violet in rotation).

### Named Rules
**The Offset Plate Rule.** The hard offset is a second ink plate showing behind a sheet of paper lying on the stock: zero blur, full-strength ink, down and to the right. It belongs only to those paper objects (the slip, the project sheets), each of which also carries a 2px Paper White border. Buttons, nav, chips, strips and text blocks never take it.

**The No Atmosphere Rule.** No blur radius, no backdrop filter, no translucent panel, no glow. If something needs separating from what is behind it, give it a slug of stock or a rule.

## Shapes

Everything is cut square. Corner radius is zero on every surface, control, image and caption. The one circle in the DOM is the fan deck's rivet, and it is a literal rivet.

Lines are rules, not hairlines: 2px for borders, dividers, crop marks and outlined buttons, 3px for the row rules on the Experience flood, 1px only for the small patches of the colour bar. Rules are always full-strength Paper White or Black Stock.

Round forms come from the print world instead of from CSS radius: halftone dots, the registration target (a circle with a full-bleed cross, 1.6 stroke), and the 3D primitives (sphere, torus, torus knot, cylinder, slab) rendered through a screen-space halftone shader in base-and-ink pairs from the palette.

Icons are three inline stroked SVGs with square caps: a diagonal arrow (2.6 stroke), a tick (3 stroke) and the target.

### Named Rules
**The Dots Carry Tone Rule.** Any transition from ink to stock, any shading on a 3D form and any dimmed image is made of dots. The flood edge is five 14px rows of dots shrinking from 96% to 24% of the cell; the stock itself carries a 7%-opacity paper dot screen on a 14px cell; unprinted project shots sit under a 6px screen in one ink.

## Components

### Buttons
- **Shape:** square (0px), Label type at weight 700, padding 0.75rem by 1rem, an optional 1rem arrow after the text with a 0.5rem gap.
- **Primary:** Proof Teal fill with Black Stock text. One per decision point ("See the work", "Live site").
- **Outline:** 2px Paper White border on stock with Paper White text ("Code"); on a flood, 2px Black Stock border with Black Stock text (social links).
- **Hover / Focus:** a 200ms colour swap with no movement. Primary turns Paper White; outline fills with its border colour and the text takes the ground colour (on the pink flood the text turns Hot Pink). Focus is the global ring: 3px solid Proof Teal, 4px offset.

### Chips
- **Style:** none. Project tags are a plain wrapped row of Label text at 90% Paper White, 1rem apart, with no container.

### Cards / Containers
- **Proof slip:** Black Stock panel, 2px Paper White border, 1.25rem padding (1.75rem from 768px), width `min(78vw, 30rem)`, Offset Plate in teal. Holds a Title line, one short paragraph and one primary button. Enters tilted -3deg and straightens as the scroll advances.
- **Project sheet:** Black Stock sheet with a 2px Paper White border and an Offset Plate in its ink. The screenshot fills it above a 2.25rem Paper White caption strip carrying the sheet number on the left and the live hostname on the right. A sheet lower in the pile is printed greyscale through one ink and a 6px dot screen; it resolves to full colour as it reaches the top, then is pulled off up and to the left, rotating in perspective. Crop marks (18px, 2px, 8px clear) sit outside the pile's corners.
- **Row list:** on a flood, items are separated by rules only (2px on violet, 3px on teal), never boxed.

### Inputs / Fields
None exist. Contact is a mailto link set in the display voice with a 0.1em underline rule; hover inverts it to Black Stock with ink-coloured text and nudges the arrow up and right.

### Navigation
- **Top bar:** a wordmark slug on the left and a three-item list on the right (Work, Experience, Contact), both Label type on Black Stock slugs, 0.95rem vertical padding for a tall target. Hover and the current section both invert to Paper White with Black Stock text; current also goes bold. The surname drops below 640px.
- **Colour bar (bottom left):** six bordered patches on a slug, one per plate, 20 by 12px (32 by 16px from 768px). Each fills with its plate's colour as that section is reached and stays filled, so the bar is the scroll progress.
- **Plate counter (bottom right):** current and total in the display voice at 1.5rem (2rem from 768px) with the total at 60%, the plate name in Label type from 640px, and a 24px registration target that rotates 540deg over the full scroll.
- **Crop marks:** four fixed 20px corners, 2px, switching between Paper White and Black Stock in 300ms according to the tone of the section under that edge.

### Name plates (signature)
The name is printed four times in one position: a Paper White outline plate that is the real heading, and three filled plates in teal, pink and violet blended with `screen`. Out of register the three sit apart in perspective and follow the pointer by depth; the scroll drives them home on an under-damped spring (stiffness 95, damping 11) so they overshoot and settle, and where all three overlap the letters turn near-white. An "In register" stamp (Label on a bordered stock slug, rotated -5deg, teal tick) presses in at the moment of alignment.

### Swatch deck (signature)
Twelve vertical strips sharing a pivot at a bottom rivet, each a flat swatch cycling teal, pink, violet, paper, with a 2px Black Stock border, a Label number at the top and the tool name in vertical Title type. The scroll fans the deck open on a spring (stiffness 110, damping 14), 10.5deg per strip on desktop and 4.3deg on phones; a hovered strip lifts 26px.

### Motion grammar
Scroll position is the only timeline. Things that carry mass (plates, ghost names, the deck) arrive on under-damped springs and overshoot slightly; things that are printed (statement lines, headline rises) wipe or rise once with their scroll range; content swaps use a 380ms ease of `cubic-bezier(0.16, 1, 0.3, 1)`; controls only change colour, in 200ms. An ink plate that is out of register always appears as a full-strength ghost in a second ink, offset down and to the right, that slides home and disappears.

## Do's and Don'ts

### Do:
- **Do** build every surface from the five tokens at full strength, and let a section commit to one ink edge to edge.
- **Do** end a flood with the five-row halftone edge (14px cell, 96% to 24%) rather than a straight cut where it meets black stock.
- **Do** set every heading in Archivo 900 at 125% width, uppercase, line-height 0.84, tracking -0.035em, sized with a fluid clamp to fill its line.
- **Do** put any fixed or overlapping mark on its own Black Stock slug so it reads over every flood and object.
- **Do** keep corners square and rules at 2px (3px for row rules on teal).
- **Do** shade 3D forms with the halftone shader in a base-and-ink pair from the palette, on the shared fixed canvas.
- **Do** drive movement from scroll with springs that overshoot into place, and provide a flat, fully readable layout under `prefers-reduced-motion`.
- **Do** use Black Stock text on teal, pink and paper, and Paper White text on violet and stock.
- **Do** keep the focus ring visible: 3px solid, 4px offset.

### Don't:
- **Don't** add blur, glow, backdrop filters, translucent panels or gradient fills; the previous dark-glow portfolio was replaced by this world.
- **Don't** introduce a fourth ink, a tint, or a grey other than Paper White at 60, 85 or 90% on stock.
- **Don't** round a corner. The rivet is the only circle outside dots, targets and 3D forms.
- **Don't** put the Offset Plate on a button, nav item, strip or text block; it belongs to paper sheets lying on the stock.
- **Don't** set body copy or marks in Press Violet on Black Stock.
- **Don't** use outline type as decoration or hover; it means "plate not yet printed".
- **Don't** set Archivo at an in-between width or weight, or bring in another display family.
- **Don't** animate a control's position or size on hover; controls swap colour only.
- **Don't** fade a flood out with opacity or a soft gradient; break it into dots.
