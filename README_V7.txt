SeaFox V7 — Material artifact fix (WebGPU/Three.js)

Changes:
- Disable forced glTF mesh shadows to remove jagged shadow-map acne.
- Remove manual renderOrder 20, respecting material / depth sorting.
- Seat material: keep imported color textures, remove unreliable metallic/roughness textures and reduce normal intensity.
- Fiberglass: lower metalness + increase roughness; limit clearcoat.
- Do NOT modify original-waterpro.js or GLBs.
- Camera framing and temporary +6m lift from V6 preserved for visibility testing. Final waterline will be calibrated later.

Run:
  npx --yes http-server . -p 8093 -c-1
  Open http://localhost:8093/?v=7

If jagged areas remain, they may be overlapping geometry inside the GLB; separate mesh auditing is then needed.
