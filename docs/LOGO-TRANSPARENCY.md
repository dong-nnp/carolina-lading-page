# Transparent logo edit

Tool: built-in ImageGen, edit mode (`transparent_background: true`).
Input: user-provided `carolina-logo.jpg`, saved unchanged as `public/images/carolina-logo-original.jpg`.
Selected output: `public/images/carolina-logo-transparent.png`.

## Final prompt

Use case: background-extraction. Edit target: the attached existing CAROLINA NAILS logo. Remove ONLY the rectangular black background surrounding the golden circular emblem, to real alpha transparency. Remove the ground/reflection below the emblem. Preserve the exact golden ring, the exact original two lines of lettering CAROLINA / NAILS, their typefaces, letter shapes, spacing, gold color, texture and small light flares. Preserve the black interior within the circular ring as part of the emblem. Keep the emblem perfectly round, fully visible and centered. Outside the ring use clean transparent edges with subtle natural feathered golden glow, no black rectangle or dark fringe. Do not redesign, redraw, relabel, add elements or change typography. Output a transparent PNG asset suitable for a black website header.

## Integration

The generated PNG has a real alpha channel (corner alpha 0; 822,834 fully transparent pixels of 1,572,516). The black disk inside the ring remains part of the emblem. Header WebP and favicon PNG are resized from this transparent master with alpha preserved. Original JPG and earlier versions are retained.
