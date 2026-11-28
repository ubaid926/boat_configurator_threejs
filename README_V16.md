# SeaFox V16 — Automatic PlayCanvas Material Mapping

## Start
Extract this ZIP. In the extracted folder run:

`npx --yes http-server . -p 8098 -c-1`

Then open `http://localhost:8098/?mesh=fbx&v=16` in Chrome, with a hard refresh.

## What is implemented

- The original `BoatConfigurator.zip` project export is used as the **source of truth** for material-to-entity assignment, texture IDs, diffuse colors, shininess and metalness.
- Source `.basis` textures required by active render materials were bulk-transcoded offline to PNG using the original PlayCanvas Basis decoder included in the export. No manual texture import is required.
- The loader maps scene material ID arrays to glTF mesh primitives by render-entity name and primitive order, with strict count checking. It does not silently assign to a differently sized mesh.
- Original gloss textures were inverted and repacked as Three.js roughness textures. This is an approximation because PlayCanvas Blinn lighting is not the same as Three.js PBR shading.
- Correct original normal maps and AO maps are restored where the mesh has the necessary UV set. If no UV1 exists, AO is skipped to avoid channel corruption.
- The original Water Pro renderer, V15 buoyancy code, SeaFox geometry, camera behavior and configurable hull selection remain intact.
- The SAFE TEXTURE MAPS button still works; by default V16 **keeps** recovered maps enabled. If the mapping loader fails, the app falls back to Safe Texture Maps.

## Verify mapping

Open Developer Tools > Console and run:

`SeaFoxConfig.v16Report`

Check `assignedMaterials`, `missingTextures`, `mismatchedPrimitives`, and `skippedEntities`.

`SeaFoxConfig.materialMode` should read `PlayCanvas source automatic` after successful import.

## Limitations

- Not pixel-identical to PlayCanvas Blinn: exact specular, lightmapping, cubemap reflections and gloss need additional shader tuning.
- Unmatched mesh entities keep embedded GLB materials; mismatch details are reported.
- Source PlayCanvas texture UV channels are respected when present. Some AO cannot work if GLB has no second UV.
- WebGPU render was not visually tested in an interactive browser here; syntax and source mapping are checked.
- Boat stripe recoloring was not implemented in earlier project versions and remains unchanged.
