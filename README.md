# Monetunes hero recreation

A responsive recreation of [Monetunes' homepage hero](https://www.monetunes.com/) by Vansh Mehta. Built with React, TypeScript, Vite, Tailwind CSS, and CSS animations.

## Run locally

Requires Node.js 22.12+ (built with Node.js 24).

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:5175. For a production build:

```sh
npm run build
npm run preview
```

## Implementation

- `src/components/Header.tsx`: responsive navigation, native disclosure dropdown, mobile menu, Escape handling, and outside-click dismissal.
- `src/components/Hero.tsx`: headline, introductory motion, labeled search form, validation, and CTA layout.
- `src/components/RoyaltyNetwork.tsx`: responsive SVG network with local society artwork and animated royalty flow.
- `src/components/SocietyStrip.tsx`: society-logo marquee with pause/play control and a scrollable static reduced-motion fallback.
- `src/App.tsx`: page composition and native modal dialog for the demo's outbound handoff.
- `src/styles.css`: local fonts, brand tokens, interaction styling, and CSS animations.

Tailwind handles layout, spacing, type, breakpoints, and states. CSS is reserved for fonts, shared tokens, and animations. React state is limited to UI actions; animation frames do not trigger React renders.

## Design choices

The reference's black/red palette, Inter typography, original copy, split hero, compact navigation, and society-logo strip are preserved. On phones, the network graphic is hidden to prioritize the search CTA, matching the reference. The page intentionally stays dark in both OS themes to match the existing brand.

Design settings: variance 4/10, motion 4/10, density 3/10. The task is a faithful recreation, rather than a visual redesign. The brand's existing font, colors, geometry, top spacing, copy length, and duplicated header/hero CTA take precedence over generic landing-page defaults.

CSS animations introduce the content in reading order. Staggered pulses follow the SVG rails toward the Monetunes logo, where the border briefly lights up as they arrive. The pause button stops both the network and the society marquee, and the marquee also pauses on hover. All automatic motion honors `prefers-reduced-motion`. The logo files have optimized WebP variants; the originals are retained for provenance. `node scripts/optimize-assets.mjs` regenerates the variants.

## Demo boundaries

This is a frontend hero trial. It does not query Spotify, estimate royalties, collect leads, or call Monetunes' private APIs. Submitting a nonempty artist opens an explicit preview dialog with a link to the official calculator; blank input produces an accessible error. The demo CTA similarly hands off to Monetunes' official website. Navigation links point to the existing official pages.

The native modal handles focus containment, Escape, and focus restoration. The mobile navigation is a nonmodal disclosure: Tab follows document order, Escape returns focus to the toggle, and the panel closes when focus moves outside.

The preview is marked `noindex, nofollow` in HTML and host response headers to avoid competing with the original site. Its metadata identifies it as a recreation.

## Deploy

Vercel: import this directory as a Vite project; build `npm run build`, output `dist`. `vercel.json` is included.

Netlify: import the repository; `netlify.toml` supplies the build and publish settings. No environment variables or backend services are required.

## Assets

Monetunes and society logos are original reference assets, saved locally for this client-requested trial. Original URLs are recorded in `docs/asset-sources.json`. Brand artwork remains the property of its respective owners. Inter is licensed under the SIL Open Font License; see `public/brand/INTER-LICENSE.txt`.

## Submission materials

- `docs/seo-answer.md`: four-sentence response to the Vite SEO question.
- `docs/loom-walkthrough.md`: a walkthrough script under three minutes.
- `docs/qa.md`: validation results and remaining limitations.
