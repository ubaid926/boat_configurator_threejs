# SeaFox V27 — Clean Bow Targeted Material Correction

Based on V26 with the same Boat.fbx geometry, all PlayCanvas source material ID assignments, Hull/Floor controls, Water Pro, camera and buoyancy.

The **Boat_Base > Box001 > slot 0** source material `Body Copy` (225757015) has AO on UV1 and 20x-tiled normal/gloss maps. In Three.js these may be rendered as black jagged triangular patches on the underside of the bow. V27 automatically tests a **targeted removal of only AO, normal and gloss/roughness secondary texture maps on that one material slot**; base color and any diffuse texture are retained, original source is preserved. No meshes, normals, UVs, other materials, or global shaders are changed.

Run: `npx --yes http-server . -p 8098 -c-1`
URL: `http://localhost:8098/?v=27`

Console:
- `SeaFoxConfig.bowSurfaceAudit()` reports source/rendered maps.
- `SeaFoxConfig.setBowSurfaceFix(false)` restores exact original converted material to compare.
- `SeaFoxConfig.setBowSurfaceFix(true)` reenables clean bow.
- `SeaFoxConfig.v26Audit()` preserves old source assignment diagnostics.

The fix is material-channel diagnostic, not proof of a geometry defect. If black triangular patches persist even with the fix enabled, check overlapping faces, inverted normals or water surface occlusion on the merged FBX. Browser rendering not verified here.
