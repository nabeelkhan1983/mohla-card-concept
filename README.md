# Make Time Yours: the Mohla card concept

**Independent design study. Mohla is an invented brand: it is not a real company or product. All cards, figures and terms are fictional, and nothing here can be applied for or bought.**

![Card outline over a Dubai sunset with the headline Make Time Yours](docs/preview.jpg)

**Live page:** https://nabeelkhan1983.github.io/mohla-card-concept/

"What if paying later came with a card?" A one-page, scroll-driven story that introduces three imagined, interest-free tiers: Everyday, Freedom and Infinite.

## What it demonstrates

- **Scroll-driven motion:** one scroll value drives the type, card poses, panel reveals and an 18-card stream (`app/src/stage.ts`).
- **Real-time 3D:** bevelled cards in Three.js with custom GLSL materials and a stencil cut-out (`app/src/render.ts`).
- **Canvas artwork:** the card faces are painted on canvas from a single SVG wordmark (`app/src/art.ts`).
- **Resilience:** phone and tablet layouts, a reduced-motion mode, and a CSS fallback when WebGL is missing.
- **One-file delivery:** `npm run share` folds the whole experience into `docs/index.html`.

Built with React, TypeScript, Three.js and Vite.

## Run it

Node.js 22.12+ or 24.

    cd app
    npm ci
    npm run dev

## License

Released under the [MIT License](LICENSE): use it, change it and make it your own, keeping the copyright notice.

Instrument Sans is not covered by it and stays under the SIL Open Font License.
