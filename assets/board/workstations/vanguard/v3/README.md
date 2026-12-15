# Vanguard HQ production layers, painted revision 3

This revision follows Ryan's approved chunky, cohesive assembly direction from 2026-11-16. It replaces the visually rejected v2 assembly. The broad keep, substantial workstations, planted borders, detailed courtyard and dimensional stone perimeter are the art reference. Newly authored tier variants are supplied for review and integration.

## Files for Claude

Use `manifest.json` and `example.html` in this folder. Do not combine these parts with v2's procedural walls or bare paving plate.

- Four workstations at tiers I, II and III: Barracks, Forge, general-purpose gate annex and Hall.
- Broad main keep and entrance gatehouse at tiers I, II and III.
- Painted rear and foreground wall layers at each overall tier.
- One painted terrain layer, identical across every build state. It retains mossy irregular paving, the sun medallion, planted borders, small trees, flowers, fences and entry stairs when workstations are absent.
- 148 transparent WebPs: P1/P2 normal/fog for all 25 registered layers, plus P1/P2 shadows for 24 elevated layers.
- Twenty-two full-resolution production PNG sources, plus the approved assembly reference in `sources/`. New prompts are in `PROMPTS.json`. The three gatehouse sources retain the previous approved gate progression; their prompts are in `../v2/PROMPTS.json`.
- `assembled-tier-*.webp` and `board-tier-*.webp` are review composites generated from these exact exported layers.
- Captain medals remain in `public/assets/menu/captain/medals/`, with six transparent pieces and registered seated-Captain overlays. This revision does not change them.

The files are saved locally in the shared repo. They have not been committed or pushed, and application integration is not included in this export.

## Composition contract

Normal and fog assets all use the same **1254 × 1254** canvas. Frame width is **6.08 hex radii**, height **7.7287 radii**, anchor **[0.5, 0.5711]**. Place every layer at one identical rectangle. Never trim or independently center the exported layers.

```js
const w = hexRadius * manifest.boardFrame.width;
const h = hexRadius * manifest.boardFrame.height;
const x = baseX - w * manifest.canvasAnchor[0];
const y = baseY - h * manifest.canvasAnchor[1];
for (const role of manifest.drawOrder) {
  const tier = role in stationTiers ? stationTiers[role] : overallTier;
  if (role in stationTiers && tier === 0) continue;
  const key = role === 'ground' ? role : `${role}-${tier}`;
  const file = manifest.layers[key].files[owner][fogged ? 'fog' : 'normal'];
  drawLoadedImage(file, x, y, w, h);
}
// Keep gameplay units and live HP/damage overlays above all scenery.
```

Order: terrain, rear walls, Hall, Barracks, keep, Forge, gate annex, foreground walls, entrance gatehouse. Painted wall masks are authored against the actual source masonry. The foreground walls overlap the front buildings; their fire openings and roofs remain visible. Contact shading travels with each removable building, leaving no building-shaped dark patch in an unbuilt socket.

The keep remains broad at every tier. Tier I uses plain corner posts, tier II adds roofed turrets, and tier III gains the central roof pavilion. Barracks grows along the rear wall and then gains a loft. Hall gains a clerestory and a stout roof pavilion. Forge retains its blue hood and fire arch while adding vents and structural reinforcement. The generic annex gains a dormer and then an upper pavilion. Working names and unlock decisions are unchanged.

`overallTier` selects keep, perimeter defenses and gatehouse. Station tiers are independent inputs. The example deliberately exposes mixed states and unbuilt slots; game logic decides the permitted combinations. This export does not implement career points or tier gating.

P2 uses red roofs/heraldry on the same canonical frame. Do not mirror parts individually or combine with the differently framed legacy castle sprite. Shadow files follow the existing renderer convention: **2508 × 1881**, same top-left, rendered at **2× normal width and 1.5× normal height** beneath the scenery stack. The terrain has no separate shadow. Normal scenery is undamaged art; retain the game's live HP and damage presentation above it.

## Build and verification

```sh
python3 scripts/build-workstation-art.py --preview
python3 scripts/build-workstation-art.py
python3 scripts/preview-workstation-art.py
python3 scripts/test-workstation-art.py
npm run check -- --maxWorkers=2
```

`--preview` renders layer assemblies to `output/hq-v3-review/` without writing runtime WebPs. The full build validates every layer before export. The authoring manifest is `scripts/workstation-placements.json`, with explicit source rectangles, source pivots, sizes and target contacts. Rebuild from the included sources; the ignored concept folders are not dependencies.

Checks cover source and authoring checksums, exported RGBA fingerprints, complete image variants, exact team/fog alpha preservation, the actual live Vanguard frame, both seats' current crossing spawn hexes, the reserved workstation HP region, open gate passages, foreground overlap, painted wall split fidelity and preservation of the courtyard medallion. Checking every station state against the same forbidden mask proves exclusion for all 256 combinations including unbuilt slots. These are checks for the current frame/layout, not certification of future maps or camera changes.

The terrain layer and all its pixels are common across tiers. Painted wall silhouettes intentionally grow above it. Generation may change individual stone details between defense tiers; wall and building sources are registered on the common canvas, rather than promising pixel-identical masonry across upgrades. Visual acceptance still belongs to Ryan; technical checks do not replace it.

## Art method

Built-in ImageGen authored the painted terrain, wall and building sources from the approved assembly. Pillow performs registration, masking, contact shading, compositing and lossless WebP export. The existing board-art helpers supply selective team recoloring and projected shadow generation without being modified. This revision removes the procedural wall planes and repeated tile texture from the production builder.
