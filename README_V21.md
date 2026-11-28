# SeaFox V21 – Original PlayCanvas Boat_Base Material Repair

- Uses exact material names/order of uploaded `Boat_Base_PlayCanvas_Materials.glb`, rather than copying the wrong original Box001 variant.
- Original GLB 13th slot was `Default Material`; source PlayCanvas scene material slot 12 was different. V21 preserves the exported original instead of force-assigning a mismatched source material.
- Hull color controls now use PlayCanvas `changeMaterial` script source material `materialBoat=225768495 (MatteTelGrey)` as an actual material replacement for slots 1 and 11, before setting color.
- Floor Black/White use original PlayCanvas script assets `blackFloorMat=312510391` (Black_Wood) and `whiteFloorMat=313171931` (White_Wood) with their source textures, not a generic color-tinted material.
- Original source maps ON by default; SAFE TEXTURE MAPS button remains an opt-in diagnostic.
- `SeaFoxConfig.v21Audit()` displays each replacement part's material name, source ID, and map presence.
- The renderer is still Three.js PBR, not identical to PlayCanvas Blinn; appearance must be browser-tested. Shader reflections may still differ.
- No ocean or buoyancy shader changes.

Run: `npx --yes http-server . -p 8098 -c-1`; open `http://localhost:8098/?v=21`.
