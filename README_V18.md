# SeaFox V18 - Hull Visual and Waterline Diagnostic Fix

Based on V17. Original replacement `Boat_Base_PlayCanvas_Materials.glb` is used; SeaFox `Box001` nodes removed.

Changes:
- Safe Texture Maps mode auto-enabled *after* V16 PlayCanvas material import (base diffuse and colors are preserved; normal/AO/roughness/metalness secondary maps disabled). Reversible using `RESTORE ORIGINAL MAPS` button. This is a diagnostic/default appearance fix, NOT a full correction of source normal/AO/gloss texture interpretations.
- Default waterline bottom moved from -0.55 to -0.25 (boat raised 0.30m). Dynamic buoyancy retained.
- Water Pro and camera code unchanged.

Run `npx --yes http-server . -p 8098 -c-1` then visit `http://localhost:8098/?v=18`. Hard refresh.

Console:
`SeaFoxConfig.v18Status`
`SeaFoxConfig.boatBaseAlignment`
`SeaFoxConfig.nudgeBoat(0.15)` (raise further), `SeaFoxConfig.nudgeBoat(-0.15)` (lower)

Important: actual browser rendering has not been verified.
