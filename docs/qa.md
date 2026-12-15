# Validation

Live preview: https://monetunes-hero-vansh.vercel.app/

## Completed

- Production TypeScript check and Vite build pass.
- npm installation reports zero known vulnerabilities.
- Desktop (1440px), mobile (390px), and tablet (768px) layouts reviewed in the browser. Tablet headline corrected to remain two lines.
- Tablet document width matches viewport width; no horizontal page overflow detected.
- Local fonts and rendered image assets load successfully; no broken images or browser warnings/errors observed.
- Mobile menu opens and closes; Escape closes it.
- Empty and whitespace-only search input produce an accessible validation message.
- Nonempty input opens the preview handoff dialog and displays the entered artist safely as text.
- Search and demo dialogs expose accessible names; close button and Escape work.
- The hero animation control pauses and resumes both the royalty network and the logo strip.
- Reduced-motion CSS disables automatic movement, hides the animated overlays, and switches the logo strip to a static horizontally scrollable list. OS preference emulation was not exercised manually.
- Final optimized production deployment verified in the browser.

## Lighthouse mobile audit

One automated run against the initial deployed build using Lighthouse's default mobile throttling:

| Category / metric | Result |
| --- | --- |
| Performance | 71 |
| Accessibility | 100 |
| Best practices | 100 |
| SEO | 63 |
| First contentful paint | 1.4 s |
| Largest contentful paint | 1.4 s |
| Cumulative layout shift | 0 |
| Total blocking time | 2,020 ms |

The SEO deduction is the deliberate `noindex` directive on this duplicate trial. The performance run still reports significant blocking time; most of the main-thread time was classified as unattributable/other, but the score should not be presented as fully optimized. These are lab results from one environment, not field Core Web Vitals or a guarantee for every device. Full reports are in the ignored local `qa-reports/` directory.

## Scope and remaining submission steps

- This is the requested hero recreation, not a rebuild of the whole Monetunes site or an implementation of its live royalty APIs.
- The SEO solution is provided as a four-sentence answer; the client's existing app and CloudFront configuration were not changed.
- Loom recording requires Vansh's screen/voice recording; a timed script is supplied.
- Real-device Safari and Firefox checks have not been performed.
