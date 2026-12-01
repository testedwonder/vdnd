# Coding Standards & Testing Practices

## 1. TypeScript & General Style

- Enable `"strict": true` in `tsconfig.json`. Avoid `any`; use explicit types, discriminated unions, and narrow unknowns safely.
- Prefer small, cohesive functions and modules with clear names. Avoid deeply nested conditionals—use early returns.
- Do not leave unused imports, dead variables, `console.log` statements, or commented-out blocks in committed code.
- Keep comments focused on *why* non-obvious invariants or rules exist, not *what* obvious syntax does.

## 2. State Management & Immutability

- Treat world state, asset manifests, and 5e combat state as immutable snapshots updated via pure reducers/actions.
- Never mutate state objects or arrays in place inside reducers or rule functions.
- Pass a seeded or injected `rng: () => number` function into any dice/random helper so combat math and initiative are 100% deterministic in tests.

## 3. Performance & Mobile Resource Discipline

- Avoid allocating new vectors, matrices, or temporary objects inside per-frame render loops.
- Lazy-load non-critical panels (such as Admin world tools and asset inspectors) with `React.lazy` and `<Suspense>`.
- Use `requestAnimationFrame` / render-on-demand patterns cleanly and pause/throttle background work when the tab is hidden (`visibilitychange`).
- Keep textures power-of-two or appropriately sized for mobile GPUs, and set crisp filtering (`NearestFilter`) for Chickxel pixel art assets.

## 4. Testing Requirements

- **Unit tests (Vitest):** Required for all `src/rules/` modules (dice rolls, initiative sorting, attack rolls, saving throws, damage/healing, action economy consumption, condition effects, Free <-> Combat transitions) and state reducers/serialization.
- **Component & integration tests:** Test key user flows (switching Free/Combat mode, advancing turns, placing/removing an entity in Admin mode, switching `lowpoly` vs. `chickxel` variant).
- **Mobile & build verification:** Verify `tsc --noEmit`, linter, unit tests, `vite build`, and mobile viewport checks (`390x844`) pass without warnings/errors.
- Never weaken assertions or skip failing tests just to pass CI; fix the root cause.

## 5. Git & CI Hygiene

- Keep commits/changes scoped to the task.
- Never commit build artifacts (`dist/`) or secrets/local-only machine paths into tracked source files.
- Ensure GitHub Actions workflows build with relative/repo base paths appropriate for GitHub Pages.