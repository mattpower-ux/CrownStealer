# High Elf Estate Architecture Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild abandoned High Elf estates as coherent room and corridor scenes derived from the approved references.

**Architecture:** A deterministic scene planner classifies the current estate cell and selects an authored backdrop. The existing raycaster remains responsible for navigable walls and props, while the estate renderer draws the selected room behind those walls and applies a restrained material treatment.

**Tech Stack:** JavaScript ES modules, Canvas 2D, Node test runner, WebP assets.

**Spec:** `docs/superpowers/specs/2026-12-01-high-elf-estate-architecture.md`

## Global Constraints

- Preserve estate maps and gameplay behavior.
- Do not modify unrelated sailing, sewer, APK, or test-output worktree changes.
- Asset selection must be deterministic and offline-cacheable.
- Reject oversized screen-space slabs and disconnected symbolic overlays.

## Review Focus

- Invalid or missing dungeon coordinates fall back to a deterministic room.
- Cellars never select bright windowed rooms.
- Corridor topology selects a corridor scene rather than a grand chamber.
- Undecoded images retain a coherent fallback scene.
- Raycast walls remain the navigation authority in front of the backdrop.

---

### Task 1: Deterministic estate scene planner

**Files:**
- Modify: `public/game/pelagos-estate-render.js`
- Test: `tests/pelagos-estate-render.test.js`

**Interfaces:**
- Produces: `estateRoomArchetype(d): string`, `estateScenePlan(d,w,h): object`

- [ ] Add failing tests for the six above-ground archetypes, cellar isolation, deterministic selection, and corridor topology.
- [ ] Run `node --test tests/pelagos-estate-render.test.js tests/pelagos-estates.test.js` and verify the new assertions fail.
- [ ] Implement topology-aware archetype selection and the new scene-plan contract.
- [ ] Run the targeted tests and verify they pass.

### Task 2: Authored estate room artwork and renderer

**Files:**
- Create: `public/assets/estate-*.webp`
- Modify: `public/game/pelagos-estate-render.js`
- Modify: `tests/pelagos-estate-render.test.js`

**Interfaces:**
- Consumes: `estateScenePlan(d,w,h)` from Task 1.
- Produces: backdrop asset manifest and `drawEstateVault(c,w,h,d)` rendering.

- [ ] Add failing tests for the exact archetype-to-asset manifest and restrained fallback layers.
- [ ] Generate and inspect original room backdrops using the approved concept sheets as style and composition references.
- [ ] Replace the symbolic vault renderer with cover-fit backdrop rendering plus a coherent fallback.
- [ ] Run the targeted tests and verify they pass.

### Task 3: Offline delivery and regression verification

**Files:**
- Modify: `public/sw.js`
- Test: `tests/offline-assets.test.js`

**Interfaces:**
- Consumes: the final backdrop asset paths from Task 2.

- [ ] Add failing offline-cache assertions for every estate backdrop.
- [ ] Add the assets to the service-worker cache and advance the cache generation.
- [ ] Run estate and offline tests, then run the complete test suite.
- [ ] Inspect the developer preview at representative ground, upper, corridor, and cellar positions.

