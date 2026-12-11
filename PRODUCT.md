# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: technical recruiters and hiring managers screening software developers. They arrive from a CV, LinkedIn or a job application link, often on mobile first and later on desktop, scanning many candidates in a short time. Their job: decide quickly whether this developer is worth an interview, and find the evidence (projects, stack, contact) without hunting for it.

## Product Purpose

A personal portfolio that tells Martina Tahir's professional story and shows what she builds. Success: a recruiter understands who she is, what she can do and how to reach her within the first visit, and leaves with interest in her trajectory, not just a list of logos.

## Positioning

Not a template portfolio: a developer narrating her own growth (from técnica en Informática to frontend + backend work) with real, inspectable projects (repos and live demos).

## Operating Context

- Visited from CV/LinkedIn links, on phones and desktops.
- Single-page scroll story: darkroom (home), process (career stages), about, project gallery, contact.
- Recruiters may open GitHub repos and demos from project entries.

## Capabilities and Constraints

- Stack: Angular 21 (standalone, zoneless), SCSS, Three.js for the 3D experience. A "Ver sin 3D" flat mode is mandatory and is the WebGL-failure fallback.
- Mobile-first; must work equally well on desktop and mobile.
- Light and dark theme required.
- Site language: Spanish.
- Open: profile content (projects, technologies, specialization, story text) is outdated and will be rewritten after the visual direction is chosen. Do not treat current copy or project list as final.

## Brand Commitments

- Keep the name "Martina Tahir".
- Keep the logo: the `<Portfolio/>` wordmark and the `</>` bracket mark (`src/favicon.svg`). The shape is binding; its current indigo→pink gradient is not.
- Must feel: calm, motivating, interesting.
- Must not look like: a children's app, a corporate dashboard, or a generic AI template.

## Evidence on Hand

- Projects with GitHub repos and several live demos, listed in `src/app/data/portfolio.data.ts` (list is being updated).
- Location: Córdoba, Argentina. Title: técnica en Informática.
- No profile photo, testimonials, employers or metrics on hand. Do not fabricate them.

## Product Principles

1. Evidence over adjectives: every claim points to a project, repo or demo.
2. A recruiter finds who, what and how to contact in seconds, on any screen.
3. The story is the differentiator: show growth over time, not a static skill list.
4. Personality through craft, never through gimmicks that undercut professionalism.

## Accessibility & Inclusion

WCAG 2.2 AA minimum, in both light and dark themes. Respect reduced-motion preferences.
