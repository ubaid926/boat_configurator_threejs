# SeaFox V17: actual Boat_Base replacement

- Uses the uploaded `Boat_Base_PlayCanvas_Materials.glb`, not an older export.
- Removes all 3 embedded `Box001` nodes from the SeaFox hierarchy; the only `Box001` remaining belongs to the replacement model.
- Corrects accidental double-scaling: the SeaFox parent already has 0.01 scale, so the replacement local scale is derived from source bounds, normally around **1.0**, not 0.01.
- Aligns replacement center in world space using a parent-local transformation.
- Preserves automatic PlayCanvas material import, original Water Pro, UI and buoyancy.

Run in the extracted folder: `npx --yes http-server . -p 8098 -c-1`
Open `http://localhost:8098/?v=17base`
In console: `SeaFoxConfig.boatBaseAlignment` and `SeaFoxConfig.materialMap`
Expected `removedOriginalBox001: 3`, `remainingOriginalBox001: 0`. Alignment scale is measured automatically and may not be exactly 1.

Note: JavaScript syntax checked; actual rendering not verified in browser.
