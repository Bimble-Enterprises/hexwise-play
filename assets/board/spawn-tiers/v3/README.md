# Spawn structures: height and mass progression

This revision fixes Ryan's report that tier 2 looked like a downgrade. Four tier 2 structures were repainted with built-in ImageGen. Tier 1 and tier 3 identities are retained from the earlier set. Exact prompts are in `PROMPTS.json`; `CYBER-CORRECTION.json` and `BULK-CORRECTIONS.json` contain the final corrective prompts for those factions.

The earlier export fitted every sprite separately into a square. That made broad structures shorter. This export uses uniform image scaling, a common baseline, and larger shared canvases. Each successive tier has at least approximately 20 percent more visible height and 25 percent more opaque area. Final dimensions and source registration are recorded in `manifest.json`. Those checks support the visual comparison; they do not replace Ryan's judgment.

## Integration contract

- Normal and fog sprites: 768 by 768. Shadows: 1536 by 1152.
- All normal and fog files use one common frame: scale `2.9` and anchor `[0.5, 0.8679166666666667]`, as recorded in the manifest.
- Tier 1 is the existing 384-pixel artwork, unchanged, padded at `[192, 344]`. Doubling the old frame scale of `1.45` preserves its existing rendered size and position exactly. Both original team versions are retained.
- Tiers 2 and 3 use that same frame, with progressively taller artwork and more visible mass. Never independently fit the images to a square or crop away their registered margins.
- There are 72 runtime WebPs: three tiers, four factions, two owners, normal/fog/shadow. The `tier-1-source` files are retained inputs rather than runtime variants.
- Recoloring, fog tint and projected shadows use the existing `scripts/build-board-art.py` helpers and formula. Original tier 1 team silhouettes are preserved; new tier 2 and tier 3 team recolors preserve identical alpha.

`review-p1.png` and `review-p2.png` show all tiers on a common ground line at one display scale. Tier 1 is about 45 pixels tall. The `review-large` files show the same composition at twice that size. These are exported artwork comparisons, not an in-game screenshot. No application code or game configuration was changed. Placement and occlusion still need an integration review before shipping.

## Verification

The export checks increasing height and opaque area, source fingerprints and transparent canvas margins. The final inspection checks both team colors, each fog variant's alpha against its normal sprite, and all shadow dimensions. Tier 1 pixels are checked against the original assets for both owners. `npm run check` passed: 922 tests passed, two skipped. It reported the existing lint and React warnings.

Run this lightweight regression check from the repository root:

```sh
python3 - <<'PY'
import json
from pathlib import Path
from PIL import Image
r = Path('public/assets/board/spawn-tiers/v3')
m = json.loads((r / 'manifest.json').read_text())
for faction, rows in m['factions'].items():
    previous = (0, 0)
    for row in rows:
        tier = row['tier']
        normal = Image.open(r / faction / f'tier-{tier}-p1.webp').convert('RGBA')
        alpha = normal.getchannel('A')
        box = alpha.point(lambda a: 255 if a > 8 else 0).getbbox()
        actual = (box[3] - box[1], sum(alpha.point(lambda a: int(a >= 128)).get_flattened_data()))
        assert actual == (row['height'], row['opaqueArea'])
        assert actual[0] > previous[0] and actual[1] > previous[1]
        previous = actual
        for owner in ('p1', 'p2'):
            base = r / faction / f'tier-{tier}-{owner}'
            normal = Image.open(str(base) + '.webp').convert('RGBA')
            fog = Image.open(str(base) + '-fog.webp').convert('RGBA')
            assert normal.size == fog.size == (768, 768)
            assert normal.getchannel('A').tobytes() == fog.getchannel('A').tobytes()
print('All factions grow in height and visible mass; fog alpha matches.')
PY
```
