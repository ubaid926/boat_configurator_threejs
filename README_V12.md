# SeaFox V12 - FBX mesh comparison

This diagnostic build uses the three original FBX source files. 40 SeaFox mesh entries are reconstructed from FBX polygon vertex coordinates, normals, UVs, colors, and local material indices. Original 46 glTF material entries and 28 embedded textures are retained. Boat_Detail is also reconstructed; the standalone Boat_Base FBX conversion is included but not loaded a second time, because the SeaFox scene already contains Boat_Base and loading it twice causes z-fighting.

## Run

`npx --yes http-server . -p 8098 -c-1`

Open `http://localhost:8098/?mesh=fbx`.

- **SWITCH FBX / GLB**: browser reload with original exported GLB for an apples-to-apples mesh comparison. Original materials are the same.
- **SAFE TEXTURE MAPS**: reversible diagnostic stripping AO, normals and metal/roughness image maps while keeping color maps and material scalar values. The button restores the original maps.
- **BOAT SHADERS OFF**: unlit diagnostic mode from V11.

Important: FBX-derived geometry was verified as having matching names, material grouping and triangle counts to the prior GLB. Geometry replacement by itself may NOT fix texture/shading artifacts. A visual test in the user's browser is required. Original Water Pro engine and ocean remain unchanged. The boat placement remains from V11 for a controlled comparison.

Original FBX sources are included in `FBX_SOURCE`. The rebuilt standalone Boat_Base GLB is included in `boats` but is deliberately not loaded twice.
