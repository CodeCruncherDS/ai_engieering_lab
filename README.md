# AI Engineering Lab v0.3
Static, dependency-free educational website. Run `python3 -m http.server 8000` and visit localhost:8000. Run `npm test` for automated smoke tests. Deploy on Vercel using Other preset, no build command, output directory `.`.

Includes 10 domains, 212 section explanations, 631 concept entries, 13 foundation sections, 30 labs with shared animated SVG renderer and 10 illustrative production scenarios. Animation is generic pipeline playback, not specialized physical simulation or true 3D. Individual comprehensive concept lessons, hundreds of specialized labs, advanced 3D and browser validation remain outstanding. Case studies are hypothetical, not verified real deployments. No paid API or backend required.

## Module architecture
Domain curriculum, lessons, labs and case studies live in `module/<domain>/`. Shared animation, styles and simulation helpers live in `module/common/`. `config/module-registry.js` aggregates modules for `app/index.js`. Run `npm test`; serve the root with a static HTTP server. Vercel remains static. Existing hash URLs are preserved. This migration does not complete remaining lessons or specialized animations.

## Lesson routes
Each domain has `lessons/<topic>-<ordinal>/content.js` and a lesson index. Dedicated pages use `#<domain>/lesson/<id>`. Existing explanations are migrated without claiming concept-level completeness. Shared SVG primitives are in `module/common/animation/primitives/`. Specialized lesson animations remain pending.
