# SeaFox V28 - Bow Shell Alignment

Rebuilt from V27. No mesh geometry, water shader, material IDs, texture files, or configurator UI changed.

Problem: the user sees interior/trim pieces exposed alongside the front shell. V28 provides longitudinal and vertical placement of `Boat_Base` independent of `SeaFox` interiors, while retaining native FBX scale and rotation. Default **+0.01 metres along local +Z (bow)** and **-0.24 metres along local +Y (vertical)**; this is a visual calibration offset, **not verified against original PlayCanvas transform**.

Open `http://localhost:8098/?v=28` after `npx --yes http-server . -p 8098 -c-1`.

Browser console:

```js
SeaFoxConfig.hullAlignment()
SeaFoxConfig.setHullOffset(0.01, -0.24) // default (forward Z, vertical Y)
SeaFoxConfig.setHullForwardOffset(0.01) // default Z
SeaFoxConfig.setHullVerticalOffset(-0.24) // default Y
SeaFoxConfig.setHullOffset(0, 0) // exact unmodified FBX transform
SeaFoxConfig.nudgeHullForward(-0.1) // 10 cm sternwards
SeaFoxConfig.nudgeHullVertical(-0.05) // 5 cm down
```

The single GLB has been left intact. The change is ONLY in `boat-configurator.js`. If shapes still protrude at every offset, that points to the geometry, missing faces, or incorrectly rendered materials rather than a placement issue. Camera and Water Pro buoyancy remain attached to the parent `SeaFox_Configurable`.
