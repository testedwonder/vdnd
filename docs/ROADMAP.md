# Roadmap: Retro 5e Tabletop & Worldbuilder (GitHub Pages)

An open-source, zero-backend tabletop web app for a D&D party hosted on GitHub Pages. Built with npm-available packages to stay lightweight on mobile browsers, support admin world-placement and local-agent low-poly asset creation, swap models for pixel-art / Chickxel-derived assets, and provide BG3-inspired Free Mode and Combat Mode over a core 5e rules engine.

## Architectural Principles

- **Mobile-first resource budget:** Keep bundle size lean, use code splitting (`React.lazy`), cap draw calls/poly counts, use compressed textures (`.glb` / `.ktx2` / crisp pixel PNGs with nearest-neighbor sampling), and avoid heavy physics or post-processing stacks on low-end mobile GPUs.
- **Static hosting on GitHub Pages:** Pure client-side static build (`dist/`) with a relative or repository `base` path in Vite and SPA fallback (`404.html` or hash/path routing). State persists via versioned JSON snapshots (export/import, URL/hash or repo-committed campaign data) with no live server required.
- **Separation of rules, rendering, and authoring:** Keep 5e mechanics and Free/Combat turn state in pure TypeScript modules (`src/rules/`) completely independent of rendering and DOM.
- **Asset swap pipeline (Low-Poly -> Chickxel Retro):** Every world prop/creature is referenced by a stable `assetId` in a manifest (`public/assets/manifest.json`). An admin can place low-poly placeholders immediately and hot-swap `assetId` variants (`lowpoly` vs. `chickxel` pixel-art sprites/sheets/models) without changing scene placement data.

---

## Phase 1: Project Foundation, Mobile Budget & GitHub Pages CI

- [ ] Scaffold TypeScript + Vite + React project with strict `tsconfig.json`, ESLint, and Prettier.
- [ ] Configure Vitest (unit/rules tests) and Playwright (smoke/mobile viewport tests).
- [ ] Configure `vite.config.ts` base path for GitHub Pages and add `public/404.html` SPA fallback.
- [ ] Add GitHub Actions workflow (`.github/workflows/deploy.yml`) to run lint, unit tests, production build, and deploy `dist/` to GitHub Pages.
- [ ] Define core TypeScript domain models (`src/types/world.ts`, `src/types/combat5e.ts`, `src/types/assets.ts`).

## Phase 2: Lightweight World Canvas & Admin Placement

- [ ] Build lightweight rendering layer via npm (`three` + `@react-three/fiber` or lightweight 2.5D/isometric canvas fallback if mobile WebGL is constrained) with mobile quality presets (`low` / `medium` / `high`) and `dpr` clamping (`[1, 1.5]`).
- [ ] Implement grid/snapping world coordinates, camera pan/zoom/orbit (touch-friendly for mobile players), and layer visibility.
- [ ] Build **Admin Mode** (protected by a local/session DM toggle—noting static GitHub Pages cannot enforce server-side auth, so treat DM mode as an authoring convenience):
  - Place, move, rotate, scale, and delete entities/props on the map.
  - Undo/redo stack for placement edits.
  - Export/import campaign JSON snapshots so the DM can commit world updates to the repo.

## Phase 3: Local Agent Low-Poly Pipeline & Chickxel Retro Swap

- [ ] Document and scaffold a local-machine agent workflow (`tools/local-agent/`) that generates low-poly `.glb` models (target low triangle counts and single small texture/vertex colors) and registers them in `public/assets/manifest.json`.
- [ ] Support **Chickxel** (`https://chickxel.com/`) retro asset integration: export/import pixel art / sprite sheets / modified assets alongside each `assetId`.
- [ ] Build an **Asset Variant Switcher** in Admin & World settings:
  - Toggle individual items or whole scenes between `lowpoly` and `chickxel` retro variants.
  - Ensure pixel art textures render crisp (`THREE.NearestFilter` / `image-rendering: pixelated`) with proper pivot/grounding alignment.

## Phase 4: BG3-Inspired Free Mode & Combat Mode (Base 5e)

- [ ] **Free Mode:**
  - Real-time party exploration, free movement within movement speed/pacing indicators, interactive world objects/triggers, and quick short/long rest or HP/spell-slot adjustments.
  - Seamless transition trigger into Combat Mode (e.g., selecting hostile/engaged tokens or DM toggle).
- [ ] **Combat Mode (BG3-style tactical flow on base 5e):**
  - Initiative roll & turn-order tracker (ties broken deterministically or by DEX score).
  - Per-turn action economy: **Action**, **Bonus Action**, **Movement** (grid/feet remaining), and **Reaction** tracking.
  - Core 5e mechanics: ability modifiers, proficiency bonus, Armor Class (AC), Hit Points, temp HP, advantage/disadvantage, saving throws, basic melee/ranged attacks, common conditions (e.g., Prone, Frightened, Stunned, Concentration), and end-turn / round advancement.
  - Clear visual feedback for movement reach, target range, and active turn banner.

## Phase 5: Mobile Polish, Testing Hardening & Open-Source Release

- [ ] Audit mobile UX (375px–430px viewports): thumb-reachable controls, collapsible HUD panels, no accidental scroll/zoom conflicts on canvas drag.
- [ ] Measure bundle size and runtime memory/FPS on throttled CPU/GPU profiles; lazy-load Admin & Heavy 3D/Asset tools so player view loads fast.
- [ ] Write `README.md` with setup, local-agent & Chickxel workflow, GitHub Pages deployment steps, and `LICENSE` (e.g., MIT).