# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lenis smooth scroll, OGL (WebGL2). Static frontend-only reference (`buildPath`: code-first for faithful reconstruction against live capture).

## Users

- **Primary user:** Frontend & Design Engineers exploring or building their own personal/product site on top of the exact interaction grammar, typography, motion choreography, and visual language recovered from `www.contentarchitecture.dev`.
- **Evaluator / Visitor Mode:** Prospective engineers browsing the landing narrative from the 3D Hero spiral dive-in, through the `~40h` cost breakdown and `001`–`010` architecture features over the interactive WebGL glyph field, to the 12-project ASCII-reveal Showcase, Testimonials, and Pricing ticket.

## Product Purpose

An exact, self-contained frontend reference reconstruction of `www.contentarchitecture.dev`'s core product presentation flow:
1. Hero (`mainHeroSection`) with rotating WebGL2 typographic spiral, `"Watch reel"` video preview + modal dialog, and scroll-driven `"dive-in"` takeover into Section 2.
2. Time & Cost Breakdown (`estimateSection`) with vertical `~40` odometer and scroll-synchronized ASCII receipt printout + scanner sweep bar.
3. Architecture Features (`benefitsSection`, `001`–`010`) with staggered editorial rhythm over a mouse- and click-reactive WebGL2 ASCII glyph sphere (`glyphField`).
4. Production Showcase (`showcaseSection`) with a 12-project 2-column grid, progressive ASCII-art-to-screenshot hover transitions, spring-tracked floating Credits/Awards card, and an interactive WebGL2 backdrop + Testimonial carousel (`01 / 03`).
5. Pricing (`pricingSection`) with perforated ticket notches, crossed-out `€549` / `SAVE €250` / animated `€299`, numbered edition highlights (`01`–`05`), and animated `Next.js` / `Astro` spring pill toggle.
6. Persistent HUD chrome (`SiteNav` pill + marquee banner, top-right dual-canvas live `Minimap`, bottom-right `Learn more +` `Drawer`, and jagged `GlyphSeam` transitions).

## Capabilities and Constraints

- **Pure Frontend Scope:** Deliberately excludes the IDE/Repo Explorer (`#the-repo`), subpages (`/blog`, `/roadmap`, `/legal/privacy-policy`, `/legal/terms-of-service`, `/checkout`), FAQ/Footer forms, and any external backend runtime calls (Sanity CMS API, Stripe checkout, Umami analytics, live API endpoints).
- **Local Data & Assets:** All structured content, precomputed showcase ASCII cell grids, WebGL brightness maps, fonts (`Geist` & `Geist Mono`), images, and reel video/posters are bundled locally in `src/` and `public/` so the reference runs completely standalone offline.
- **Reduced Motion & Accessibility:** Honors `prefers-reduced-motion` across Lenis, Motion, WebGL animations, CSS dive-track scroll choreography, and keyboard focus outlines.

## Evidence on Hand

- Live browser captures (`ev_61c3fad0`, `ev_44ace5f9`), compiled CSS tokens/utilities, WebGL2 shaders (`STAGES.spiral`, `STAGES.glyphField`), RSC flight payloads (`self.__next_f`), and 11 reference PDFs + screen recording `.mov` supplied in the workspace.
- No fabricated metrics, quotes, or projects: all copy, credits, awards, testimonials, and pricing details match the observed source data (note: workspace PDFs showed German Chrome-translated screenshots; the implementation preserves the original English copy cleanly separated in `src/content/site-data.ts`).

## Product Principles

1. **Exact Motion Fidelity:** Scroll choreography (`.dive-track`, receipt printhead scan, jagged `GlyphSeam`, `Minimap` sweep) and pointer interactions (`SpiralScene` hover/charge/release, `GlyphField` ripples, `Showcase` spring credits, `Odometer` glyph rolls) must feel crisp and responsive at 60fps.
2. **Modular Frontend Architecture:** Clean separation between reusable UI/animation primitives, WebGL2 rendering engines, section components, and declarative data modules so the codebase can be adapted effortlessly into a custom site.
3. **Standalone Reliability:** Zero runtime dependency on third-party CDNs or live APIs; graceful fallbacks for reduced-motion users and environments without OffscreenCanvas workers.
