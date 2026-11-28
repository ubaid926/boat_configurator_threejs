SEAFOX WATER PRO - V4 BOAT MATERIAL BRIGHTNESS FIX

Changes from V3:
- Exported SeaFox GLB: removed bright emissive terms from Table_Tex, Cockpit Copy, White_Wood (1).
- Reduced zero-roughness from Blue_Met_LRD / MatteTelGrey to .22.
- Runtime: cloned and stabilized ALL boat materials only: emissive disabled for abnormal self-lit materials, roughness minimum .24, non-metallic components metalness capped .72, reflection environment strength capped .45 where supported.
- Preserve imported textures, original material base colors, glass transparency, ocean renderer, UI and orbit V3 fix.

Run in a new folder:
npx --yes http-server . -p 8090 -c-1
http://localhost:8090

To see applied corrections in browser console:
window.SeaFoxConfig.brightnessFix

Known limits: Boat material appearance can still differ from PlayCanvas due to WaterPro environment/lighting. This package has been checked structurally and for JS syntax, not visually tested in a browser. Verify commercial Water Pro redistribution rights.
