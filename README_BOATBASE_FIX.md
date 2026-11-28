# SeaFox V16 — Separate Boat_Base replacement

This version hides **every** `Box001` node inside SeaFox and loads
`boats/Boat_Base_With_Materials.glb` separately in its place.

The separate boat base is parented to SeaFox for camera and wave buoyancy;
all hull/floor configurable slots now target the separate base.
PlayCanvas source material mapping skips the hidden SeaFox Box001 nodes
and uses standalone Boat_Base assignment variant #2 (index 1).

No change to original-waterpro.js, wave controller, or other SeaFox parts.

## Run
`npx --yes http-server . -p 8098 -c-1`
Open `http://localhost:8098/?mesh=fbx&v=16basefix`

## Console verification
`SeaFoxConfig.materialMap` -> `externalBoatBase: true`, `hiddenSeaFoxBox001: 3`
`SeaFoxConfig.v16Report` -> material import diagnostics

Browser graphics not visually tested.
