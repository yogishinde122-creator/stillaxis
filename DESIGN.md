# StillAxis Design Plan (Phase 2)

## Colours
| Token | Value | Use |
|---|---|---|
| Background | `#05070D` | Page and hero base |
| Surface | `#0A1020` | Cards, panels |
| Accent (electric blue) | `#38BDF8` | Primary highlights, links, 3D core glow |
| Accent 2 (indigo) | `#6366F1` | Secondary highlights, rings |
| Text | `#F8FAFC` | Headings and body on dark |
| Muted text | `#94A3B8` | Supporting text |
Status colours stay as today: Available (emerald), In Development (amber), Coming Soon (slate).

## Typography
Inter (already loaded). Headings: extrabold, tight tracking, large scale (hero 4xl to 7xl). Body: 16 to 18 px, relaxed leading. Labels: small caps style, wide tracking.

## Spacing
Sections use 96 to 128 px vertical rhythm. Max content width 1280 px. Generous whitespace, one idea per screen.

## Motion principles
1. Motion explains or guides; it never blocks content.
2. Entrances are short (0.5 to 0.8 s) with ease-out and a small stagger.
3. `prefers-reduced-motion` turns off transform animations and the 3D loop (static visual instead).
4. Heavy effects pause when off-screen and are reduced on touch / low-power devices.
5. No scroll-jacking: normal browser scrolling always works.

## 3D visual language
An energy core (glowing sphere + wireframe shell) with orbiting metallic shapes, a connected node network and drifting particles. It stands for intelligence, connectivity and automation. Built with Three.js (React Three Fiber), lazy-loaded, with a lightweight CSS fallback. No external 3D assets are used.

## Components
- Buttons: pill shape; primary = electric blue to indigo gradient, secondary = outlined on dark.
- Cards: surface colour, thin 10% white border, subtle depth; tilt effect only on pointer devices.
- Overlays (panels, toasts) render at the document body so they are never hidden by the sticky header.

## Rollout
Phase 3 (this branch): 3D hero. The rest of the home page stays as is until approved, then sections move to the dark theme phase by phase.

## Inner pages theme (Phase 7a)
Older pages written in the light palette are mapped to the dark tokens by an exact-class override block at the end of `globals.css` (scoped to `main`). New work should use dark classes directly. Contact details now come from `siteConfig.contact`.

## 3D backdrop on every page
`PageBackdrop` (mounted in `layout.tsx`) renders one lazy-loaded Three.js canvas behind inner pages. The shape changes per section (about: orbit knot, services: network, projects: screens, contact: rings, others: lattice). Skipped on `/`, `/demo/*`, `/admin/*`. Off for reduced motion / no WebGL; fewer particles and dimmer on phones; paused while the tab is hidden.
