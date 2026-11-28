# V20 – Boat_Base material mapping correction

- Corrected `Box001` material assignment: uploaded Boat_Base GLB maps to PlayCanvas **variant 0**, not variant 1.
- The 13 matching PlayCanvas material IDs now align to corresponding GLB primitive positions.
- Exterior Boat_Base materials receive conservative Three.js reflection limits (roughness >= 0.48, metalness <= 0.12, environment intensity .35) because Three.js Water Pro lighting is not PlayCanvas lighting. Color and diffuse textures are not removed. Chrome slot 7 is excluded.
- SAFE TEXTURE MAPS remains ON by default.
- The old Box001 is still stripped from SeaFox GLB (V19).
- Water Pro shaders and geometry files unchanged.

Run: `npx --yes http-server . -p 8098 -c-1` and open `http://localhost:8098/?v=20`

Console checks:
`SeaFoxConfig.v20MaterialAudit()`
`SeaFoxConfig.verifyBoatBase()`
`SeaFoxConfig.v16Report`

**Caveat:** This corrects a demonstrable material mapping mismatch and tones down rendered reflections, but does not guarantee that every visible magenta pixel is gone. If pink streaks persist, overlapping SeaFox Base_Front/Base_Rear surfaces or Water Pro reflected lighting require isolated testing.
