# SeaFox V25 – original PlayCanvas materials bridge correction

**Cause:** V24 passed only GLTFLoader and DRACOLoader from Water Pro to the SeaFox integration. `playcanvas-material-loader.js` also requires `TextureLoader`, `MeshStandardMaterial`, and texture constants. It threw during the import, leaving the new Boat.fbx-derived mesh with its plain-white placeholder materials.

**Fix:** Add those constructors/constants from the very same bundled Three.js module to the Water Pro bridge. No new Three.js library and no water shader changes. Geometry stays `boats/Boat_Combined_From_FBX.glb` (single Boat.fbx); PlayCanvas manifest, all texture assets, meshes and shader parameters unchanged.

Run: `npx --yes http-server . -p 8098 -c-1`
Open: `http://localhost:8098/?v=25` and hard-refresh.

Console checks:
`SeaFoxConfig.v16Report` — assignedMaterials should be >0; missingTextures and mismatchedPrimitives should be inspected.
`SeaFoxConfig.v25Audit()` — mesh/material diagnostics.
`SeaFoxConfig.v22Audit()` — hull/floor mapping.

**Note:** Built/source syntax checked only, browser rendering not executed. Original PlayCanvas Blinn and Three.js PBR can still differ visually; but now the material importer can execute.
