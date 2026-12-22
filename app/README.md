# Mohla Card Concept

Design concept for a three-tier card from Mohla, an invented brand. It does not represent any real company or product. The scroll starts on Freedom. All card terms are fictional. Buttons navigate within the experience. There is no application form or financial service.

## Run locally

Use Node.js 22.12+ or 24 with npm. In this folder run

    npm ci
    npm run dev

Open the local address printed by Vite. For a production build and local preview run

    npm run build
    npm run preview

Serve the built dist folder over HTTP. To rebuild the single shareable page at ../docs/index.html, run `npm run share`. Fonts and landscape load locally. No API keys or external services are required.

## Controls and customization

Scroll down or swipe up. Cards opens Everyday, 140 Days opens Freedom, and Get a card goes to the landscape. Select a card in the collection footer to jump directly. Use the Mohla logo in the header or footer to return to the start. Escape dismisses the information tip.

- src/data.ts contains the collection copy, figures and navigation positions.
- src/stage.ts maps scroll progress from 0 to 10 to the camera, typography, 18-card stream and portals.
- src/render.ts draws the bevelled cards with Three.js, GLSL materials and a stencil cutout. Add ?flat to the URL to test the CSS fallback.
- src/art.ts paints the wordmark, chip, details and final outline on canvas.
- src/style.css controls responsive layout and motion. Reduced motion follows the operating system and switches between static scenes.
- public/dubai-sunset.png is the Dubai skyline across desert dunes. Replace with a 16:10 image to change it. Instrument Sans is bundled using Fontsource under the SIL Open Font License.

Controls stay within the viewport, with dedicated responsive layouts for phones.
