# Ruined Estate Spatial Coherence Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make movement through all eight ruined estates visually and spatially consistent, with matching new corridor and wall art where needed.

**Architecture:** A deterministic estate layout owns the map, space IDs, and thresholds. The renderer selects art by space and facing, then draws map-anchored walls and props over a room-consistent distant scene. Asset loading invalidates the render cache when images decode.

**Tech Stack:** Browser JavaScript modules, Canvas 2D, WebP assets, Node test runner, service worker, existing GitHub and Render release flow.

**Spec:** `docs/superpowers/specs/2026-12-02-estate-spatial-coherence-design.md`

## Global Constraints

- Keep the eight existing `minor-r1-*` IDs, two-to-five-floor depths, entry `(1,1)`, destination `(13,13)`, chest IDs, rewards, resident IDs, secrets, and saved progress.
- The grand stair hall remains the visual anchor. Match its pale carved stone, arch scale, vines, light, and camera perspective in new art.
- Include every new production asset and module in the offline service worker cache.
- Do not build or change the APK; the project's current instruction reserves that for an explicit user request.
- For game changes, bump the web release and service worker cache, run `node scripts/prepare-site.mjs`, push `HEAD:main`, verify the live Render deployment, and refresh through `/update.html`.

## Review Focus

1. A saved character at a cell whose room classification changes still loads at that cell and can move to both stair anchors. Test in Task 1.
2. One-cell steps and turns inside a space retain its identity; only a marked threshold changes it. Test in Task 2.
3. Rapid movement during cold image loading never reveals gray perspective art or leaves a stale cached frame. Test in Task 4.
4. A chest moved from a central tile retains its ID, opened state, contents, and interaction reach. Test in Task 5.
5. Offline reload reaches the same estate art and space selection as online reload. Test in Task 6.

---

## File structure

- `public/game/pelagos-estates.js`: owns one deterministic layout object per estate floor, containing the existing walkable `map`, `spaces`, and threshold cells; exports `estateLayout(d)` and `estateSpaceAt(d,x,y)` and uses those data to position containers while preserving persistent IDs and loot.
- `public/game/pelagos-estate-render.js`: stable scene selection, coordinated asset registry/loading, room-compliant backdrop and wall materials, estate props.
- `public/game/app.js`: starts estate-floor art preload when the player enters or changes estate floors.
- `public/game/render.js`: estate scene and wall integration, distance/occlusion, and estate minimap markings.
- `public/sw.js`: cache new assets/module and bump cache ID.
- `tests/pelagos-estates.test.js`, `tests/pelagos-estate-render.test.js`, `tests/pelagos-estate-browser.mjs`: focused layout, renderer, and visual regression coverage.

### Task 1: Deterministic room ownership and thresholds

**Files:** Modify `public/game/pelagos-estates.js`; test `tests/pelagos-estates.test.js`.

**Interfaces:** `estateLayout(d) -> {map:number[][], spaces:{id:string,name:string,role:string,cells:{x:number,y:number}[]}[], thresholds:{x:number,y:number,from:string,to:string}[]}`; `estateSpaceAt(d,x,y) -> string|null`. For an invalid estate, `estateLayout` returns an all-wall map and empty collections; `estateSpaceAt` returns `null`. Existing `estateDungeonMap(d)` returns `estateLayout(d).map`.

- [ ] **Step 1: Write failing layout tests.** For every valid estate floor, assert the walkable map is unchanged, each traversable cell has exactly one space, each threshold joins two different adjacent spaces, the layout is deterministic, and all cells remain reachable from `(1,1)` to `(13,13)`. Assert `estateSpaceAt` returns `null` for invalid sites and out-of-range coordinates. Assert saved positions across the current map load at the same coordinates and can reach both anchors.
- [ ] **Step 2: Run `node --test tests/pelagos-estates.test.js` and verify the new tests fail.**
- [ ] **Step 3: Implement `estateLayout` and `estateSpaceAt`.** Retain the existing walkable grid, and assign its overlapping above-ground hall, court, gallery, residence, stair, and corridor regions to exactly one owner each; cellar cells similarly belong to vault, storage, service, or aisle regions. Mark a small number of one-cell arch/door thresholds at ownership changes and draw those arches as architectural features without changing collision. Keep room names stable within a region; estate/floor variation may change decor.
- [ ] **Step 4: Make `estateDungeonMap` return `estateLayout(d).map` and run `node --test tests/pelagos-estates.test.js`; expect PASS.**
- [ ] **Step 5: Commit the layout and tests.**

### Task 2: Stable scene selection

**Files:** Modify `public/game/pelagos-estate-render.js`; test `tests/pelagos-estate-render.test.js`.

**Interfaces:** Consume `estateSpaceAt` and `estateLayout`. Produce `estateScenePlan(d,w,h)` with `spaceId`, `facing`, `archetype`, and `asset`; retain `estateRoomArchetype(d)` for existing callers.

- [ ] **Step 1: Replace the coordinate-hash expectation in the tests.** Assert adjacent cells belonging to one space have the same room archetype, turning changes `facing` but not `spaceId`, and crossing a threshold changes `spaceId` only at that threshold. Assert all eight estates expose major room types and all cellar views remain cellar art.
- [ ] **Step 2: Run `node --test tests/pelagos-estate-render.test.js`; expect FAIL on the one-cell stability assertions.**
- [ ] **Step 3: Implement `estateScenePlan` and `estateRoomArchetype` from layout space and facing.** Use a stable archetype assignment per space and floor. Reserve passage art for actual corridors and transition cells. Never use x/y as a hash into full-room images.
- [ ] **Step 4: Run both estate test files; expect PASS.**
- [ ] **Step 5: Commit the scene selection and tests.**

### Task 3: Matching hallway and wall artwork

**Files:** Add focused WebP files under `public/assets/estate-*.webp`; modify the asset registry in `public/game/pelagos-estate-render.js`; test `tests/pelagos-estate-render.test.js`.

**Interfaces:** Each asset registry entry names its purpose (`corridor-straight`, `corridor-turn`, `room-threshold`, `corridor-return`, `hall-side-wall`, `gallery-side-wall`, `cellar-aisle`, `cellar-threshold`), file path, floor role, and compatible facing/opening. Existing landmark assets remain available.

- [ ] **Step 1: From Task 1's room graph, mark which of the eight proposed view roles are actually visible.** Generate or edit only those images. Establish one camera height, horizon, arch scale, stone palette, and lighting family from the grand stair hall. Review the resulting contact sheet for matching perspective before integration.
- [ ] **Step 2: Add an asset-registry test.** Assert every scene role used by the layout resolves to an existing project asset and every registered file can be read; assert cellar roles never resolve to above-ground artwork.
- [ ] **Step 3: Run `node --test tests/pelagos-estate-render.test.js`; expect FAIL for missing roles/files.**
- [ ] **Step 4: Integrate the approved WebP views in the registry and run the test; expect PASS.**
- [ ] **Step 5: Commit the art, registry, and test.**

### Task 4: Geometric composition and image readiness

**Files:** Modify `public/game/pelagos-estate-render.js`, `public/game/render.js`, and `public/game/app.js`; test `tests/pelagos-estate-render.test.js` and `tests/pelagos-estate-browser.mjs`.

**Interfaces:** Export `preloadEstateFloorArt(d) -> Promise<void>` and use `artLoaded()` on decode. `drawEstateVault` uses the scene plan. The existing raycast and `estateWallPixel` use map walls and compatible stone material rather than arbitrary strips sampled from full-room paintings.

- [ ] **Step 1: Write failing renderer and browser checks.** Check that asset decode invalidates `artRevision`; a cold visit, rapid steps, and turn sequence show no gray grid or unrelated hall; a wall visible on the map occludes the distant scene and remains in view beyond 2.25 units. Record first-person captures at entrance, corridor, threshold, hall side wall, and the supplied Elarion failure positions.
- [ ] **Step 2: Run the focused test and browser review; confirm the cold-load or geometry checks fail before the fix.**
- [ ] **Step 3: Implement preload, decode notification, and room-consistent loading display.** Start `preloadEstateFloorArt` when `app.js` enters or changes an estate floor. Remove the generic perspective fallback from estate frames. Use a stable stone wall treatment and preserve raycast wall depth and occlusion at all visible distances. Select a room view only through a matching map opening; draw near surfaces at the proper perspective and scale.
- [ ] **Step 4: Run focused tests and browser review; inspect the captured forward, side, and reverse views for alignment. Expect PASS and no exposed fallback.**
- [ ] **Step 5: Commit composition, loading, and tests.**

### Task 5: Architectural props and minimap

**Files:** Modify `public/game/pelagos-estates.js` and `public/game/render.js`; test `tests/pelagos-estates.test.js` and `tests/pelagos-estate-browser.mjs`.

**Interfaces:** Consume Task 1's `estateLayout` and thresholds. `estateContainers(s,map,items)` keeps its return shape and persistent IDs, with locations selected from wall-adjacent cells outside thresholds and the grand hall center.

- [ ] **Step 1: Write failing tests.** Assert two-to-five containers per floor, stable IDs/rewards/opened state, reachable cells, no threshold or central-hall placement, and at least one adjacent wall or alcove. In browser review, compare chest image with minimap position and verify floor contact, size, and occlusion. Assert minimap marks only revealed thresholds and outlines the current space.
- [ ] **Step 2: Run estate tests; expect FAIL for placement and minimap checks.**
- [ ] **Step 3: Implement deterministic container placement and world-anchored presentation.** Keep interaction reach and existing IDs. Draw estate-only doorway/space cues from layout on the minimap; retain normal fog of war. Any statue or large prop used by the view is similarly tied to a map cell or wall, with no full-screen flat cutout.
- [ ] **Step 4: Run focused tests and inspect browser captures; expect PASS and grounded props.**
- [ ] **Step 5: Commit props, minimap, and tests.**

### Task 6: Whole-estate verification and web release

**Files:** Modify `public/sw.js`, `package.json`, and output from `scripts/prepare-site.mjs`; extend `tests/pelagos-estate-browser.mjs` if needed.

**Interfaces:** No new public API. Use the project's current GitHub and Render release path.

- [ ] **Step 1: Add all new assets/modules to the offline cache and bump its `embers-v*` ID and the web package version.** Keep `apkVersion` and Android versionCode unchanged.
- [ ] **Step 2: Run `node --test tests/pelagos-estates.test.js tests/pelagos-estate-render.test.js`, then `npm test`; expect PASS.**
- [ ] **Step 3: Walk and turn through the Elarion screenshot positions and sample the ground, upper, and cellar floor roles in all eight estates.** Verify threshold and minimap agreement, resident/chest/stair reach, cold load, reload, and offline revisit. Save representative screenshots.
- [ ] **Step 4: Run `node scripts/prepare-site.mjs`, review the staged diff for only estate and release files, then commit and `git push origin HEAD:main`.**
- [ ] **Step 5: Run `node scripts/verify-deployment.mjs` until the live site reports the new version and assets.** Refresh browser preview through `/update.html` without erasing saves; report the deployed version and any remaining visual limitations.

## Execution handoff

The map/space interface in Task 1 is the dependency for every later task. Task 3's final asset list is determined by the actual views exposed by that layout. Complete the tasks in order; do not start art generation from tile-by-tile guesses.
