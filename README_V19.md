# SeaFox V19 — Single Boat_Base, correct configurator targets

This update changes BOTH `boats/SeaFox_With_Materials.glb` and `boat-configurator.js`.

* The THREE original Box001 variants are removed from the SeaFox GLB scene graph itself, not just hidden using visible=false.
* Their bounding-box reference is kept in GLB scene `extras` so the new standalone Boat_Base aligns at the previous location.
* The only active Box001 should belong to `Boat_Base_Replacement_V19`, loaded from `boats/Boat_Base_PlayCanvas_Materials.glb`.
* Hull Colors changes external Boat_Base material slots 1 and 11 ONLY. The SeaFox door is no longer recolored.
* Floor Materials changes external Boat_Base material slot 12 ONLY.
* PlayCanvas material loader, safe-map default, water shader and buoyancy remain as V18.
* Original PlayCanvas geometry is kept; no underlying mesh buffers are altered in the SeaFox GLB.

## Run

`npx --yes http-server . -p 8098 -c-1`

`http://localhost:8098/?mesh=fbx&v=19`

F12 console: `SeaFoxConfig.verifyBoatBase()`

Expected: `oldBox001Nodes: 0`, `replacementPresent: true`, `replacementSlots: 13`, `hullSlots: [1,11]`, `floorSlots: [12]`, `allControlsOnReplacement: true`, `strippedOriginalAsset: true`.

Browser rendering has not been verified here. If other old-looking hull pieces remain, they may be named `SM2_SeaFox368_Base_Front` / `_Base_Rear`, NOT `Box001`, and should be identified before hiding because they can contain necessary SeaFox geometry.
