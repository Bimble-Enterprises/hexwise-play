# Faction Base structures

Cyber Samurai, Steampunk and Monsters have independent workstation and defense tiers in their `v1/` folders. Vanguard continues to use its existing `v3/` set.

Each faction has Hall, Barracks, Forge, Annex, keep, gatehouse, front walls and rear walls at tiers I, II and III. Workstation tiers can be mixed or left unbuilt. The existing career rules select the keep, gatehouse and wall tier. Spawn tier art remains in `../spawn-tiers/v3/`.

Every normal and fog layer uses the same 1254 square canvas and Vanguard frame: width 6.08, height 7.7287, anchor [0.5, 0.5711]. Draw the manifest's layers at one rectangle, in its draw order. The `board/` copies are half size. P2 changes blue roofs and heraldry to red with identical alpha; the game mirrors the complete P2 assembly. Shadows follow the existing 2x width and 1.5x height convention.

The painted courtyard is reused from Vanguard. Generated buildings and perimeter defenses use each faction's existing detailed castle as their style reference. The front shops sit 30 canvas pixels higher than Vanguard's sockets so the new parapets leave their doors visible. Labels and zoom targets retain the shared layout.

Built-in ImageGen produced the six transparent source atlases in each faction's `sources/` folder. `faction-hq-prompts.json` records the exact prompts and mode. The atlas columns are tiers I, II and III. Station rows are Hall, Barracks, Forge, Annex; defense rows are keep, gatehouse, rear walls, front walls. The build registers each cell, exports player/fog/shadow variants, and writes source hashes and registration rectangles into each manifest.

```sh
python3 scripts/build-faction-hq-art.py
python3 scripts/build-faction-hq-art.py --check
npm run check
```

The art checks verify all 888 exports, tier differences, source hashes, alpha preservation, clear spawn hexes and workstation HP regions, and open gate passages. UI tests verify faction-specific build selection, mixed and unbuilt states, both seats, Survival enemy tiers, and the existing simplified Base option. Visual approval remains Ryan's decision.
