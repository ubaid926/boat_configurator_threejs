# V26 — Original PlayCanvas material assignments

The new single `Boat.fbx` geometry is unchanged. Compared its `Box001` geometry against original PlayCanvas GLB: exact 13-group triangle signature identifies **third** Box001 occurrence, not fourth.

## Changed
- Correct `Box001` original material IDs, including texture-bearing floor material at slot 12.
- UI Hull Colors now follow original `ChangeMaterial.js`: Boat_Base slots **1 and 11**, and SeaFox Door slot **1**. No longer recolor the large `Body Copy` hull slot 0 or wrong slot 10.
- Floor Materials remain on Boat_Base slot 12.
- Automatic PlayCanvas material/texture loader still runs on all other SeaFox named meshes; no new arbitrary shader values.
- `SeaFoxConfig.v26Audit()` shows each entity/slot's original material name + ID, actual material assigned, triangle count and mismatches.
- Water Pro, camera, buoyancy and boat model geometry unchanged.

## Launch
`npx --yes http-server . -p 8098 -c-1`
`http://localhost:8098/?v=26`

F12 Console: `SeaFoxConfig.v26Audit()`

**Caution:** Matching material IDs to meshes is verified from source geometry, but Three.js PBR cannot be assumed visually identical to PlayCanvas Blinn. Browser image not verified.
