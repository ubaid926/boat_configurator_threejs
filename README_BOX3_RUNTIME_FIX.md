# SeaFox V16 — Box3 runtime crash fix

The console error `TypeError: API.Box3 is not a constructor` was caused by the bridge passing only GLTFLoader and DRACOLoader. This fix removes the unsupported API.Box3 / API.Vector3 calls and uses the existing geometry bounds calculator, including hidden reference Box001.

## Install
Either extract the complete ZIP into a **new** folder, or replace only `boat-configurator.js` in the previous V16 BoatBase ScaleAlign project.

Start: `npx --yes http-server . -p 8098 -c-1` (stop an existing server on 8098 first).
URL: `http://localhost:8098/?mesh=fbx&v=16box3fix`
Hard refresh with Ctrl+Shift+R.

In console: `SeaFoxConfig.boatBaseAlignment` and `SeaFoxConfig.materialMap`.

Expected: no API.Box3 constructor error. `boatBaseAlignment` should be an object with `scale`, `correctedSize` and `hiddenOriginalBox001`. Visual correctness is not yet verified in a browser.
