# Captain medal layers

Six approved designs exported as transparent WebPs, with 512-square PNG sources. `manifest.json` supplies crop rectangles and authored chest placement for the original menu Captain at its reaction-sheet scale.

Use `*-seated.webp` as full 543 × 724 overlays on reaction-sheet cell 0. They share its coordinate frame and scale. The six `chestRect` values are in native cell pixels. Do not independently center or stretch the overlays. These positions are for the seated lookout pose only. The crossed-arm pose hides the chest and requires separate occlusion work if medals are later needed during that animation.

`career-stages.png` and the three `captain-*.webp` files show fresh, mid-career and decorated on the same actual Captain. Original sheet-edge separators are excluded from those review crops. The white armor, cape and gold neck clasp remain unchanged. Medals are intentionally tiny, 13 to 24 pixels wide, so they read as wearable decorations at the original 543-pixel cell scale. The menu's smaller presentation may reduce individual details.

Run `python3 scripts/build-captain-medals.py` to rebuild. The script verifies overlay dimensions, alpha and chest bounds. Sources are reused from the approved built-in ImageGen medal sheet, then cropped and registered in Pillow. No new achievements, meanings or career rules are assigned. This set is the menu Captain's blue/gold/teal art; other factions' medal designs remain future art work.

## Original prompt history



Use case: stylized-concept. Captain medal concept sheet for Hex Game, cream #f8edcf background, no text or lettering anywhere. Use attached Captain reaction sheet as strict identity and scale reference: white armor, black visor with white expressive eyes, tall gold crest, royal blue cape, gold circular neck clasp, black gloves and boots, bold thick black cartoon outlines, simple cel shading. Portrait sheet composition. Upper half: EXACTLY three full-body identical Captains side by side, equal scale and identical relaxed standing pose, arms down and away from chest so medals are visible. Each Captain approximately 430 pixels tall, comparable to standing figure in reaction sheet. Left fresh Captain has bare white chest apart from original gold neck clasp. Middle mid-career Captain has two SMALL chest decorations on upper left breast below clasp. Right decorated Captain has six SMALL decorations arranged as two tidy rows on upper left breast, no oversized hanging trophies, preserve white armor and original clasp. Medals at actual wearable scale, around 12 to 22 pixels each for 430-pixel-tall Captain. Lower half: six separated enlarged design studies in two rows of three, each shown once: short blue ribbon with round gold hex-stamped medal; teal-and-cream ribbon bar; gold shield pin; blue ribbon with gold star medal; teal ribbon with gold hexagon pendant; small gold laurel pin with blue center. These six shapes correspond exactly to the six worn by the decorated Captain. Thick black outer contours, reduced internal detail, clear distinct silhouettes for small phone rendering. Lower enlarged pieces are detail views, upper Captains show actual scale. No tile map, no weapons, no written stage labels, no numbers, watermark, borders. Phase 1 art proposal, no invented achievements or meanings.



### captain-six-medal-layers-refinement

Edit only the transparency and spacing of this six-medal sheet. Keep exactly these six medal designs, colors and chunky black outlines unchanged. Remove ALL ambient glow, haze, mist, colored aura, cast shadow and dark background pixels. Each medal must be a crisp opaque black-outlined object with fully transparent empty surrounding space. Exactly two rows of three, each centered inside its own equal rectangular cell, ample completely transparent gutters between rows and columns, every object fully inside its cell. No piece may touch a canvas edge. No background, fake checkerboard, text, lettering, numbers or watermark. Transparent PNG alpha sprite sheet ready for six independent layer crops. Keep simple silhouettes for tiny Captain chest placement.

