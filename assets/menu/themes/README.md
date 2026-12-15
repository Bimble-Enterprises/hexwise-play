# Career theme menu backgrounds

Art for the Field Kit and General themes in the HEX-59 rollout, started at Ryan's request on 2026-11-22. Working IDs remain `fieldkit` and `general`.

## Files

Each theme has a 1536 x 1024 landscape background and a separately composed 1024 x 1536 portrait background. PNGs preserve the generated originals; WebPs are quality-90 runtime exports. All backgrounds are opaque. The prepared stylesheets are `src/fieldkit.css` and `src/general.css`. Theme registration and unlock logic still await HEX-59.

Portrait compositions retain the thematic objects that a centre crop of the landscape would lose. Field Kit retains tents and a chevron pennant; General retains laurel standards and a starred command pavilion. The middle of each composition stays relatively quiet for menu content. The stylesheets include dark scenery washes, with a stronger wash for Field Kit's bright sky. Actual UI contrast still needs verification when the styles are integrated.

## Prepared stylesheets

Each stylesheet imports the existing faction controls and supplies its own palette, light filled calls to action, accent selection outlines, scenery washes and desktop navigation colours. Portrait screens use the portrait WebP; screens at least as wide as they are tall use the landscape WebP. The existing Command scenery layers are hidden while the theme sheet is loaded. Battle team colours and destructive-action colours use the existing base rules.

The sheets are intentionally not imported by the app yet. Later theme wiring should load the selected sheet through the existing `?inline` mechanism in `src/ui/themeStyles.ts`, alongside the new theme definitions and career unlocks. Vite preprocessing verified that the shared CSS import is bundled and both background URLs resolve for each theme.

Suggested assets for later wiring:

- Field Kit: `fieldkit-portrait.webp` on phones, `fieldkit-landscape.webp` on wider screens.
- General: `general-portrait.webp` on phones, `general-landscape.webp` on wider screens.

Branding and palette proposals are in `../../branding/themes/career-theme-art.md`.

## Palette contrast checks

Ratios calculated from the proposed solid colours, without scenery behind them:

| Pair | Field Kit | General |
| --- | --- | --- |
| Text on panel | 11.52 | 14.56 |
| Muted on panel | 6.36 | 7.95 |
| Accent on panel | 6.37 | 8.84 |
| Background-coloured label on accent | 7.85 | 10.07 |

## Generation

Built-in imagegen tool. The current `layers/source-corrected.webp` menu scene supplies the game's painted 2D fantasy-world illustration language. Each approved theme hex supplies the palette and scene motifs only. The backgrounds contain no hex logo, H, interface or characters.

Landscape prompt set:

Shared: one complete 1536 x 1024 landscape main-menu background for Hexwise. Polished 2D painted fantasy-world illustration, stylized angular rocks, broad readable shapes and atmospheric depth. Less saturated than the base menu. Keep the middle 40 percent low-contrast and uncluttered for text; richer detail near the sides. Natural perspective. Opaque edge-to-edge artwork. No people, soldiers, mascots, characters, weapons, text, numbers, logos, UI, watermarks, red, magenta, orange-red, glow beams or modern military equipment.

Field Kit: a modest military field camp in a fantasy frontier valley. Olive-drab triangular canvas tents, khaki canvas awnings, plain supply crates and a restrained brass chevron sewn onto an olive pennant. Rolling olive hills, soft khaki morning sky, a distant small hilltop tent and an empty central earthen path. Practical, welcoming first earned career reward. Muted brass `#cbb156`, olive `#1c2017` and `#2b3122`, khaki canvas.

General: a prestigious top-rank command courtyard in a fantasy frontier fortress. Midnight navy cloth standards with antique gold laurel embroidery, a gold star on a distant command pavilion, stone ceremonial stairs, navy stone parapets and layered mountains. Twilight navy sky with gentle gold horizon light. Laurels are environmental details on banners or architecture. Empty shadowed central courtyard for overlays. Quiet authority and crafted highest-rank prestige. Navy `#091023`, slate `#131e35`, gold `#e6b731`, pale white highlights.

Portrait prompt set:

Recompose each selected landscape into a 1024 x 1536 companion for a tall phone screen. Preserve the same location, palette, materials, lighting and painterly 2D style. Reposition environmental elements instead of cropping the landscape. Keep the central text area open. No logo, H, text, UI, characters, weapons, watermark, red or magenta. Full-bleed opaque artwork.

Field Kit: put a foreground tent at each lower edge, retain a chevron pennant inside the upper left frame, centre the distant hilltop tent near the upper third and keep the earthen path open.

General: retain a gold-laurel navy standard inside each upper side, place the distant starred command pavilion near the upper third with mountains beyond and keep a generous dark courtyard across the centre and lower half.

## Checks

All eight PNG/WebP files were decoded and checked for the documented dimensions and opacity. Both landscape and portrait compositions were visually inspected. Phone-size art previews are background studies, not screenshots of integrated themes.

`npm run check` passed: 109 test files passed, two skipped; 925 tests passed, two skipped. The check reported warnings in existing UI code. No deep engine or AI checks were needed for this art-only change.
