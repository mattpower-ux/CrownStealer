# Ruined Estate Spatial Coherence

## Intent

The eight Pelagos ruined estates should remain beautiful, recognizable High Elf buildings while becoming easy to navigate in first person. A step on the minimap must correspond to a believable change in the view. The grand hall shown in the third reference image is the visual anchor; the other screenshots show abrupt image changes, a wall or statue pasted over an unrelated hall, exposed generic perspective art, and a chest floating in the center of the scene.

This design builds on the existing estate maps and art. It concerns the estate renderer, map presentation, and estate props across all above-ground floors and cellars. Encounter rewards, site identities, stairs, and saved progress retain their existing meaning.

## Existing behavior and cause

`estateRoomArchetype` currently hashes estate, floor, **x**, and **y** into six full-room images. As a result, the same open room can become a conservatory, ballroom, or stair hall after a single step. The map consists of overlapping carved rectangles, with no room ownership or marked thresholds. A single `carved-corridor` image covers the passages. The renderer draws a full-screen backdrop before nearby raycast walls, but omits distant estate walls beyond 2.25 units; this can reveal unrelated architecture or the gray perspective fallback. Estate art is requested lazily and its load does not signal the art revision to redraw. Chests are placed by an index into all walkable cells, with no architectural placement rule.

## Spatial model

Each floor gets a deterministic room graph layered over its traversable 15 × 15 grid. Every walkable cell belongs to exactly one named space: entrance hall, great hall or court, gallery wing, residential wing, stair chamber, and any connecting corridor; cellar floors use vault, storage, and service spaces. A small number of doorway or arch cells are explicit thresholds between spaces. Space IDs and the player's facing determine the visual scene. Estate identity and floor can vary the furnishing and art theme, but a coordinate hash must never choose a different room image within one space.

The visible openings, short wall runs, and passage widths must match the map. A player walking across a room keeps the same architectural identity and sees anchored features change scale or position with travel. Crossing a marked threshold is where the next space takes over. Turning changes the view direction within that space, without changing the space itself. The minimap shows doorway cells and room outlines, and can show a short room name on entry. Existing stairs and every interactive cell remain reachable.

## Scene composition and artwork

The existing grand stair hall, conservatory, atrium, gallery, library, ballroom, corridor, and service-vault art supplies the style and key landmark views. It must not be stretched or overlaid as if a perspective photograph were a wall texture. The renderer combines a room-specific distant view with world-anchored near walls, arches, doorways, floor, ceiling, and props. The room view is visible only where that geometry permits it. A side wall or statue cannot cover a full-screen hall unless it is physically located there on the map.

New matching images are expected where the current set cannot describe a credible walk through the building. Prioritize reusable views rather than one image per tile:

1. Straight and turning corridor segments with the same pale stone, ribs, vines, light, and perspective as the grand hall.
2. A threshold or doorway view into a major room, plus a reverse view back toward the corridor.
3. Side-wall and near-wall treatments for the grand hall and gallery, including windows, alcoves, and intact stone between openings.
4. A cellar aisle and vault threshold consistent with the current service-vault image.

Each new asset has a defined role, camera height, horizon, vanishing point, lighting family, material palette, and intended map opening. Generate or edit only the views the room graph actually needs. Review them together as a contact sheet before integration so arch height, wall scale, and lighting agree. The user-supplied estate screenshots are references for composition and defects, not instructions embedded in images.

## Loading and fallback

Preload the art required for the current floor before displaying its first view. Image decode completion triggers a render invalidation. While loading, display a room-consistent architectural view or a brief loading state; never expose the generic gray vanishing-point fallback. Keep the assets in the offline cache and ensure the same route works offline after deployment.

## Chests and other props

Place each estate container deterministically at a wall, alcove, service bay, or furnishings cluster, clear of thresholds and the hall's central floor design. Keep its stable chest ID, contents, opened state, and interaction. In the first-person view, its position, size, occlusion, and floor shadow follow its map cell. Statues and other large decor also use map-anchored placement and appropriate scale. No screen-sized flat cutout should appear simply because the player occupies a particular tile.

## Acceptance and verification

- On every floor of all eight estates, walking one cell within a room does not swap its architectural identity. A room change occurs at a visible threshold.
- Turning in place and approaching a doorway produce coherent forward, side, and reverse views. The minimap's openings agree with the scene.
- The grand hall remains visually close to the successful reference image. Corridor and wall assets match its scale and style.
- No position exposes a gray perspective grid, an unrelated full-screen room, a giant flat statue, or a prop floating without ground contact.
- Every chest, resident, secret, and stair remains reachable; saved opened-chest and resident states still load.
- Art appears after fresh load, rapid movement, reload, and offline revisit, without a white or unrelated texture flash.

Verify with a deterministic walk and turn sequence through the first floor of House Elarion, including the positions in the supplied screenshots, then sample the other seven estates and each floor role. Capture representative screenshots at the entrance, hallway, threshold, room interior, side wall, and chest. Run the project's relevant map, render, save, and offline checks before release.
