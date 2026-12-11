---
version: 1
slug: "src-app-app-html"
primary_target: "src/app/pages/home/home.html"
related_targets: ["src/app/pages/home/darkroom.ts", "src/styles.scss"]
---

Scope: whole portfolio, one scroll story at `/`. Mode: Experience. Build path: code-led, approved Three.js mock (`revelado3d`) ported 1:1.

Audience: tech recruiters from CV/LinkedIn, mobile first. Job: who, what she builds, how to contact, in seconds. Proof: real repos/demos only; no photo, testimonials or metrics invented. Gallery art is placeholder ("captura · NN") until real screenshots exist.

## Direction contract

THESIS: A career told as a photographic development. The darkroom is the start, each career stage is a print that develops when the camera reaches it, and the projects hang as spotlit works in a walkable gallery. Refuses the dev-portfolio default and the AI defaults (neon, glow, grids).

OWN-WORLD: Dark (primary) = darkroom under vermilion safelight: #0b0b0d ground, #f5f5f4 ink, #a1a1a8 silver, accent #ff4d2e. Light = white gallery by day: #ffffff ground, #111113 ink, accent #c8321a. Bricolage Grotesque 300 for display, Hanken Grotesk for reading, Chivo Mono for exposure notes (stages, numbers, technique). Panels: 4px radius, 2px ink top rule that turns vermilion when a stage is developed. Placards are printed card stock (#ededee) in both lights.

STORY: Hero in the darkroom (test strip developing in the stop bath) → Proceso: drying line, five prints EXPONER/REVELAR/REVELAR/FIJAR/HOY → Sobre mí: camera turns to the gallery door → Sala: corridor of 8 works, alternating walls, one spotlight each; scroll/arrows/click walk and turn to face a work; placard shows description, technique, demo and repo → Contacto: end wall "N.º 09 · Próximo revelado: Tu equipo".

FIRST VIEWPORT: Desktop: story panel left, scene framed right via camera view offset. Phone: scene fills the top, panel docked low, image lifted 20% and FOV widened to ~44° across; in the gallery the camera always faces the current work.

FORM: Three.js (current version) with ColorManagement off, linear output, lights ×π and punctual decay 0.3 to reproduce the r128 mock exactly. Signature interaction: prints develop on arrival; spotlights brighten as you stand at a work. Reduced motion: instant camera, prints already developed. "Ver sin 3D" removes canvas and labels.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict and DESIGN.md.
