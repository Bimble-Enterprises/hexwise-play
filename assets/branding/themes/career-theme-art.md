# Career theme art

Ryan selected Career A (Canvas Camp) and General A (Laurel Command) on 2026-11-22 for the HEX-59 career rollout. `fieldkit` and `general` remain working IDs. These files add artwork only. Theme wiring comes with the career features.

## Palette proposal

| Token | Field Kit | General |
| --- | --- | --- |
| Background | `#1c2017` | `#091023` |
| Panel | `#2b3122` | `#131e35` |
| Edge | `#596044` | `#46516a` |
| Text | `#eeeeE8` | `#eef0f5` |
| Muted | `#b5b49a` | `#a8b4cb` |
| Accent | `#cbb156` | `#e6b731` |

Field Kit uses olive canvas and khaki with a muted brass accent. General uses deep navy and gold. Accent colours are proposed for buttons and highlights; red remains reserved for destructive actions. These are proposals, not CSS changes.

## Production

Generated with the built-in imagegen tool using `hardcore-hex.png` and `cyber-samurai-hex.png` as construction references. The selected 1164 x 1351 originals are preserved in `artwork/fieldkit.png` and `artwork/general.png`.

Exports reuse the existing `scripts/build-theme-logos.py` functions without changing the script. Its shared stencil supplies the exact H, ring and panel geometry. Its existing wordmark and app-icon templates supply the placement and typography. The wordmark's hexagonal i dot uses the proposed accent colour. Home-screen icons have opaque theme-coloured backgrounds.

## Generation prompt

Shared constraints: one pointed hexagon logo; preserve the reference's pale white outer ring, thick dark inner outline, central white angular H built from hexagonal geometry, and separators dividing four scene panels. Change only the scene behind the H. Flat shapes, crisp edges, sparse detail, almost no texture. White H dominates and reads at 32 px. No red, text, labels, extra badge or elements outside the hex. Transparent background. Do not reinterpret the H or place laurels outside the hex.

Field Kit: olive drab and khaki canvas field camp, simple tent silhouettes and low rolling hills, one small muted mustard chevron in the lower panel. Modest, practical earned field-kit feel.

General: deep midnight navy, rich antique gold stylized laurel branches in the side scene panels, one small gold star in the top panel, dark command-hall silhouette below. Prestigious highest rank, flat restrained heraldry.

## Verification

Checked both themes beside Command, Board Game, Hardcore and the three faction themes in a 390 px phone-width comparison. Reviewed the actual 32 px favicon exports. The H remains legible; fine scene details recede at favicon size.

Verified every requested dimension, transparent logo and wordmark backgrounds, opaque Apple icons, all three ICO frames (16, 32 and 48), accent-coloured wordmark dots and exact shared-stencil alpha geometry. The existing logo geometry check passed. `npm run check` passed with 925 tests passed and two skipped; it reported UI warnings. The branding pass made no source code, CSS or build-script changes.

Ryan subsequently approved menu backgrounds and the two prepared stylesheets, `src/fieldkit.css` and `src/general.css`. See `../../menu/themes/README.md` for art exports and integration notes. The stylesheets are not loaded by the app yet; picker and career unlock wiring remain with HEX-59.
