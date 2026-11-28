# SeaFox V16: Boat_Base size and alignment fix

## Cause
The standalone `Boat_Base_With_Materials.glb` uses FBX centimetre units (roughly 100 times larger) whereas SeaFox main GLB uses metres. V16 replacement loaded it at 1:1 scale, producing a giant white mesh and corrupting camera framing/waterline placement.

## Fix
- Hides the three embedded SeaFox `Box001` nodes.
- Loads standalone Boat_Base and automatically computes uniform scale using the hidden reference Box001 dimensions (X and Z).
- Aligns the replacement model's center with original Box001 center, before boat waterline/camera calculations.
- Keeps V16 PlayCanvas material loader, native buoyancy, water renderer and UI unchanged.

## Run
`npx --yes http-server . -p 8098 -c-1`

Open `http://localhost:8098/?mesh=fbx&v=16scale` then Ctrl+Shift+R.

Console: `SeaFoxConfig.boatBaseAlignment` and `SeaFoxConfig.materialMap`.

Expected base scale close to 0.01. Verify on screen: browser rendering wasn't tested.
