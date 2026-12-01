# Abandoned High Elf Estate Architecture

## Goal

Replace the abstract, disconnected estate overlays with coherent abandoned High Elf architecture inspired by the supplied concept sheets.

## Visual canon

- Pale carved stone, slender pointed arches, ribbed vaults, lancet windows, flowing leaf and tree motifs.
- Major rooms are recognizable compositions: grand stair hall, conservatory, sculpture atrium, portrait gallery, library/study, and ruined ballroom.
- Corridors use continuous supported arches, tapestries, paintings, alcoves, and doorways rather than floating ribs or unrelated shapes.
- Decay is architectural: cracked plaster, fallen ornament, debris, vines, moss, broken glazing, and vegetation entering through damaged roofs and windows.
- Cellars remain darker service vaults with casks, storage, damp foundations, and fallen masonry while retaining the same elven design language.
- No oversized screen-space slabs, floating columns, unsupported ornament, or flat symbolic stained-glass patches.

## Runtime design

- Use original authored raster backdrops for major room archetypes.
- Select archetypes deterministically from estate identity, floor, player cell, and local map topology.
- Keep raycast walls in front of backdrops so passages and navigation remain readable.
- Preserve all existing maps, movement, encounters, loot, containers, stairs, secrets, and residents.
- If an image is not yet decoded, render a restrained architectural fallback rather than the old abstract scene.

## Acceptance

- Above-ground estates expose at least six distinct archetypes and cellars expose a separate service-vault archetype.
- Deterministic selection gives the same view the same backdrop and distinguishes corridor-like from chamber-like cells.
- Major backdrops fill the architectural viewport without being stretched into unrelated foreground planes.
- Estate wall material remains pale carved stone above ground and damp foundation stone below.
- Assets are cached for offline play.

