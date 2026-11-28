SeaFox / Water Pro V5 - visibility and formatted integration notes

What changed:
  boat-configurator.js  — Source is readable, grouped in functions, with emissive/reflection clamps.
  index.html            — Added FOCUS BOAT button.
  original-waterpro.js  — User-supplied vendor/obfuscated code retained AS-IS.

Camera / visibility fix:
  - Measure actual bounding box of loaded boat meshes, including exported transforms.
  - Adjust boat height to keep engine feet near waterline.
  - Focus the camera on the real GLB bounding center; add a FOCUS BOAT button.
  - Limit global tone-mapping exposure to 0.75 and disable configured bloom.
  - Reduce imported boat-only material emission, metalness, roughness and env-map glare.
  - Ocean shader, FFT and underlying renderer remain unchanged.

Run:
  In this folder, open cmd and run:
  npx --yes http-server . -p 8090 -c-1
  Visit http://localhost:8090 and click FOCUS BOAT if needed.

IMPORTANT:
  - The original waterpro.js is a large obfuscated third-party vendor bundle.
    We deliberately did not mechanically beautify or rewrite it, which could
    invalidate its internal generated bindings and introduce rendering failures.
    Editable boat integration file is the place to make changes.
  - No browser GPU/WebGPU runtime test was possible here; source/syntax verified.
  - If the water exposure is still too high, adjust toneMappingExposure in
    boat-configurator.js in the clearly marked exposure section.
