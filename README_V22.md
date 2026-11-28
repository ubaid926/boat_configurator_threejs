# SeaFox V22 – PlayCanvas hierarchy / Boat_Base material targeting

This is a complete V21-derived project. No need to copy patch files individually.

### Changes
- One moving SeaFox_Configurable parent with sibling `SeaFox` and `Boat_Base` nodes (same layout as screenshot).
- Removes all old SeaFox `Box001` nodes BEFORE adding replacement; extra runtime cleanup excludes new Boat_Base subtree.
- Loads user-provided `boats/Boat_Base_PlayCanvas_Materials.glb` (not older Boat_Base).
- Auto-aligns replacement by original Box001 world-space bounding box, using its own world-space scale (no inherited double scale).
- V22 matches ORIGINAL PlayCanvas `MatteTelGrey` asset ID `225768495` on slots **1 and 10** (V21 incorrectly changed 1 and 11).
- Floor slot **12** uses original Black_Wood / White_Wood assets when selected.
- Existing PlayCanvas V16 loader, safe texture mode, water shader, camera and buoyancy retained.
- Stripe is not connected: `Strip` entity was not included in supplied GLB/manifest. No arbitrary hull geometry is recolored for stripe.

### Run
`npx --yes http-server . -p 8098 -c-1`
`http://localhost:8098/?mesh=fbx&v=22`

F12 Console: `SeaFoxConfig.v22Audit()` / `SeaFoxConfig.verifyBoatBase()` / `SeaFoxConfig.v21Audit()`.

### Caveats
This aligns the imported glTF geometry by bounding boxes, not original Editor transforms, which were not provided for the standalone Boat_Base entity. Native PlayCanvas Blinn shading cannot be guaranteed pixel-identical to Three.js PBR. Rendering and control behavior require browser verification; code-only checks are not visual validation.
