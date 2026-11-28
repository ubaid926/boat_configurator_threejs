SeaFox V8 — Direct hull + artifact correction + improved waterline

ACTUAL GLB DIAGNOSIS
SeaFox_With_Materials.glb contains 3 Box001 hull meshes.
Original direct Box001 has compact distinct primitives; nested duplicates
have 39,069 vertices repeated for all 13 material slots.
This package renders only the original compact hull.
The last copy's White_Wood (1) flooring material is transferred to it.

Material fixes:
- Disabled unreliable imported AO (baked occlusion) maps on boat ONLY.
- Disabled overly tiled imported normal maps, roughness / metalness maps.
- Preserved base color textures, exported colors, floor and engine materials.
- Preserved original Three.js Water Pro code and sky.

Position:
- Initial boat root height changed from +6.0 to +6.9.
- Final buoyancy is NOT included.
- For tuning only, F12 Console:
    SeaFoxConfig.nudgeBoat(0.2)  // raise 20 cm
    SeaFoxConfig.nudgeBoat(-0.2) // lower 20 cm
    SeaFoxConfig.liftBoat(6.9)   // restore default absolute height

RUN
Open the extracted folder in CMD:
    npx --yes http-server . -p 8094 -c-1
Then open http://localhost:8094/?v=8
Stop previous servers if needed.

Known limitations:
- The scene is an imported GLB; visually complex materials can still
  differ from the original PlayCanvas renderer.
- WebGPU runtime look has not been browser-verified in this environment.
- Boat-water physically accurate placement requires sampling the wave height.
