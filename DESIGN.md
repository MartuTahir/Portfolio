---
name: Martina Tahir Portfolio (Revelado)
description: A career told as a photographic development, a fixed Three.js darkroom and gallery behind a scroll story.
colors:
  darkroom: "#0b0b0d"
  ink-dark: "#f5f5f4"
  silver: "#a1a1a8"
  rule-dark: "#2c2c31"
  safelight-vermilion: "#ff4d2e"
  gallery-white: "#ffffff"
  ink-light: "#111113"
  graphite: "#55555c"
  rule-light: "#dadadd"
  vermilion-day: "#c8321a"
  card-stock: "#ededee"
  card-stock-ink: "#2c2c31"
typography:
  display:
    fontFamily: "'Bricolage Grotesque', sans-serif"
    fontSize: "clamp(56px, 7vw, 92px)"
    fontWeight: 300
    lineHeight: 0.9
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "'Bricolage Grotesque', sans-serif"
    fontSize: "clamp(34px, 3.8vw, 50px)"
    fontWeight: 300
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  title:
    fontFamily: "'Bricolage Grotesque', sans-serif"
    fontSize: "24px"
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "'Chivo Mono', monospace"
    fontSize: "12px"
    fontWeight: 400
    letterSpacing: "0.02em"
rounded:
  sharp: "2px"
  standard: "4px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "16px"
  panel: "26px"
  chapter-top: "96px"
components:
  panel:
    backgroundColor: "rgba(11, 11, 13, 0.84)"
    textColor: "{colors.silver}"
    rounded: "{rounded.standard}"
    padding: "26px 26px 22px"
    width: "450px"
  button:
    backgroundColor: "rgba(11, 11, 13, 0.82)"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.standard}"
    padding: "0 16px"
    height: "44px"
  button-solid:
    backgroundColor: "{colors.safelight-vermilion}"
    textColor: "{colors.darkroom}"
    rounded: "{rounded.standard}"
    padding: "0 16px"
    height: "44px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.standard}"
    padding: "0 10px"
    height: "36px"
  placard:
    backgroundColor: "{colors.card-stock}"
    textColor: "{colors.card-stock-ink}"
    rounded: "{rounded.sharp}"
    padding: "14px 16px 16px"
  placard-action-solid:
    backgroundColor: "{colors.darkroom}"
    textColor: "{colors.safelight-vermilion}"
    rounded: "{rounded.standard}"
    height: "44px"
  scene-label:
    backgroundColor: "rgba(11, 11, 13, 0.82)"
    textColor: "{colors.ink-dark}"
    rounded: "{rounded.sharp}"
    typography: "{typography.label}"
    padding: "4px 9px"
---

# Design System: Martina Tahir Portfolio (Revelado)

## Overview

**Creative North Star: "The Darkroom Contact Sheet"**

A career told as a photographic development. The page is a fixed Three.js world (a safelit darkroom, a drying line of five prints, a corridor gallery of eight works) with story panels floating over it. Each career stage is a print that develops when the camera reaches it; each project is a spotlit work you walk up to. The interface is the caption layer of that world: small, precise, printed.

Dark is the primary light: darkroom under vermilion safelight. Light is a white gallery by day. The two are the same place under different lamps, not two themes. Panels are quiet glass slabs over the scene, with one signal: a 2px ink rule on top that turns vermilion when a stage has developed.

**Key Characteristics:**
- Scene first, text second: the canvas is fixed and full-bleed; panels are 450px max and never cover the scene on desktop.
- One accent (vermilion), used for state and action only.
- Light display weight (300) against mono captions; no bold display.
- Flat surfaces, hairline borders, 4px corners.
- Placards are printed card stock, identical in both lights.

## Colors

A near-black ground with warm-neutral ink, cool silver text, and a single safelight vermilion. By day the ground goes white and the vermilion deepens for contrast.

### Primary
- **Safelight Vermilion** (`{colors.safelight-vermilion}`): the darkroom accent. Focus rings, active chapter underline, developed-stage rule, selected chips, solid button fill, the glow of the 3D safelights and the "Tu equipo" end wall.
- **Day Vermilion** (`{colors.vermilion-day}`): the same role in the white gallery, darkened to hold contrast on white.

### Neutral
- **Darkroom** (`{colors.darkroom}`): page ground, theme-color, scene clear colour and fog in dark.
- **Ink (dark)** (`{colors.ink-dark}`): headings and strong text in the darkroom.
- **Silver** (`{colors.silver}`): body paragraphs and mono captions in dark.
- **Rule (dark)** (`{colors.rule-dark}`): hairline borders in dark.
- **Gallery White** (`{colors.gallery-white}`): page ground by day. The 3D clear colour by day is a warmer `#f2f1ee`.
- **Ink (light)** (`{colors.ink-light}`), **Graphite** (`{colors.graphite}`), **Rule (light)** (`{colors.rule-light}`): text, secondary text and hairlines by day.
- **Card Stock** (`{colors.card-stock}`): the project placard and every printed label in the scene. Same in both lights.

Tokens are CSS custom properties on `:root` using `light-dark()`: `--bg --ink --mut --line --acc --acc-ink --panel --lbg`. `color-scheme` follows the OS and is overridden by `data-theme` on `<html>`, set before first paint from localStorage.

### Named Rules
**The One Lamp Rule.** Vermilion marks state (developed, selected, focused, primary action) and nothing else. It is never a decorative fill, gradient or glow in the UI layer.
**The Printed Stock Rule.** Placards and in-scene labels are card stock (`#ededee`) with near-black ink in both lights, as a physical print does not change with the room.

## Typography

**Display Font:** Bricolage Grotesque (300 display, 500 title; fallback `sans-serif`)
**Body Font:** Hanken Grotesk (400/500/600; fallback `system-ui, sans-serif`)
**Label/Mono Font:** Chivo Mono (400; fallback `monospace`)

**Character:** A light, slightly quirky grotesque for the big names, a plain reading grotesque for sentences, and a mono for exposure notes. Loaded from Google Fonts with `display=swap`. The same three families are painted into the 3D canvas textures.

### Hierarchy
- **Display** (300, `clamp(56px, 7vw, 92px)`, 0.9, -0.04em): the name in the hero `h1` only.
- **Headline** (300, `clamp(34px, 3.8vw, 50px)`, 0.98, -0.03em): panel `h2`.
- **Title** (500, 24px, 1.1, -0.02em): placard `h3`, the project name.
- **Body** (400, 16px, 1.55): panel paragraphs in Silver, `<b>` runs in Ink at 500. Panels cap line length at about 450px.
- **Label** (400, 12px, 0.02em, Chivo Mono): stage notes, counters ("OBRA 01 DE 08"), chapter nav, technique line, scene labels.

### Named Rules
**The Exposure Note Rule.** Mono is for things a photographer would write on a print or contact sheet: counts, dates, technique, tags. Sentences never go in mono.
**The Light Display Rule.** Display and headline stay at weight 300; weight 500 is reserved for the small placard title and inline emphasis.

## Layout

One scroll story at `/` over a fixed full-viewport canvas (`z-index: 0`); chapters (`z-index: 10`) are transparent, pointer-through sections that hold panels. Chapters are `min-height: 100svh`, vertically centred, with `96px` top padding (clears the fixed bar) and `max(5vw, 16px)` side padding. Stage panels in Proceso are `80svh` tall, one per career stage. The Sala chapter is `220svh` with a sticky panel (`top: 88px`) that stays while the camera walks the corridor.

Desktop (above 900px): panels sit left; the camera uses a view offset of `-17%` of width so the scene frames right. Between 760px and 900px the offset is cleared. Phone (760px and below): panels dock to the bottom (`align-items: flex-end`, 20px from the edge), the image is lifted 20% of height via view offset, FOV widens to about 44° across (capped at 80° vertical), the chapter nav becomes a horizontally scrolling third row, the 3D labels and the Sala chips are hidden, and the Sala panel is sticky at `bottom: 12px`.

Spacing is hand-set rather than a strict scale: 6, 8, 12, 16, 26px recur (chip gap, button gap, paragraph gap, row margin, panel padding).

**Flat mode** ("Ver sin 3D", or no WebGL): `body.flat` removes the canvas and labels, collapses chapters to `auto` height with 40px block padding, makes the Sala panel static, and gives the bar a solid ground. All content stays reachable without the scene.

### Named Rules
**The Panel Docks, The World Stays Rule.** The scene is never reflowed for text; text moves (left on desktop, low on phone) and the camera offsets to compensate.
**The Flat Parity Rule.** Every fact in the story must be readable in flat mode with no 3D.

## Elevation & Depth

No CSS shadows. Depth in the UI is conveyed by a hairline border, a 2px ink top rule on panels, and `backdrop-filter: blur(8px)` over the scene. The scene carries all real depth: fog, point and spot lighting, and soft canvas-drawn drop shadows behind framed works.

### Named Rules
**The Lit-By-The-World Rule.** Light and shadow belong to the 3D scene. UI chrome stays flat; do not add box-shadows or glows to panels, buttons or chips.

## Shapes

Hard-edged and printed. Corners are 4px on panels, buttons, chips and nav arrows, and 2px on placards and scene labels. Borders are 1px `--line`; the only heavier line is the 2px panel top rule (Ink, turning Vermilion when a stage is lit). The one circle is the 8px dot on the theme button. Gallery frames are flat boxes with a matte inset.

## Components

### Buttons
- **Shape:** 4px radius, 44px minimum height, 16px side padding, 15px / 500.
- **Default:** translucent panel ground (`--lbg`), 1px `--line` border, Ink text.
- **Solid:** vermilion fill and border, text in `--acc-ink` (darkroom ink on dark, white on day).
- **Disabled:** 50% opacity (35% for the arrow buttons). No hover treatment is defined; focus is a 2px vermilion outline, 3px offset.

### Panel
- 450px max width, 26px padding, `--panel` ground (84% darkroom, 90% white), 1px border, 2px Ink top rule, 4px radius, 8px backdrop blur. Stage panels animate the top rule to vermilion over 0.6s when lit.

### Placard
- Card stock (`#ededee`), 2px radius. Mono label, 24px / 500 title, 15px description, mono technique line, then actions. Actions are 44px outlined boxes in near-black; the solid one is near-black with vermilion text.

### Chips
- 36px high, 4px radius, hairline border, 14px text. `aria-pressed="true"` turns border and text vermilion.

### Navigation
- Fixed top bar with a fade-to-transparent ground. Logo in Bricolage 600 18px. Chapter buttons are 12px mono, 40px tall, with a 2px bottom border that turns vermilion on `aria-current="step"`. Tools on the right: "Ir a la sala" (solid), theme toggle, flat toggle. A skip link is first in the tab order.

### Scene Label (signature)
- HTML buttons projected over each work in the 3D view: mono 12px, 2px radius, hairline border, vermilion when current. Shown only in the Sala and within 16 units of the camera; hidden on phones.

### The 3D world (darkroom.ts)
- **Palette:** walls `#1a1819` (room) and `#26262a` (gallery) in dark, `#e8e5e0` and `#f7f6f3` by day; floor `#1a1a1d` dark, `#cbbfae` day with a tile-line texture; ceiling `#0d0d0f` / `#f0efec`; clear colour and fog `#0b0b0d` dark (18 to 80), `#f2f1ee` day (30 to 130). Safelight housings are metal `#3a3a40` with a vermilion `#ff4d2e` face (`#f2ebe2` by day) and an additive radial glow sprite at 0.55 opacity (0 by day).
- **Prints:** five paper-white (`#f4f2ee`) prints hung on a wire at x 6.75, spaced 4.8 units, with greyscale image tones from `#e4e4e6` to `#1c1c1f` that darken stage by stage; the last is tagged "recién revelado" in day vermilion. Works use an eight-step grey ramp `#1c1c1f` to `#efeff1` with placeholder text "captura · NN".
- **Lights:** two point lights `#ff3a1c` (2.4 and 2, range 40 and 34) in dark, warm white `#fff2e2` by day (0.9/2.4 and 0.8/2 of that); hemisphere (0.5 dark, 0.95 day) and ambient (0.18 dark, 0.3 day), each times pi; one spotlight per work (`#ffdcc0` dark, white day; angle 0.5, penumbra 0.6, range 18) plus one for the end wall. Spot intensity is 1.3 at rest, 1.8 within 7 units, 2.4 at the current work (times 0.7 by day).
- **r128-compat calibration:** the scene was tuned on three r128. To reproduce it on current three: `ColorManagement.enabled = false`, `renderer.outputColorSpace = LinearSRGBColorSpace`, every light intensity multiplied by pi, and punctual `decay = 0.3`, with intensities matched at a reference distance by `punctual(i, ref, range)`. Do not "fix" these to physical defaults; the look will change. Pixel ratio capped at 1.75.
- **Camera path (`story.u`, 0 to 5):** hero at (1.9, 4.1, 3.9) looking at the tray table; u 0.62 to 1 eases to the first print; u 1 to 2 steps along the drying line, one print per stage; u 2 to 3 turns to the gallery door at z -38; u 3 to 4 walks 70 units down the corridor at height 3 (arrows, scroll or click select a work, then the camera walks and turns to face it from 0.9 off-axis at height 3.3); u 4 to 5 eases to the end wall. Camera smoothing is exponential (rate 3, or 20 with reduced motion).
- **Phone rules (width 760px or less):** FOV `2*atan(tan(0.384)/aspect)` capped at 80°, view offset lifts the image by 20% of height, and the camera always faces the current work in the gallery.
- **Development:** a print fades in at 0.7 per second once the camera is within 0.35 of its index (reverses at twice the speed); with reduced motion prints are instantly developed and camera moves are near-instant.

## Do's and Don'ts

### Do:
- **Do** keep the accent to state and primary action: vermilion `#ff4d2e` in dark, `#c8321a` by day, always via `--acc`.
- **Do** put every color through `light-dark()` custom properties so both lights stay in sync with `data-theme`.
- **Do** give interactive targets at least 44px (36px for chips, 40px for chapter nav), and keep the 2px vermilion focus ring.
- **Do** keep placards on card stock with near-black ink in both lights.
- **Do** keep the r128 calibration (colour management off, linear output, lights times pi, decay 0.3) when adding lights or materials to the scene.
- **Do** honour `prefers-reduced-motion`: transitions off, camera instant, prints pre-developed.
- **Do** keep flat mode complete: any new content must read with the canvas removed.

### Don't:
- **Don't** add neon, glow or grid treatments to the UI layer; the only glow is the in-scene safelight sprite.
- **Don't** add box-shadows to panels, buttons or chips; depth lives in the scene.
- **Don't** use weights above 300 for display or headline type.
- **Don't** set sentences in Chivo Mono or labels in Hanken Grotesk.
- **Don't** invent photography, metrics or testimonials; gallery art is a labelled placeholder until real screenshots exist.
- **Don't** switch the 3D renderer to physical lighting defaults without re-tuning every intensity.

### Not canonized (defects the build carries, not rules)
- The uppercase mono line stacked above each panel heading ("ETAPA 1 DE 5 · EXPONER · 2022", "SALA DE PROYECTOS · 8 OBRAS", "EXP. 2022 → HOY") reads as a kicker pattern. Mono is canonized for counters, technique and placard notes, not as a heading eyebrow for new surfaces.
- The `<Portfolio/>` logo is a binding brand mark (PRODUCT.md): keep it exactly. Its angle-bracket glyphs belong to the logo only; do not reuse them as decoration elsewhere.
- Theme-button label strings ("Luz blanca", "Luz de seguridad") and the 15px/12px/13px mixed small sizes are one-offs, not a defined scale.
