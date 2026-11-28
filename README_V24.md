# SeaFox V24 – single Boat.fbx geometry

- Geometry source: uploaded `Boat.fbx` (actual vertex positions, FBX polygon triangulation, normals, UV0, UV1 and material group assignments).
- Converted local runtime asset: `boats/Boat_Combined_From_FBX.glb` (32 FBX meshes, containing SeaFox / Boat_Base / Boat_Detail; Boat_Base retains 13 active material primitives).
- Removed all 3 previous separate boat GLBs from `boats/` so only the newly imported single mesh asset loads.
- Original PlayCanvas material sources, texture images, manifest, material conversion script and configurator UI/logic are retained unchanged.
- New FBX only changes geometry source; texture assets are loaded at runtime through `playcanvas-material-loader.js`, not embedded in the new geometry GLB. This preserves the source texture mapping mechanism.
- Existing water renderer, camera, motion/buoyancy, materials and hull/floor color option logic have not been replaced.
- SeaFox and Boat_Base are siblings (each with their original cm→m 0.01 transform). There is ONLY one Box001, beneath Boat_Base.
- The former FBX/GLB toggle is disabled, since only the single Boat.fbx-derived model is used.

Run from extracted project directory:

    npx --yes http-server . -p 8098 -c-1

Open http://localhost:8098/?v=24 and hard-refresh.

Console diagnostics: `SeaFoxConfig.v24Audit()` and `SeaFoxConfig.v16Report`.

Verification completed: 32 source FBX geometry objects, 13 active Boat_Base material groups, generated GLB binary layout, JavaScript syntax, ZIP archive integrity. Browser rendering has not been verified; visual differences, original material fidelity, waterline and animations require checking on the target computer. FBX has no PlayCanvas material asset IDs; original project manifest continues to provide the material-to-mesh mapping.
