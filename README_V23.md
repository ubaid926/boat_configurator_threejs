# SeaFox V23 - Lower Hull Material Routing

Source: V22 complete project. Boat_Base_PlayCanvas_Materials.glb unchanged.

## Actual diagnosis
The uploaded Boat_Base GLB has 13 primitives. Primitive 0 has **18,819 triangles** and source PlayCanvas material **Body Copy** (225757015). Primitives 1 and 10 are **MatteTelGrey** (225768495). V22 recolored only 1 and 10, leaving the large lower exterior primitive 0 white when Hull Colors changed.

## Fix
- Hull Color UI now targets the lower large exterior **slot 0**, plus **slots 1 and 10**.
- Each slot gets its own source PlayCanvas material ID (0 -> Body Copy, 1/10 -> MatteTelGrey), preserving each material's existing gloss/AO and scalar settings instead of painting all with one material.
- Floor material replacement remains restricted to uploaded Boat_Base slot 12.
- The old SeaFox Box001 removal, Boat_Base alignment, water and buoyancy are unchanged.
- Diagnostic: `SeaFoxConfig.v23Audit()` returns material source IDs, maps and triangle counts per slot. `SeaFoxConfig.verifyBoatBase()` verifies old Box001 absent.

## Known limits
- PlayCanvas Body Copy has **no diffuse/base-color texture** in source: its white color is an authored material, not a missing image. Its gloss and AO textures are present. So the lower hull appears white **until you select a Hull Color**.
- This corrects material control targeting; it does not make the PlayCanvas Blinn renderer and Water Pro PBR lighting exactly equivalent.
- Native browser render was not verified; JS syntax checked.

## Run
`npx --yes http-server . -p 8098 -c-1`
Open `http://localhost:8098/?v=23`. Click a nonwhite Hull Color (e.g., Dark Emerald) to verify lower hull recolors. Check `SeaFoxConfig.v23Audit()` in DevTools.
