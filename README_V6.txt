SEAFOX V6 - DIAGNOSTIC VISIBILITY FIX

Previous V5 was ineffective because its bloom setter looked at a settings value
rather than the live Water Pro postprocessing node; the camera framing did not
explicitly reference the active camera controller.

Changed in boat-configurator.js:
 - Set active renderer camera from app.o1pkovoi.o1dmq8e2 and focus bounds.
 - Disable actual postprocessing bloom strength node and set exposure to 0.68.
 - Temporarily lift whole boat +6m above ocean to isolate occlusion; THIS IS NOT
   the final boat/waterline height.
 - Force boat mesh frustumCulled=false for export bounds safety.
 - Provide runtime console helpers SeaFoxConfig.diagnostics() and
   SeaFoxConfig.liftBoat(10) to test water overlap without editing files.

RUN:
  Stop the old server with Ctrl+C. Extract this V6 ZIP in a NEW folder.
  In its folder run: npx --yes http-server . -p 8092 -c-1
  Go to: http://localhost:8092/?v=6

If no boat is visible, open F12 Console:
  SeaFoxConfig.diagnostics()
  SeaFoxConfig.liftBoat(12)

If the boat becomes visible only when lifted, water occlusion / depth is the issue.
If it never becomes visible, scene / rendering needs further investigation.
The WaterPro shader is unchanged. We did not reformat or tamper with the
obfuscated vendor engine.
