# SeaFox V11 — Boat Material Isolation Diagnostic

**Goal:** Determine whether boat visual artifacts come from environment illumination/PBR shader or geometry/textures. Water Pro engine remains unchanged.

## Use
1. Run `npx --yes http-server . -p 8097 -c-1` in this directory.
2. Visit http://localhost:8097/?v=11
3. Starts in **BOAT SHADERS OFF** mode. Boat uses simple unlit materials retaining the original GLB color maps, colors, opacity and transparency. This mode intentionally does not reproduce original PBR appearance.
4. Button **BOAT ORIGINAL** restores EXACT GLB material objects (including their existing maps/values). Clicking again toggles back.
5. Console API: `SeaFoxConfig.setBoatIsolation(true)` or `SeaFoxConfig.setBoatIsolation(false)`.

## Interpreting
- If artifacts vanish in isolated mode but return in original, suspect the GLB PBR material channels, lighting/environment, or global post-processing.
- If artifacts remain in both, suspect overlapping geometry (z-fighting) or texture UV/data.

## Scope and limitation
- Boat **does not receive the Water Pro ocean shader** in the original scene. Both render within the same renderer, and global post processing can affect both. This patch isolates boat material illumination, **not an entire post-processing pass**.
- This is a diagnostic, not a final faithful PlayCanvas material migration. Original materials stay available to restore without reloading.
- If source PBR values need exact translation, next step is mesh-level material mapping from `playcanvas-source`.
