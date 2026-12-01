# AI Coding Agent Instructions

Follow this guide whenever implementing features, fixing bugs, or refactoring in this repository.

## 1. Source of Truth & Scope

- Read `ROADMAP.md` and `CODING_STANDARDS.md` before starting work.
- Stay focused on the active phase and task. Do not introduce paid services, external backends, databases, or non-npm proprietary SDKs.
- Keep everything compatible with static hosting on GitHub Pages and lightweight execution on mobile devices.

## 2. Architecture Boundaries

Keep dependencies flowing inward toward pure domain logic:

```text
UI / Canvas Components (src/components/, src/scene/)
        │
        ▼
State & Orchestration (src/state/, src/hooks/)
        │
        ▼
Pure Rules & Asset Schema (src/rules/, src/types/)