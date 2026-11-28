# SeaFox V9 — Source-preserving bridge

Source: user-provided `BoatConfigurator.zip` (PlayCanvas NPM export). Three.js Water Pro engine and water assets are not edited.

## Changes
- Removed V4–V8 blanket material modifications that had **overridden** all glTF materials: `emissive`, `AO`, `normal`, metallic/roughness textures, numerical `roughness`/`metalness`, clearcoat, etc.
- Preserved all GLB-included PlayCanvas-exported materials and texture bindings unmodified at import. **This does not guarantee identical rendering** across PlayCanvas Blinn-Phong and Three.js PBR, because light transport, color spaces, and tone mapping differ.
- Preserved V8 visibility, orbit camera, and current test waterline; no boat movement or waves were changed. A global renderer exposure setting remains in place and impacts boat/ocean together.
- Removed risky transfer of floor material across two different `Box001` base meshes; original base mesh texture UVs/material remain together.
- Copied original PlayCanvas material assets (218), texture metadata (104), scene component assignments and original scripts into `playcanvas-source/` for precise source auditing. **These JSONs are source metadata, not native Three.js material objects.**
- The GLB retains 46 materials, 28 embedded textures. The exported GLB materials are not byte-for-byte equivalent to every PlayCanvas material asset. 1:1 exact optics are not possible automatically.

## Run
`npx --yes http-server . -p 8095 -c-1`

Open `http://localhost:8095/?v=9`.

## Inspect loaded material settings
In DevTools: `console.table(SeaFoxConfig.originalMaterialAudit)`.

## Remaining integration
1. Confirm correct meshes are visible and hidden duplicated hull geometry isn't hiding a uniquely needed surface.
2. Resolve exact PlayCanvas material IDs by per-mesh assignments. Duplicate material names are present; do not auto-map solely by name.
3. Convert missing PlayCanvas `.basis` textures with valid BasisU transcoding when required. Never rename `.basis` to `.png`.
4. Make selectable hull/stripe/floor use cloned materials, preserving original on initial load.

The ZIP is code-checked, not browser-rendering-verified.
