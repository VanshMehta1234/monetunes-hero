# Loom walkthrough (about 2 minutes 30 seconds)

Record your screen and voice. Open the deployed site and the source files before starting. Use this as a guide in your own words, and only claim checks that are recorded in `qa.md`.

## 0:00-0:35: show the site

"Hi Antonio, this is my recreation of the Monetunes homepage hero. I kept your existing visual identity: the dark background, red accent, Inter typography, original copy, and society network. Here's the desktop layout, then tablet and mobile. On mobile, the layout stacks and the network is hidden, matching your current site and keeping the search action prominent."

Show the desktop, tablet, and mobile layouts. Open and close the mobile menu.

## 0:35-1:15: show the components

Open `src/components/Hero.tsx`, then briefly show the other component filenames.

"I used React and TypeScript with Vite and Tailwind. The header, hero, royalty network, and society strip are separate components. Tailwind controls the grid, typography, spacing, and responsive breakpoints. The fonts and logos are local, so the hero doesn't depend on external asset requests. The search has a proper label and a clear validation state. This is a frontend trial, so it hands off to your official calculator instead of generating pretend royalty results."

## 1:15-1:50: explain motion and accessibility

Show the hero animation styles and the reduced-motion block in `src/styles.css`.

"CSS gives the copy a short staggered entrance. In the network, small red particles illustrate royalties flowing toward Monetunes, and the society strip moves slowly. Users can pause the strip, and reduced-motion preferences disable automatic movement. The menu supports keyboard navigation and Escape, and the native dialog provides focus containment and restores focus when closed."

## 1:50-2:20: explain the SEO approach

Open `docs/seo-answer.md`.

"For the existing Vite site's metadata issue, I'd keep the React app and prerender its public routes. Each route would get its own title, description, canonical, and social tags in the initial HTML. Contentful publishing would trigger a rebuild. I'd then verify direct URL loads and raw HTML through CloudFront, because client-side tag changes alone aren't sufficient for reliable social previews."

## 2:20-2:30: close

"The README includes the setup, implementation choices, demo boundaries, and deployment instructions. Thanks for taking a look."
