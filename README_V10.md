# SeaFox V10 — PlayCanvas-to-Three.js material-channel fix

## Why V9 looked identical
V9 only copied PlayCanvas material information into a JSON reference file. It did not change the rendered GLB material bindings.

## Verified issue in the GLB
Six upholstery materials mistakenly bind the SAME image in glTF to both the occlusion slot and metallic-roughness slot. The original PlayCanvas definition uses it as AO/gloss; glTF interprets channels as metallic and roughness, causing orange/black mottling.

## V10 change
- Runtime detects these shared AO/PBR image bindings and unbinds only the incorrect metalnessMap / roughnessMap references.
- Preserves exact imported scalar metalness and roughness values, diffuse/base-color, normal maps and original AO image.
- Uses a moderate Three.js AO contribution (0.30) for affected materials because AO UV interpretation differs across engines. Original source settings are preserved in playcanvas-source/material-assets.json.
- Leaves the Water Pro renderer and boat position/camera untouched.
- DOES NOT fully translate all 218 PlayCanvas materials yet, and exact pixel equivalence is not guaranteed.

## Run
Open CMD in this folder, run:

    npx --yes http-server . -p 8096 -c-1

Open http://localhost:8096/?v=10

Open console and run:

    console.table(SeaFoxConfig.materialCorrections)

Expected: six corrected material entries. If there are zero, check whether Three.js GLTFLoader cloned texture objects; this fix deliberately avoids changing nonmatching textures.
