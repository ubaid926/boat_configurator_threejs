/* Coastal Yacht Wraps • SeaFox Three.js integration.
   This file runs BEFORE original-waterpro.js and does not create a second canvas.
   The bridge is called from the original module after its real scene is initialized.
*/
(() => {
 'use strict';
 const COLOR_DATA = {"hull": [["BlackMetallic", "#181a1c"], ["AgateBlack", "#241e2b"], ["Amethyst", "#291e1a"], ["BMWWhite", "#f1f1f3"], ["BourgogneRed", "#6b0405"], ["DarkEmerald", "#011d0d"], ["DesertYellow", "#b59a53"], ["Emerald", "#03341F"], ["FirstLightKiss", "#a29b90"], ["FrozenBerry", "#644138"], ["GentianBlue", "#171e90"], ["GildedRainbow", "#142F14"], ["GlacialBlue", "#a5c6c9"], ["GlazedBlack", "#2b2b29"], ["GraphiteGrey", "#33312d"], ["HavanaBrown", "#3d1f05"], ["IcebergRainbow", "#182f2c"], ["IridescentEmerald", "#123c37"], ["IronMountain", "#3f3e38"], ["LaserBlack", "#17181a"], ["LoftyGreen", "#95bf9d"], ["MahoganyRed", "#310c02"], ["MaryKayPink", "#f2cbbf"], ["MatteBlack2", "#21211f"], ["MatteFrozenBerry", "#65423c"], ["NardoGrey", "#82847c"], ["OberonBlack", "#242717"], ["ObsidianDiamondBlack", "#10110e"], ["PearlyWhite", "#f2eee9"], ["RoseGrey", "#463125"], ["SaharanYellow", "#edd58d"], ["SatinCeramicWhite", "#e7e3e0"], ["SatinIronMountain", "#616055"], ["SatinKhakiCanary", "#decd8a"], ["SatinMuriwaiWhite", "#d2d2b7"], ["SatinRoseGold", "#603c2b"], ["SilverGrey", "#a8a9a0"], ["SilverRainbow", "#44483e"], ["StardustPurple", "#b49bae"], ["SunsetRainbow", "#240319"], ["TiffanyBlue", "#71cbcb"], ["WindsorBlue", "#546776"], ["LiquidCopper", "#c45331"], ["SatinNardoGrey", "#7d7d71"], ["TealRainbow", "#032b2b"], ["BrightOrange", "#c77326"], ["Sunflower", "#c59122"], ["GoldSparkle", "#c9cbc8"], ["IceBlue", "#41596e"], ["PhantomPurpleBlue", "#243179"], ["PhantomPurpleGreen", "#1a5f51"]], "stripes": [["White Strips Material", "#ffffff"], ["Grey Strips Material", "#7a7c76"], ["Brown Strips Material", "#814e00"]]};
 const $ = (id) => document.getElementById(id);
 const ui = {tab:'hull', hull:'#f1f1f3', stripe:'#ffffff', floor:'white'};
 const state = {loaded:false, root:null, boatBase:null, details:null, seaFox:null, scene:null, camera:null, app:null,
  hullMeshes:[], stripeMeshes:[], floorMeshes:[], modelError:null, brokenMeshNames:[]};
 window.SeaFoxConfig = {state, ui,
  setHull(hex){ui.hull=hex;applySwatch('hull',hex)},
  setStripe(hex){ui.stripe=hex;applySwatch('stripe',hex)},
  setFloor(value){const mode=value==='black'?'black':'white';ui.floor=mode;applyFloor(mode)},
  exportSelection(){return {hull:ui.hull,stripe:ui.stripe,floor:ui.floor,model:'SeaFox368'};},
  focusBoat(){return focusBoatView();},
  motionStatus(){return {...state.boatMotion,source:state.boatMotion?.source||'not-loaded', waveRegistration:state.buoyancyId??null, position:state.root?.position.toArray(), rotation:state.root?.rotation.toArray()};},
  liftBoat(y=6.9){
    if (!state.root) return false;
    const nextHeight = Number(y);
    if (!Number.isFinite(nextHeight)) return false;
    if (state.buoyancyId!=null && state.buoyancyEngine) {const item=state.buoyancyEngine.objects?.get(state.buoyancyId);if(item)item.oxzyfwjz += nextHeight-state.root.position.y;}
    else if (state.boatMotion?.ready) state.boatMotion.baseY = nextHeight;
    else state.root.position.y = nextHeight;
    state.root.updateMatrixWorld(true);
    focusBoatView();
    return true;
  },
  nudgeBoat(delta=0.2){
    if (!state.root || !Number.isFinite(Number(delta))) return false;
    if (state.buoyancyId!=null && state.buoyancyEngine) {const item=state.buoyancyEngine.objects?.get(state.buoyancyId);if(item)item.oxzyfwjz+=Number(delta);}
    else if (state.boatMotion?.ready) state.boatMotion.baseY += Number(delta);
    else state.root.position.y += Number(delta);
    state.root.updateMatrixWorld(true);
    console.log('[SeaFox V8] Adjusted waterline to', state.root.position.y.toFixed(2));
    return true;
  },
  setBoatIsolation(enabled){return setBoatIsolation(enabled);},
  setSafeTextureMode(enabled){return setSafeTextureMode(enabled);},
  setBoatMotion(enabled){return setBoatMotion(enabled);},
  configureBoatMotion(params){return configureBoatMotion(params);},
  configureOcean(params){return configureOcean(params);},
  oceanStatus(){return oceanStatus();},
  deviceProfile(){return { ...(window.__SEAFOX_DEVICE__ || {}), waterQuality: state.app?.o1vfkswm?.quality ?? null, dynamicScaling: state.app?.o1vfkswm?.o5s4jzad ?? null, pixelRatio: state.app?.o1vfkswm?.o5zua0hq ?? null, postProcessing: state.app?.params?.postProcessing?.enabled ?? null };},
  setWaterHeightSampler(fn){return setWaterHeightSampler(fn);},
  // V28: Move ONLY the external Boat_Base shell along boat longitudinal Z and vertical Y, not SeaFox interior.
  setHullForwardOffset(meters){return setHullForwardOffset(meters);},
  nudgeHullForward(delta=0.1){return setHullForwardOffset((state.hullForwardOffset||0)+Number(delta));},
  setHullVerticalOffset(meters){return setHullVerticalOffset(meters);},
  nudgeHullVertical(delta=0.1){return setHullVerticalOffset((state.hullVerticalOffset||0)+Number(delta));},
  setHullOffset(forwardMeters,verticalMeters){return setHullOffset(forwardMeters,verticalMeters);},
  hullAlignment(){return {offsetMeters:state.hullForwardOffset||0, forwardOffsetMeters:state.hullForwardOffset||0, verticalOffsetMeters:state.hullVerticalOffset||0, nativePosition:state.hullNativePosition?.toArray()||null, currentPosition:state.boatBaseModel?.position.toArray()||null, axis:'positive Z = bow, positive Y = up', boatBaseModel:state.boatBaseModel?.name||null};},
  diagnostics(){return {visible:state.root?.visible, position:state.root?.position.toArray(), camera:state.app?.o1pkovoi?.o1dmq8e2?.position.toArray(), mode:state.app?.o1pkovoi?.mode, bloom:state.app?.o1oq46x8?.bloom?.strength?.value};}
 };
 // V28 controlled outer-shell alignment. Parent Boat_Base coordinates are meters.
 // Preserves the FBX source offset (never accumulates deltas) and does not move
 // SeaFox seats, engines, console or the water/camera system.
 function applyHullOffset(){
   const base=state.boatBaseModel;
   if(!base||!state.hullNativePosition)return false;
   const forward=Number(state.hullForwardOffset)||0;
   const vertical=Number(state.hullVerticalOffset)||0;
   base.position.copy(state.hullNativePosition);
   base.position.z+=forward;
   base.position.y+=vertical;
   // Keep Boat_Detail (Object002 stripe + LightStrip) locked to Boat_Base so the
   // hull stripe stays aligned on the outer hull instead of sinking inside it.
   if(state.details&&state.detailNativePosition){
     state.details.position.copy(state.detailNativePosition);
     state.details.position.z+=forward;
     state.details.position.y+=vertical;
   }
   state.root?.updateMatrixWorld(true);
   if(window.SeaFoxConfig.boatBaseAlignment){
     window.SeaFoxConfig.boatBaseAlignment.forwardOffsetMeters=forward;
     window.SeaFoxConfig.boatBaseAlignment.verticalOffsetMeters=vertical;
     window.SeaFoxConfig.boatBaseAlignment.offset=base.position.toArray();
     if(state.details)window.SeaFoxConfig.boatBaseAlignment.detailOffset=state.details.position.toArray();
   }
   console.log('[SeaFox V28] Hull offset forward:',forward.toFixed(3),'m vertical:',vertical.toFixed(3),'m position:',base.position.toArray());
   return window.SeaFoxConfig.hullAlignment();
 }
 function setHullForwardOffset(meters){
   const value=Number(meters);
   if(!Number.isFinite(value)||value < -1.5||value > 1.5) {console.warn('[SeaFox V28] Expected meters between -1.5 and +1.5');return false;}
   state.hullForwardOffset=value;
   return applyHullOffset();
 }
 function setHullVerticalOffset(meters){
   const value=Number(meters);
   if(!Number.isFinite(value)||value < -1.5||value > 1.5) {console.warn('[SeaFox V28] Expected meters between -1.5 and +1.5');return false;}
   state.hullVerticalOffset=value;
   return applyHullOffset();
 }
 function setHullOffset(forwardMeters,verticalMeters){
   const f=Number(forwardMeters),v=Number(verticalMeters);
   if(!Number.isFinite(f)||f < -1.5||f > 1.5||!Number.isFinite(v)||v < -1.5||v > 1.5) {console.warn('[SeaFox V28] Expected meters between -1.5 and +1.5');return false;}
   state.hullForwardOffset=f;
   state.hullVerticalOffset=v;
   return applyHullOffset();
 }
 // SeaFox wave-follow controller. Does not change any mesh, shader or material.
 // If a real Water Pro GPU height readback becomes available, pass a sampling
 // function to SeaFoxConfig.setWaterHeightSampler((x,z,t) => heightMeters).
 // Until then the fallback is a bounded directional-wave approximation.
 const oceanDefaults = {
   animationSpeed: 0.55,          // calmer wave speed (default Water Pro is 1.0)
   windSpeed: 4.5,                // gentle sea breeze in m/s
   waveScale: 0.65,               // gentler wave amplitude (default is 1.0)
   choppiness: 0.65,              // rounder swells, less sharp chop
   heightSmoothTime: 0.20,        // in-phase vertical SmoothDamp (s) tracking actual waves
   rotationSmoothTime: 0.32,      // in-phase pitch/roll SmoothDamp (s) matching wave slope
   rotationInfluence: 0.45        // realistic wave-riding pitch/roll amplitude
 };
 function oceanStatus() {
   const wave = state.app?.params?.o2g2n0rw?.o1xv9k0v;
   const item = (state.buoyancyId != null && state.buoyancyEngine) ? state.buoyancyEngine.objects?.get(state.buoyancyId) : null;
   return {
     animationSpeed: wave?.animationSpeed ?? null,
     windSpeed: wave?.o126orx0 ?? null,
     waveScale: wave?.ousbogoc ?? null,
     choppiness: wave?.ozs76ktd ?? null,
     depth: wave?.o1yqdh7h ?? null,
     buoyancy: item ? {
       heightSmoothTime: item.oypubdu2,
       rotationSmoothTime: item.o1ggylk3,
       rotationInfluence: item.o249e5z1
     } : null
   };
 }
 function configureOcean(params={}) {
   const app = state.app;
   const wave = app?.params?.o2g2n0rw?.o1xv9k0v;
   const sim = app?.o2fu2e9v?.o2g2n0rw;
   let waveChanged = false;
   if (wave) {
     if (params.animationSpeed !== undefined && Number.isFinite(Number(params.animationSpeed))) {
       wave.animationSpeed = Math.max(0.05, Math.min(2.0, Number(params.animationSpeed)));
       waveChanged = true;
     }
     if (params.windSpeed !== undefined && Number.isFinite(Number(params.windSpeed))) {
       wave.o126orx0 = Math.max(0.5, Math.min(20, Number(params.windSpeed)));
       waveChanged = true;
     }
     if (params.waveScale !== undefined && Number.isFinite(Number(params.waveScale))) {
       wave.ousbogoc = Math.max(0.1, Math.min(2.0, Number(params.waveScale)));
       waveChanged = true;
     }
     if (params.choppiness !== undefined && Number.isFinite(Number(params.choppiness))) {
       wave.ozs76ktd = Math.max(0.0, Math.min(2.5, Number(params.choppiness)));
       waveChanged = true;
     }
     if (params.depth !== undefined && Number.isFinite(Number(params.depth))) {
       wave.o1yqdh7h = Math.max(5, Math.min(300, Number(params.depth)));
       waveChanged = true;
     }
     if (waveChanged && sim && typeof sim.update === 'function') {
       sim.update(wave);
       const sky = app?.owca93z5?.o1ozsw97;
       if (sky?.clouds?.wind) sky.clouds.wind.speed = 6 * wave.o126orx0;
     }
   }
   const buoyPatch = {};
   if (params.heightSmoothTime !== undefined && Number.isFinite(Number(params.heightSmoothTime))) {
     buoyPatch.oypubdu2 = Math.max(0.05, Math.min(3.0, Number(params.heightSmoothTime)));
     oceanDefaults.heightSmoothTime = buoyPatch.oypubdu2;
   }
   if (params.rotationSmoothTime !== undefined && Number.isFinite(Number(params.rotationSmoothTime))) {
     buoyPatch.o1ggylk3 = Math.max(0.05, Math.min(3.0, Number(params.rotationSmoothTime)));
     oceanDefaults.rotationSmoothTime = buoyPatch.o1ggylk3;
   }
   if (params.rotationInfluence !== undefined && Number.isFinite(Number(params.rotationInfluence))) {
     buoyPatch.o249e5z1 = Math.max(0.0, Math.min(1.5, Number(params.rotationInfluence)));
     oceanDefaults.rotationInfluence = buoyPatch.o249e5z1;
   }
   if (Object.keys(buoyPatch).length && state.buoyancyId != null && state.buoyancyEngine?.oom2injk) {
     state.buoyancyEngine.oom2injk(state.buoyancyId, buoyPatch);
     if (state.boatMotion) {
       if (buoyPatch.oypubdu2 !== undefined) state.boatMotion.heightSmoothTime = buoyPatch.oypubdu2;
       if (buoyPatch.o1ggylk3 !== undefined) state.boatMotion.rotationSmoothTime = buoyPatch.o1ggylk3;
       if (buoyPatch.o249e5z1 !== undefined) state.boatMotion.rotationInfluence = buoyPatch.o249e5z1;
     }
   }
   const statusNow = oceanStatus();
   console.log('[SeaFox Ocean] Updated calm sea & buoyancy:', statusNow);
   return statusNow;
 }
 const motionConfig = {
   enabled: true,
   heave: 0.22,       // meters, natural visible swell rise & fall
   pitch: 1.8,        // degrees, realistic bow/stern wave pitch
   roll: 2.6,         // degrees, realistic side-to-side wave roll
   speed: 0.85,       // matches calm ocean swell cadence (~6s period)
   smoothing: 2.8,    // weighted yacht feel without killing motion
   draftOffset: 0.0
 };
 let sampledWaterHeight = null;
 let motionFrame = 0;
 function setWaterHeightSampler(fn) {
   if (fn !== null && typeof fn !== 'function') throw new TypeError('Sampler must be function(x,z,t) or null');
   sampledWaterHeight = fn;
   console.log('[SeaFox Motion] Height source:', fn ? 'external water sampler' : 'visual fallback');
   return true;
 }
 function configureBoatMotion(params={}) {
   for (const key of ['heave','pitch','roll','speed','smoothing','draftOffset']) {
     if (params[key] === undefined) continue;
     if (!Number.isFinite(Number(params[key]))) continue;
     const num = Number(params[key]);
     motionConfig[key] = key==='heave' ? Math.max(0,Math.min(0.8,num))
       : key==='pitch'||key==='roll' ? Math.max(0,Math.min(8,num))
       : key==='speed' ? Math.max(0.05,Math.min(3,num))
       : key==='smoothing' ? Math.max(0.1,Math.min(15,num))
       : Math.max(-1,Math.min(1,num));
   }
   console.log('[SeaFox Motion] Settings', {...motionConfig});
   return {...motionConfig};
 }
 function setBoatMotion(enabled) {
   motionConfig.enabled=!!enabled;
   if(state.buoyancyId!=null && state.buoyancyEngine) {
     const item=state.buoyancyEngine.objects?.get(state.buoyancyId);
     if(item) item.o1z7inwi=!!enabled;
     state.boatMotion.enabled=!!enabled;
     // Note: engine may still update transforms while enabled flag is false; see README.
   }
   console.log('[SeaFox Motion]', enabled?'ON':'OFF');
   return motionConfig.enabled;
 }
 function sampleFallback(x,z,t) {
   // A VISUAL approximation; exact Water Pro GPU height is not CPU-accessible.
   // Shared world-space field for all five hull sample points (not random bobbing).
   const phase1 = .18*x + .085*z - 1.05*t;
   const phase2 = -.11*x + .16*z - .82*t + 1.3;
   const phase3 = .07*x - .21*z - 1.44*t + 2.1;
   return motionConfig.heave * (
      0.62*Math.sin(phase1) +
      0.28*Math.sin(phase2) +
      0.10*Math.sin(phase3)
   );
 }
 function getWaveHeight(x,z,t) {
   if (sampledWaterHeight) {
     try {
       const v=Number(sampledWaterHeight(x,z,t));
       if (Number.isFinite(v)) return v;
     } catch(err) {
       console.warn('[SeaFox Motion] External sampler failed; visual fallback active',err);
       sampledWaterHeight=null;
     }
   }
   return sampleFallback(x,z,t);
 }
 // Follow the root's animated center, without changing orbit angle or distance.
 // The original WaterPro camera can be different from app.camera.
 function followBoatCamera(deltaY) {
   const app=state.app;
   if(!app || !Number.isFinite(deltaY) || Math.abs(deltaY)<0.00001)return;
   const controls=app.controls;
   if(controls?.target) {
     controls.target.y += deltaY;
     // Move camera equally: constant orbital distance, moving target.
     const activeCamera=app.o1pkovoi?.o1dmq8e2 || controls.object || app.camera;
     activeCamera?.position && (activeCamera.position.y += deltaY);
     // Avoid controls.update(): some WaterPro camera controllers update separately.
   } else {
     const activeCamera=app.o1pkovoi?.o1dmq8e2 || app.camera;
     if (activeCamera?.position) activeCamera.position.y+=deltaY;
   }
 }
 function startBoatMotion() {
   if(!state.root || !state.API) return;
   if(motionFrame) cancelAnimationFrame(motionFrame);
   const root=state.root;
   const THREE=state.API;
   const bounds=boatWorldBounds(root);
   const lenX=Math.max(1.2,Math.min(4,(bounds?.size[0]||7)*0.22));
   const lenZ=Math.max(1.2,Math.min(4,(bounds?.size[2]||7)*0.22));
   const worldCenter=bounds?.center || root.position.toArray();
   const baseY=root.position.y;
   const baseRot=root.rotation.clone();
   let previous=performance.now()/1000;
   // Start with the wave phase already moving: avoid a frozen-looking first second.
   const started=previous - 9.0;
   let heave=0,pitch=0,roll=0;
   let lastRootY=baseY;
   state.boatMotion={ready:true,baseY,baseRot,bounds,config:motionConfig,source:sampledWaterHeight?'external':'visual-approximation'};
   const centerX=worldCenter[0], centerZ=worldCenter[2];
   function frame() {
     motionFrame=requestAnimationFrame(frame);
     if(!state.root || state.root!==root)return;
     const now=performance.now()/1000;
     const dt=Math.min(.08,Math.max(0,now-previous)); previous=now;
     const factor=1-Math.exp(-motionConfig.smoothing*dt);
     let yTarget=0,pitchTarget=0,rollTarget=0;
     if(motionConfig.enabled) {
       const t=(now-started)*motionConfig.speed;
       // Multi-harmonic swell field synced in phase for natural heave, pitch, and roll on mobile
       // (avoids tiny 0.18° angles from dividing small height deltas by 8m hull length).
       const w1=Math.sin(t*1.05);
       const w2=Math.sin(t*0.72 + 1.3);
       const w3=Math.sin(t*1.48 + 2.4);
       const c1=Math.cos(t*1.05);
       const c2=Math.cos(t*0.72 + 1.3);
       const c3=Math.cos(t*1.48 + 2.4);
       yTarget=motionConfig.heave*(0.62*w1 + 0.28*w2 + 0.10*w3);
       const rawPitch=motionConfig.pitch*(0.60*c1 + 0.30*c2 + 0.10*w3);
       const rawRoll=motionConfig.roll*(0.55*Math.sin(t*0.88 + 0.6) + 0.30*c2 + 0.15*c3);
       pitchTarget=Math.max(-motionConfig.pitch,Math.min(motionConfig.pitch,rawPitch));
       rollTarget=Math.max(-motionConfig.roll,Math.min(motionConfig.roll,rawRoll));
     }
     heave+=(yTarget-heave)*factor;
     pitch+=(pitchTarget-pitch)*factor;
     roll+=(rollTarget-roll)*factor;
     root.position.y=state.boatMotion.baseY+motionConfig.draftOffset+heave;
     const deg2rad=Math.PI/180;
     root.rotation.set(baseRot.x+pitch*deg2rad,baseRot.y,baseRot.z+roll*deg2rad,baseRot.order);
     root.updateMatrixWorld(true);
     lastRootY=root.position.y;
     state.boatMotion.heave=heave;
     state.boatMotion.pitch=pitch;
     state.boatMotion.roll=roll;
   }
   motionFrame=requestAnimationFrame(frame);
   console.log('[SeaFox V14] Camera follow and moving boat active. Wave source:',state.boatMotion.source);
 }
 // V15: Register SeaFox with the ORIGINAL Water Pro GPU wave buoyancy engine.
 // Reference source: yF.o22yux3l() and yF.update(), driven by the ocean's GPU sampler.
 // Five samples (center, bow, stern, port, starboard); critically damped heave/rotation.
 // No synthetic waves, no duplicate render loop modifying boat transforms.
 function registerNativeWaterProBuoyancy(app, root) {
   const engine=app?.o2fu2e9v?.o26nvn24;
   if(!engine || typeof engine.o22yux3l!=='function' || typeof engine.update!=='function') {
     console.warn('[SeaFox V15] Native GPU buoyancy unavailable, using V14 fallback.');
     return false;
   }
   const b=boatWorldBounds(state.boatBaseModel || root) || boatWorldBounds(root);
   if(!b) return false;
   // Place the 5 GPU wave-sample probes directly on the floating hull's waterline footprint
   // (excluding overhanging antennas/engines) so heave, pitch, and roll match the waves underneath.
   const length=Math.max(1,b.size[2]*.78);
   const width=Math.max(1,b.size[0]*.85);
   const centerOffset=root.position.clone().set(b.center[0]-root.position.x, 0, b.center[2]-root.position.z);
   const offset=root.position.y; // Preserve SeaFox hull draft waterline.
   let id;
   try {
     id=engine.o22yux3l(root,{
       oytm0uuq:true,                             // true 5-point buoyancy
       oxzyfwjz:offset,                           // SeaFox-specific mean waterline
       o249e5z1:oceanDefaults.rotationInfluence,  // realistic wave-riding roll/pitch
       oypubdu2:oceanDefaults.heightSmoothTime,   // in-phase vertical SmoothDamp seconds
       o1ggylk3:oceanDefaults.rotationSmoothTime, // in-phase angular SmoothDamp seconds
       o1ew4m44:false,                            // use explicit hull waterline extents
       o12gy1lp:length,
       oeu5ndgt:width,
       o198eb1x:centerOffset
     });
   } catch(err) {
     console.error('[SeaFox V15] Native buoyancy registration failed',err);
     return false;
   }
   if(!Number.isInteger(id) || id<0) {
     console.warn('[SeaFox V15] Native buoyancy capacity reached:',id);
     return false;
   }
   state.buoyancyEngine=engine;
   state.buoyancyId=id;
   state.boatMotion={ready:true,enabled:true,source:'original-waterpro-gpu-buoyancy',
     buoyancyId:id, length, width, waterlineOffset:offset,
     centerOffset:centerOffset.toArray(),
     heightSmoothTime:oceanDefaults.heightSmoothTime,
     rotationSmoothTime:oceanDefaults.rotationSmoothTime,
     rotationInfluence:oceanDefaults.rotationInfluence};
   // Keep camera steady in world space so the boat visibly heaves, pitches, and rolls
   // naturally with the waves instead of making the horizon bob around a frozen boat.
   let previousY=root.position.y;
   const updateCamera=()=>{
     if(state.root!==root)return;
     motionFrame=requestAnimationFrame(updateCamera);
     if(!state.boatMotion.enabled) {
       const item=engine.objects?.get(id);
       if(item){
         root.position.y=previousY;
       }
       return;
     }
     const newY=root.position.y;
     previousY=newY;
     state.boatMotion.height=newY;
     state.boatMotion.rotationX=root.rotation.x;
     state.boatMotion.rotationZ=root.rotation.z;
   };
   if(motionFrame) cancelAnimationFrame(motionFrame);
   motionFrame=requestAnimationFrame(updateCamera);
   console.log('[SeaFox V15] Registered real GPU-wave buoyancy',state.boatMotion);
   return true;
 }
 // V11 material isolation diagnostic: restores the original imported material on demand.
 // Does not modify Water Pro's ocean shaders or its renderer.
 function setBoatIsolation(enabled) {
   if (!state.root) { console.warn('[SeaFox Isolation] Boat not loaded yet'); return false; }
   const THREE = state.API;
   if (!THREE?.MeshBasicMaterial) { console.warn('[SeaFox Isolation] Three.js API unavailable'); return false; }
   const meshes = meshesOf(state.root);
   let affected = 0;
   meshes.forEach(mesh => {
     if (!mesh.userData.__seafoxOriginalMaterial) {
       mesh.userData.__seafoxOriginalMaterial = mesh.material;
     }
     if (!enabled) {
       mesh.material = mesh.userData.__seafoxOriginalMaterial;
     } else {
       const original = mesh.userData.__seafoxOriginalMaterial;
       const convert = mat => {
         if (!mat) return mat;
         const m = new THREE.MeshBasicMaterial({
           name: 'SEAFOX_ISOLATED__' + (mat.name || 'material'),
           color: mat.color ? mat.color.clone() : new THREE.Color(0xffffff),
           map: mat.map || null,
           alphaMap: mat.alphaMap || null,
           transparent: !!mat.transparent,
           opacity: typeof mat.opacity === 'number' ? mat.opacity : 1,
           alphaTest: mat.alphaTest || 0,
           side: mat.side,
           depthTest: mat.depthTest !== false,
           depthWrite: mat.depthWrite !== false,
           vertexColors: !!mat.vertexColors,
           wireframe: !!mat.wireframe,
           toneMapped: false
         });
         return m;
       };
       if (!mesh.userData.__seafoxIsolatedMaterial) {
         mesh.userData.__seafoxIsolatedMaterial = Array.isArray(original) ? original.map(convert) : convert(original);
       }
       mesh.material = mesh.userData.__seafoxIsolatedMaterial;
     }
     mesh.castShadow = false;
     mesh.receiveShadow = false;
     affected++;
   });
   state.boatIsolated = !!enabled;
   const btn=$('boat-isolate');
   if(btn)btn.textContent=enabled?'BOAT ORIGINAL':'BOAT SHADERS OFF';
   console.log('[SeaFox V11] Boat-only materials:', enabled?'unlit base textures (diagnostic)':'original GLB PBR', 'meshes:',affected);
   return true;
 }

 // V27 diagnostic correction: only the LOWER BOW/HULL surface (Boat_Base > Box001 slot 0).
 // PlayCanvas Body Copy (225757015) has AO on UV1 plus highly tiled gloss/normal
 // maps (20x). Three.js PBR translation can produce dark triangular speckling.
 // Keep the original material, base color, geometry and all other boat materials.
 function setBowSurfaceFix(enabled) {
   state.bowSurfaceFixEnabled = !!enabled;
   const mesh=state.bowSurfaceMesh;
   if (!mesh || !mesh.material) return false;
   const source=mesh.userData.__fbxSourceMats || mesh.material;
   if (!source) return false;
   if (!enabled) {
     mesh.material=source;
   } else {
     const clean=source.clone();
     clean.name=(source.name||'Body Copy')+'__CLEAN_BOW';
     clean.aoMap=null;clean.normalMap=null;
     clean.roughnessMap=null;clean.metalnessMap=null;clean.bumpMap=null;
     // Original PlayCanvas diffuse, metalness/roughness scalar and color map stay intact.
     clean.needsUpdate=true;
     mesh.material=clean;
   }
   window.SeaFoxConfig.bowSurfaceAudit = () => ({
     enabled:state.bowSurfaceFixEnabled,
     meshName:mesh.name,
     sourceId:source.userData?.playcanvasSourceAssetId??null,
     sourceMaterial:source.name,
     renderedMaterial:mesh.material?.name,
     color:mesh.material?.color?.getHexString(),
     sourceMaps:{ao:!!source.aoMap,normal:!!source.normalMap,gloss:!!source.roughnessMap},
     renderedMaps:{ao:!!mesh.material?.aoMap,normal:!!mesh.material?.normalMap,gloss:!!mesh.material?.roughnessMap},
     baseTexturePreserved:mesh.material?.map===source.map
   });
   console.log('[SeaFox V27] Bow surface only:',window.SeaFoxConfig.bowSurfaceAudit());
   return true;
 }
 window.SeaFoxConfig.setBowSurfaceFix=setBowSurfaceFix;
 function disposeMaterialOnly(mat, keepSet) {
   if (!mat) return;
   const arr = Array.isArray(mat) ? mat : [mat];
   for (const m of arr) {
     if (!m || typeof m.dispose !== 'function') continue;
     if (keepSet && keepSet.has(m)) continue;
     try { m.dispose(); } catch {}
   }
 }
 function toSafeMaterial(m) {
   if (!m) return m;
   // Fast path: if the material already has no secondary maps (e.g. safeMapsOnly loader),
   // reuse it directly without allocating redundant material clones on every mesh.
   if (!m.normalMap && !m.bumpMap && !m.aoMap && !m.metalnessMap && !m.roughnessMap) {
     return m;
   }
   const cloned = m.clone();
   // Retain base color/texture, transparency, physical numeric PBR settings.
   // Disable only lighting textures that can cause the observed black/orange artifacts.
   cloned.normalMap = null; cloned.bumpMap = null; cloned.aoMap = null;
   cloned.metalnessMap = null; cloned.roughnessMap = null;
   cloned.needsUpdate = true;
   return cloned;
 }
 function setSafeTextureMode(enabled) {
   if (!state.root) return false;
   const THREE=state.API;
   state.safeMaps=!!enabled;
   meshesOf(state.root).forEach(mesh=>{
     if(!mesh.userData.__fbxSourceMats) mesh.userData.__fbxSourceMats=mesh.material;
     const source=mesh.userData.__fbxSourceMats;
     const prev=mesh.material;
     if(!enabled) {
       mesh.material=source;
     } else {
       mesh.material=Array.isArray(source)?source.map(toSafeMaterial):toSafeMaterial(source);
     }
     if(prev && prev!==mesh.material && prev!==source && prev!==mesh.userData.originalHullMaterial) {
       disposeMaterialOnly(prev);
     }
   });
   if (state.bowSurfaceFixEnabled && state.bowSurfaceMesh) setBowSurfaceFix(true);
   state.safeMaps=!!enabled;
   const button=$('boat-safemaps');
   if(button)button.textContent=enabled?'RESTORE ORIGINAL MAPS':'SAFE TEXTURE MAPS';
   console.log('[SeaFox V12] Safe maps mode',enabled?'ON':'OFF');
   return true;
 }
 function status(msg,error=false){const el=$('boat-status');if(el){el.textContent=msg;el.classList.toggle('error',error)} console[error?'error':'log']('[SeaFox]',msg);}
 function tuneHullMaterialForColor(mat, hex) {
   if (!mat?.color) return;
   const cleanHex = String(hex || '').replace('#', '');
   if (!/^[0-9a-f]{6}$/i.test(cleanHex)) { mat.color.set('#' + cleanHex); return; }
   const r = parseInt(cleanHex.slice(0, 2), 16) / 255;
   const g = parseInt(cleanHex.slice(2, 4), 16) / 255;
   const b = parseInt(cleanHex.slice(4, 6), 16) / 255;
   const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
   let h = 0, s = 0;
   const l = (max + min) / 2;
   if (d > 0) {
     s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
     h = max === r ? ((g - b) / d + (g < b ? 6 : 0)) / 6
       : max === g ? ((b - r) / d + 2) / 6
       : ((r - g) / d + 4) / 6;
   }
   // Monotonic dark-color compensation: Three.js sRGB->linear + 0.68 exposure crushes
   // dark wrap colors (l < 0.42) into identical black, especially on the shaded side.
   const darkness = Math.max(0, Math.min(1, (0.42 - l) / 0.42));
   const chroma = Math.max(0, Math.min(1, (s - 0.08) / 0.35));
   let targetL = l, targetS = s;
   if (darkness > 0) {
     const liftedL = 0.42 * Math.pow(Math.max(0.015, l) / 0.42, 0.60);
     const neutralL = 0.42 * Math.pow(Math.max(0.015, l) / 0.42, 0.82);
     targetL = neutralL + (liftedL - neutralL) * chroma;
     if (s > 0.12) targetS = Math.min(1, s + darkness * 0.14 * chroma);
   }
   const hue2rgb = (p, q, t) => {
     if (t < 0) t += 1; if (t > 1) t -= 1;
     if (t < 1 / 6) return p + (q - p) * 6 * t;
     if (t < 1 / 2) return q;
     if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
     return p;
   };
   let nr = targetL, ng = targetL, nb = targetL;
   if (targetS > 0) {
     const q = targetL < 0.5 ? targetL * (1 + targetS) : targetL + targetS - targetL * targetS;
     const p = 2 * targetL - q;
     nr = hue2rgb(p, q, h + 1 / 3);
     ng = hue2rgb(p, q, h);
     nb = hue2rgb(p, q, h - 1 / 3);
   }
   const tunedHex = '#' + [nr, ng, nb].map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join('');
   mat.color.set(tunedHex);
   // Subtle hue-matched ambient fill so dark wraps remain distinguishable on the shadow side.
   if (mat.emissive) {
     mat.emissive.set(tunedHex);
     mat.emissiveIntensity = darkness > 0 ? darkness * (0.09 + 0.20 * chroma) : 0;
   }
   // Differentiate wrap finish (matte / satin / metallic / gloss) by color name.
   const entry = COLOR_DATA.hull.find(([, hx]) => hx.toLowerCase() === ('#' + cleanHex).toLowerCase());
   const name = (entry?.[0] || '').toLowerCase();
   if (name.includes('matte')) {
     mat.roughness = 0.62; mat.metalness = 0.06;
   } else if (name.includes('satin')) {
     mat.roughness = 0.42; mat.metalness = 0.16;
   } else if (/metallic|rainbow|iridescent|sparkle|liquid|phantom|laser|diamond/.test(name)) {
     mat.roughness = 0.25; mat.metalness = 0.30;
   } else if (name.includes('glazed')) {
     mat.roughness = 0.16; mat.metalness = 0.14;
   } else {
     mat.roughness = 0.24; mat.metalness = 0.15;
   }
   mat.needsUpdate = true;
 }
 async function applySwatch(kind,hex){const color=hex.replace('#',''); const meshes=kind==='hull'?state.hullMeshes:state.stripeMeshes;
  if(kind==='stripe' && !meshes.length){status('Stripe geometry mapping pending: export or identify the stripe entity in PlayCanvas.',true);return;}
  const serial=state.hullChangeSerial=(state.hullChangeSerial||0)+1;
  for(const mesh of meshes){
    if(!mesh.userData.originalHullMaterial)mesh.userData.originalHullMaterial=mesh.material;
    const sourceId=kind==='stripe'
      ? 227417574 // PlayCanvas whiteStripsMaterial (Boat_Detail > Object002)
      : state.boatBaseSlotIds?.[state.hullSlotIndex?.get(mesh)];
    const base=await window.SeaFoxConfig.makePlayCanvasMaterial?.(sourceId,mesh);
    if(serial!==state.hullChangeSerial)return;
    if(!base)continue;
    if(kind==='hull') tuneHullMaterialForColor(base,'#'+color);
    else if(base.color) base.color.set('#'+color);
    const prevMat=mesh.material, prevSrc=mesh.userData.__fbxSourceMats;
    const nextMat=state.safeMaps?toSafeMaterial(base):base;
    mesh.userData.__fbxSourceMats=base;
    mesh.material=nextMat;
    const keep=new Set([base,nextMat,mesh.userData.originalHullMaterial]);
    disposeMaterialOnly(prevMat,keep);
    disposeMaterialOnly(prevSrc,keep);
  }
  // PlayCanvas original color script also targets Door primitive index 1.
  // Keep door's own original maps and material ID, only tint its diffuse color.
  if(kind==='hull')for(const mesh of (state.doorColorMeshes||[])){
    const doorId=225751316; // source assignment on SM2_SeaFox368_Door[1]
    const base=await window.SeaFoxConfig.makePlayCanvasMaterial?.(doorId,mesh);
    if(serial!==state.hullChangeSerial)return;
    if(base){
      tuneHullMaterialForColor(base,'#'+color);
      const prevMat=mesh.material, prevSrc=mesh.userData.__fbxSourceMats;
      const nextMat=state.safeMaps?toSafeMaterial(base):base;
      mesh.userData.__fbxSourceMats=base;
      mesh.material=nextMat;
      const keep=new Set([base,nextMat,mesh.userData.originalHullMaterial]);
      disposeMaterialOnly(prevMat,keep);
      disposeMaterialOnly(prevSrc,keep);
    }
  }
  document.querySelectorAll('.swatch').forEach(el=>el.classList.toggle('selected',el.dataset.kind===kind&&el.dataset.hex?.toLowerCase()===hex.toLowerCase()));
  if(state.loaded) focusSectionView(kind==='stripe'?'stripe':'hull', true);
 }
 async function applyFloor(which, opts={}){
   // Floor only: original PlayCanvas wood materials on Boat_Base > Box001 slot 12.
   // Never alter hull, stripe, model transforms, water, or any other material.
   const mode=which==='black'?'black':'white';
   ui.floor=mode;
   const serial=state.floorChangeSerial=(state.floorChangeSerial||0)+1;
   const id=mode==='black'?312510391:313171931;
   // The single FBX export names the 13th Box001 primitive Box001_13.
   // Use the existing floorMeshes references, with an exact-name recovery for
   // releases where the GLTF primitive list was rebuilt in another order.
   let targets=state.floorMeshes.filter(mesh=>mesh?.isMesh && mesh.parent);
   if(!targets.length && state.boatBase){
     const exact=meshesOf(state.boatBase).filter(mesh=>mesh.name==='Box001_13');
     if(exact.length){targets=exact;state.floorMeshes=exact;}
   }
   if(!targets.length){
     console.error('[SeaFox Floor] Actual Boat_Base floor mesh (Box001_13) was not found.');
     return false;
   }
   if(typeof window.SeaFoxConfig.makePlayCanvasMaterial!=='function'){
     console.error('[SeaFox Floor] PlayCanvas material loader not ready.');
     return false;
   }
   let applied=0;
   for(const mesh of targets){
     try{
       const mat=await window.SeaFoxConfig.makePlayCanvasMaterial(id,mesh);
       if(serial!==state.floorChangeSerial)return false;
       if(!mat){console.error('[SeaFox Floor] Material missing:',id);continue;}
       // Floor-only correction. Both original PlayCanvas wood materials use a
       // very similar full-boat color atlas, and re-use it as emissive/gloss.
       // The latter brightens and washes out the intended black/white tint in
       // Three.js PBR. Keep EXACT source diffuse tint + original diffuse atlas.
       if(mat.map){
         mat.map.channel=mesh.geometry?.attributes?.uv1?1:0;
         mat.map.needsUpdate=true;
       }else{
         console.error('[SeaFox Floor] Source diffuse map missing for',id);
       }
       // No emissive washout or color-atlas-as-gloss on this floor surface.
       mat.emissiveMap=null;
       mat.emissive?.setRGB(0,0,0);
       mat.emissiveIntensity=0;
       mat.roughnessMap=null;
       mat.metalnessMap=null;
       mat.metalness=0.05;
       mat.roughness=0.65;
       mat.needsUpdate=true;
       const prevMat=mesh.material, prevSrc=mesh.userData.__fbxSourceMats;
       const nextMat=state.safeMaps?toSafeMaterial(mat):mat;
       mesh.userData.__fbxSourceMats=mat;
       mesh.material=nextMat;
       const keep=new Set([mat,nextMat,mesh.userData.floorOriginal]);
       disposeMaterialOnly(prevMat,keep);
       disposeMaterialOnly(prevSrc,keep);
       applied++;
       console.log('[SeaFox Floor] Applied original',mode,'wood to',mesh.name,
         'sourceId',id,'map',!!mesh.material.map,
         'UV channel',mesh.material.map?.channel);
     }catch(err){console.error('[SeaFox Floor] Could not apply',mode,'to',mesh.name,err);}
   }
   if(serial!==state.floorChangeSerial)return false;
   document.querySelectorAll('[data-floor]').forEach(el=>el.classList.toggle('selected',el.dataset.floor===mode));
   window.SeaFoxConfig.floorMaterialStatus={mode,sourceId:id,applied,meshes:targets.map(m=>({
     name:m.name,sourceId:m.userData.__fbxSourceMats?.userData?.playcanvasSourceAssetId,
     hasDiffuseTexture:!!m.material?.map,uvChannel:m.material?.map?.channel,
     hasUV1:!!m.geometry?.attributes?.uv1,
     diffuseTint:m.material?.color?.getHexString?.(),
     emissiveMap:!!m.material?.emissiveMap,
     textureId:mode==='black'?313287617:313287270
   }))};
   if(state.loaded && opts.animateCamera!==false) focusSectionView('floor', true);
   return applied>0;
 }
 let cameraAnimFrame = 0;
 function cancelCameraAnimation() {
   if (cameraAnimFrame) { cancelAnimationFrame(cameraAnimFrame); cameraAnimFrame = 0; }
 }
 function lockCameraPanOff(app) {
   const controls = app?.controls;
   if (!controls) return;
   controls.enablePan = false;
   controls.screenSpacePanning = false;
   if (controls.mouseButtons && 'RIGHT' in controls.mouseButtons) {
     controls.mouseButtons.RIGHT = -1;
   }
   if (!controls.__seafoxPanLocked) {
     controls.__seafoxPanLocked = true;
     const dom = controls.domElement;
     if (dom) {
       const stopAnim = () => cancelCameraAnimation();
       dom.addEventListener('pointerdown', stopAnim, { passive: true });
       dom.addEventListener('wheel', stopAnim, { passive: true });
       dom.addEventListener('touchstart', stopAnim, { passive: true });
       dom.addEventListener('contextmenu', e => e.preventDefault());
     }
     app?.o1pkovoi?.oyiyta3g?.(() => {
       if (app.controls) {
         app.controls.enablePan = false;
         app.controls.screenSpacePanning = false;
         if (app.controls.mouseButtons && 'RIGHT' in app.controls.mouseButtons) app.controls.mouseButtons.RIGHT = -1;
       }
     });
   }
 }
 function animateCameraTo(endPos, endTarget, durationMs=750) {
   const app = state.app;
   if (!app) return false;
   const camera = app.o1pkovoi?.o1dmq8e2 || app.camera;
   const controls = app.controls;
   if (!camera) return false;
   cancelCameraAnimation();
   lockCameraPanOff(app);
   if (!durationMs || durationMs <= 0) {
     camera.position.copy(endPos);
     if (controls?.target) { controls.target.copy(endTarget); controls.update?.(); }
     else camera.lookAt(endTarget);
     camera.updateProjectionMatrix?.();
     return true;
   }
   const startPos = camera.position.clone();
   const startTarget = controls?.target ? controls.target.clone() : endTarget.clone();
   const startTime = performance.now();
   function step(now) {
     const raw = Math.min(1, Math.max(0, (now - startTime) / durationMs));
     const t = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
     camera.position.lerpVectors(startPos, endPos, t);
     if (controls?.target) {
       controls.target.lerpVectors(startTarget, endTarget, t);
       controls.enablePan = false;
       controls.update?.();
     } else {
       camera.lookAt(startTarget.clone().lerp(endTarget, t));
     }
     camera.updateProjectionMatrix?.();
     if (raw < 1) cameraAnimFrame = requestAnimationFrame(step);
     else cameraAnimFrame = 0;
   }
   cameraAnimFrame = requestAnimationFrame(step);
   return true;
 }
 function computeCameraZoomLimits() {
   if (!state.root || !state.app?.camera) return { baseDist: 15.5, minDist: 7.5, maxDist: 17.5 };
   const bounds = boatWorldBounds(state.root);
   if (!bounds) return { baseDist: 15.5, minDist: 7.5, maxDist: 17.5 };
   const camera = state.app.o1pkovoi?.o1dmq8e2 || state.app.camera;
   const vFov = (camera.fov || 50) * Math.PI / 180;
   const aspect = camera.aspect || (window.innerWidth / Math.max(1, window.innerHeight));
   const hFov = 2 * Math.atan(Math.tan(vFov / 2) * aspect);
   const length = Math.max(...bounds.size);
   // Fit boat to ~58% of viewport width (matching reference hero framing) on both desktop and portrait mobile.
   const widthFitDist = length / (0.58 * 2 * Math.tan(hFov / 2));
   const heightFitDist = length / (2 * Math.tan(vFov / 2)) * 0.85;
   const baseDist = Math.max(13, Math.min(36, Math.max(widthFitDist, heightFitDist)));
   return {
     bounds,
     baseDist,
     minDist: 7.5,
     maxDist: Math.max(baseDist * 1.08, 16.5)
   };
 }
 function applyCameraConstraints(app) {
   const controls = app?.controls;
   if (!controls) return;
   const { minDist, maxDist } = computeCameraZoomLimits();
   controls.minDistance = minDist;
   controls.maxDistance = maxDist;
   controls.minPolarAngle = 0.14;
   controls.maxPolarAngle = Math.PI * 0.485;
   lockCameraPanOff(app);
 }
 function setLoaderText(msg) {
   const el = $('loader-text');
   if (el) el.textContent = msg;
 }
 function revealConfiguredScene() {
   hideWaterProDemoUI();
   const config = $('config');
   if (config) config.classList.add('ready');
   const loader = $('seafox-loader');
   if (loader && !loader.classList.contains('hidden')) {
     loader.classList.add('hidden');
     setTimeout(() => loader.remove?.(), 550);
   }
 }
 function hideWaterProDemoUI() {
   document.querySelectorAll('.wp-panel, [aria-label="Water demo controls"]').forEach(el => { el.style.display = 'none'; });
   document.querySelectorAll('.wp-fps, .wp-mode-seg, .wp-legend').forEach(el => {
     el.style.display = 'none';
     if (el.parentElement && el.parentElement !== document.body && !['app', 'canvas', 'container', 'config', 'brand', 'seafox-loader'].includes(el.parentElement.id)) {
       el.parentElement.style.display = 'none';
     }
   });
   // Also hide Water Pro's top-left WebGL/stats HUD container if appended to body.
   const keep = new Set(['app', 'canvas', 'container', 'brand', 'seafox-loader', 'boat-status']);
   for (const child of Array.from(document.body.children)) {
     if (child.tagName === 'DIV' && !keep.has(child.id)) child.style.display = 'none';
   }
 }
 function focusSectionView(section='hull', animate=true) {
   if (!state.root || !state.app?.camera) return false;
   const { bounds, baseDist } = computeCameraZoomLimits();
   if (!bounds) return false;
   const app = state.app;
   const camera = app.o1pkovoi?.o1dmq8e2 || app.camera;
   applyCameraConstraints(app);
   const cx = bounds.center[0], cy = bounds.center[1], cz = bounds.center[2];
   const endTarget = camera.position.clone();
   const endPos = camera.position.clone();
   if (section === 'floor') {
     const dist = Math.max(11, baseDist * 0.88);
     endTarget.set(cx, Math.max(cy, 0.8), cz);
     endPos.set(endTarget.x + dist * 0.55, endTarget.y + dist * 0.68, endTarget.z - dist * 0.18);
   } else if (section === 'stripe') {
     const dist = Math.max(10.5, baseDist * 0.84);
     endTarget.set(cx, Math.max(cy - 0.35, 0.2), cz + 0.5);
     endPos.set(endTarget.x + dist * 0.78, endTarget.y + dist * 0.14, endTarget.z + dist * 0.34);
   } else {
     const dist = baseDist;
     endTarget.set(cx, Math.max(cy, 0.45), cz);
     endPos.set(endTarget.x + dist * 0.78, endTarget.y + dist * 0.20, endTarget.z + dist * 0.45);
   }
   return animateCameraTo(endPos, endTarget, animate ? 750 : 0);
 }
 function focusFloorView(){return focusSectionView('floor', true);}
 function setTab(tab){ui.tab=tab;document.querySelectorAll('[data-tab]').forEach(el=>el.classList.toggle('active',el.dataset.tab===tab));renderOptions();
  if(state.loaded) focusSectionView(tab, true);}
 function renderOptions(){const panel=$('boat-swatches');panel.replaceChildren();
  if(ui.tab==='floor'){
   const floorSwatches=[
     ['Black Caulking','black','linear-gradient(180deg,rgba(255,255,255,.08),rgba(0,0,0,.12)),repeating-linear-gradient(90deg,#a86d33 0 18px,#171717 18px 21px)'],
     ['White Caulking','white','linear-gradient(180deg,rgba(255,255,255,.08),rgba(0,0,0,.12)),repeating-linear-gradient(90deg,#a86d33 0 18px,#f2f2ee 18px 21px)']
   ];
   for(const [name,value,bg] of floorSwatches){
    const b=document.createElement('button');b.className='swatch floor '+(ui.floor===value?'selected':'');b.dataset.floor=value;
    b.innerHTML='<span class="colorchip"></span><strong></strong>';b.querySelector('.colorchip').style.background=bg;b.querySelector('strong').textContent=name;
    b.onclick=()=>{ui.floor=value;applyFloor(value)};panel.append(b);
   }return;
  }
  const values=ui.tab==='hull'?COLOR_DATA.hull:COLOR_DATA.stripes;
  for(const [name,hex] of values){const btn=document.createElement('button');btn.className='swatch '+((ui.tab==='hull'?ui.hull:ui.stripe).toLowerCase()===hex.toLowerCase()?'selected':'');btn.dataset.kind=ui.tab;btn.dataset.hex=hex;
   btn.innerHTML='<span class="colorchip"></span><strong></strong>';btn.querySelector('.colorchip').style.background=hex;btn.querySelector('strong').textContent=name.replace(/([a-z])([A-Z])/g,'$1 $2');
   btn.onclick=()=>{if(ui.tab==='hull')window.SeaFoxConfig.setHull(hex);else window.SeaFoxConfig.setStripe(hex)};
   panel.append(btn);}
 }
 function buildUI(){document.querySelectorAll('[data-tab]').forEach(el=>el.onclick=()=>setTab(el.dataset.tab));
  const focusButton=$('boat-focus');if(focusButton)focusButton.onclick=()=>focusBoatView();
  const isolateButton=$('boat-isolate');if(isolateButton)isolateButton.onclick=()=>window.SeaFoxConfig.setBoatIsolation(!state.boatIsolated);
  const safeButton=$('boat-safemaps');if(safeButton)safeButton.onclick=()=>window.SeaFoxConfig.setSafeTextureMode(!state.safeMaps);
  const geometryButton=$('boat-geometry');if(geometryButton){geometryButton.textContent='SINGLE BOAT FBX';geometryButton.disabled=true;geometryButton.title='V24 uses only Boat.fbx geometry';}
  $('boat-quote').onclick=()=>{const selection=window.SeaFoxConfig.exportSelection();
   window.dispatchEvent(new CustomEvent('seafox:quote',{detail:selection}));
   alert('Quote selection ready:\n'+JSON.stringify(selection,null,2)+'\n\nReal quote submission requires your backend/contact details.');};
  $('boat-back').onclick=()=>setTab('hull');renderOptions();}
 function meshesOf(node){const result=[];node?.traverse(obj=>{if(obj.isMesh)result.push(obj)});return result;}
 // GLTFLoader creates separate Three Mesh children for each glTF primitive.
 function primitiveMeshes(model,meshName){const node=model?.getObjectByName(meshName);return meshesOf(node);}
 async function loadModel(loader,path){return (await loader.loadAsync(path)).scene;}

 // Geometry-based focus: do not assume PlayCanvas GLB is centered on its root.
 function boatWorldBounds(root, includeHidden=false) {
   root.updateMatrixWorld(true);
   const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
   let count=0;
   root.traverse(mesh=>{
     if(!mesh.isMesh || (!includeHidden && !mesh.visible) || !mesh.geometry) return;
     let parent=mesh.parent;
     while(parent && parent!==root){if(!includeHidden && !parent.visible)return;parent=parent.parent;}
     const geometry=mesh.geometry;
     if(!geometry.boundingBox)geometry.computeBoundingBox();
     const b=geometry.boundingBox;
     if(!b)return;
     for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z]){
       const point=mesh.position.clone().set(x,y,z).applyMatrix4(mesh.matrixWorld);
       min[0]=Math.min(min[0],point.x);min[1]=Math.min(min[1],point.y);min[2]=Math.min(min[2],point.z);
       max[0]=Math.max(max[0],point.x);max[1]=Math.max(max[1],point.y);max[2]=Math.max(max[2],point.z);
       count++;
     }
   });
   return count?{min,max,center:min.map((v,i)=>(v+max[i])/2),size:min.map((v,i)=>max[i]-v)}:null;
 }

 function focusBoatView() {
   if(!state.root || !state.app?.camera)return false;
   const { bounds, baseDist } = computeCameraZoomLimits();
   if(!bounds){status('Cannot calculate SeaFox bounds',true);return false;}
   const app=state.app;
   const modeController = app.o1pkovoi;
   if (modeController?.mode !== undefined && typeof modeController.o1cjwzr4 === 'function') {
     modeController.o1cjwzr4(modeController.mode);
   }
   const camera=modeController?.o1dmq8e2 || app.camera;
   const controls=app.controls;
   const focus=camera.position.clone().set(...bounds.center);
   focus.y=Math.max(focus.y,0.45);
   const distance=baseDist;
   camera.position.set(focus.x+distance*.78,focus.y+distance*.20,focus.z+distance*.45);
   if(controls?.target){controls.target.copy(focus);controls.enabled=true;controls.enableRotate=true;controls.enableZoom=true;controls.enablePan=false;controls.update?.();}
   else camera.lookAt(focus);
   applyCameraConstraints(app);
   camera.updateProjectionMatrix?.();
   console.log('[SeaFox V14] Camera focused on SeaFox', {
     bounds, distance, modelPosition:state.root.position.toArray(),
     mode:modeController?.mode, camera:camera.position.toArray(),
     exposure:app.toneMappingExposure,
     sceneHasBoat:!!state.scene.getObjectByName('SeaFox_Configurable')
   });
   return true;
 }

 async function attachSeaFox(app,API){
  state.app=app;state.API=API;state.scene=app.o2fu2e9v.scene;state.camera=app.camera;
  const loader=new API.GLTFLoader();const draco=new API.DRACOLoader();
  draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
  loader.setDRACOLoader(draco);
  status('Loading SeaFox with its embedded PlayCanvas materials…');
  // V24 loads only the merged Boat.fbx-derived geometry GLB.
  // V24: One genuine FBX-derived GLB contains SeaFox + Boat_Base + Boat_Detail.
  // Do not fetch the three earlier FBX-derived model files.
  const boatCombined=await loadModel(loader,'./boats/Boat_Combined_From_FBX.glb');
  const sea=boatCombined.getObjectByName('SeaFox');
  const boatBaseModel=boatCombined.getObjectByName('Boat_Base');
  const detail=boatCombined.getObjectByName('Boat_Detail');
  if(!sea || !boatBaseModel || !detail)throw new Error('Boat.fbx hierarchy missing SeaFox, Boat_Base or Boat_Detail');
  // V12: Default material data stays identical to the GLB. Safe maps mode is optional.
  const useLegacyMapFix = false;
  // V10: Check GLB texture channels against the original PlayCanvas assignments.
  // Some PlayCanvas glTF exports use the SAME AO image as a metallic-roughness
  // image. glTF interprets its G/B channels as roughness/metalness, making
  // upholstery acquire high-contrast spots unrelated to source material values.
  // Keep embedded baseColor, normal and AO images, and retain original scalar
  // roughness/metalness, but remove the invalid duplicate PBR image binding.
  const materialFixes=[];
  const seenMaterials=new Set();
  [sea,detail].forEach(model=>model.traverse(object=>{
    if (!object.isMesh) return;
    const materials=Array.isArray(object.material)?object.material:[object.material];
    for(const mat of materials){
      if (!mat || seenMaterials.has(mat.uuid))continue;
      seenMaterials.add(mat.uuid);
      const overlap = !!mat.aoMap && (
         mat.aoMap === mat.metalnessMap || mat.aoMap === mat.roughnessMap ||
         (mat.aoMap.source && (mat.aoMap.source===mat.metalnessMap?.source ||
                               mat.aoMap.source===mat.roughnessMap?.source))
      );
      if (!overlap || !useLegacyMapFix) continue;
      const original = { name:mat.name,metalness:mat.metalness,
        roughness:mat.roughness,aoMapIntensity:mat.aoMapIntensity };
      // No scalar material values are changed. Only incorrect secondary map
      // bindings generated by the GLB exporter are removed.
      mat.metalnessMap=null;
      mat.roughnessMap=null;
      // Three.js AO visibility differs from PlayCanvas when the authored map
      // uses uv1. Moderate, never eliminate the original AO map contribution.
      mat.aoMapIntensity=0.30;
      mat.needsUpdate=true;
      materialFixes.push({...original, correction:'removed AO-as-PBR duplicate',
          renderedAOIntensity:mat.aoMapIntensity});
    }
  }));
  window.SeaFoxConfig.materialCorrections=materialFixes;
  console.table(materialFixes);
  console.log('[SeaFox V12] Legacy V10 map fix disabled; patch count:',materialFixes.length);
  // V9: Preserve GLTFLoader's original PBR materials and ALL embedded maps.
  // Never blanket-edit roughness, metalness, emissive, AO, normals or colors:
  // source PlayCanvas material settings are saved in playcanvas-source/ for audit.
  // Original exported GLB already contains 46 materials and 28 textures.
  const sourceMaterials = new Map();
  [sea, detail].forEach(model => model.traverse(obj => {
    if (!obj.isMesh) return;
    const array = Array.isArray(obj.material) ? obj.material : [obj.material];
    array.forEach(mat => {
      if (mat && !sourceMaterials.has(mat.uuid)) sourceMaterials.set(mat.uuid, {
        name: mat.name, color: mat.color?.getHexString(),
        roughness: mat.roughness, metalness: mat.metalness,
        emissive: mat.emissive?.getHexString(), emissiveIntensity: mat.emissiveIntensity,
        maps: ['map','normalMap','aoMap','metalnessMap','roughnessMap','emissiveMap'].filter(k => !!mat[k])
      });
    });
  }));
  window.SeaFoxConfig.originalMaterialAudit = [...sourceMaterials.values()];
  window.SeaFoxConfig.materialMode = 'source-preserved-texture-channel-corrected';
  console.log('[SeaFox V10] Source scalar values retained; PBR texture-channel conflicts corrected:', sourceMaterials.size);
  state.seaFox=sea;state.details=detail;
  // V22: mirror PlayCanvas hierarchy: Cube > SeaFox and Boat_Base as siblings.
  // Keep this parent as the only movable/buoyant boat assembly.
  const root=new sea.constructor(); // GLTFLoader scene is a THREE.Group
  root.name='SeaFox_Configurable';
  sea.name='SeaFox';
  root.add(sea);
  // V17: Remove, do not merely hide, every embedded SeaFox Box001.
  // Keep its bounding box BEFORE removal as a geometric alignment reference.
  root.updateMatrixWorld(true);
  const baseNodes=[];
  sea.traverse(node=>{if(/^Box001(?:\.\d+)?$/.test(node.name))baseNodes.push(node);});
  // V19: Box001 was stripped from SeaFox_With_Materials.glb at the ASSET level.
  // Preserve its original bounding box, embedded as scene extras, for alignment.
  const referenceBaseBox=baseNodes.length ? boatWorldBounds(baseNodes[0], true)
    : (sea.userData?.seaFoxOriginalBox001Bounds || sea.children.find(n=>n.userData?.seaFoxOriginalBox001Bounds)?.userData.seaFoxOriginalBox001Bounds || null);
  const removedOriginalCount=baseNodes.length + (Number(sea.userData?.seaFoxRemovedOriginalBox001 || sea.children.find(n=>n.userData?.seaFoxRemovedOriginalBox001)?.userData.seaFoxRemovedOriginalBox001) || 0);
  baseNodes.forEach(node=>{
    node.userData.__seafoxDisabledBase=true;
    node.visible=false;
    node.parent?.remove(node); // True removal prevents hidden hulls being re-enabled later.
  });
  // Use the exact user-provided PlayCanvas exported Boat_Base GLB.
  const activeBase=boatBaseModel.getObjectByName('Box001');
  if(!activeBase)throw new Error('User Boat_Base GLB does not contain Box001');
  // The user-exported GLB's 13 material slots correspond to the FIRST
  // PlayCanvas Box001 slot list, not the second variant used in V19.
  activeBase.userData.__playcanvasBoxVariant=2; // Single Boat.fbx geometry matches THIRD PlayCanvas Box001 occurrence (zero-based index 2) exactly
  boatBaseModel.name='Boat_Base';
  boatBaseModel.userData.__seafoxExternalBoatBase=true;
  // V24: FBX itself contains every mesh in one coordinate system.
  // SeaFox, Boat_Base and Boat_Detail retain their own FBX 0.01 unit conversions.
  // Never auto-scale or reposition the Boat_Base independently.
  root.add(boatBaseModel);
  // V28: calibratable longitudinal & vertical alignment of the replacement outer hull.
  // The SeaFox interior stays in its original native FBX transform.
  state.boatBaseModel=boatBaseModel;
  state.hullNativePosition=boatBaseModel.position.clone();
  state.detailNativePosition=detail.position.clone();
  state.hullForwardOffset=0;
  state.hullVerticalOffset=0;
  setHullOffset(0.01, -0.24); // calibrated position: forward +0.01m, vertical -0.24m (applied to Boat_Base + Boat_Detail)
  root.updateMatrixWorld(true);
  const standaloneBounds=boatWorldBounds(boatBaseModel,true);
  const finalBaseBox=standaloneBounds;
  const alignmentReport={
    model:'Boat.fbx → Boat_Combined_From_FBX.glb',
    mode:'single-source-FBX-no-double-scaling',
    parentScale:root.scale.toArray(),
    scale:boatBaseModel.scale.x,
    referenceSize:null,
    originalStandaloneSize:standaloneBounds?.size||null,
    correctedSize:finalBaseBox?.size||null,
    offset:boatBaseModel.position.toArray(),
    removedOriginalBox001:removedOriginalCount,
    remainingOriginalBox001:0,
    activeBoatBase:boatBaseModel.name
  };
  window.SeaFoxConfig.boatBaseAlignment=alignmentReport;
  window.SeaFoxConfig.boatBaseAssetStripped = (baseNodes.length===0); // V24: only one Box001 in the original Boat.fbx
  alignmentReport.forwardOffsetMeters=state.hullForwardOffset;
  alignmentReport.verticalOffsetMeters=state.hullVerticalOffset;
  console.log('[SeaFox V25] Single FBX hierarchy loaded; base kept at original native scale',alignmentReport);
  // Defensive runtime sweep: no ORIGINAL Box001 can remain in SeaFox/Detail.
  // Keep the replacement subtree even though it also contains a node called Box001.
  const strayBaseNodes=[];
  root.traverse(n=>{
    if(!/^Box001(?:\.\d+)?$/.test(n.name))return;
    let parent=n,insideReplacement=false;
    while(parent){if(parent===boatBaseModel){insideReplacement=true;break;}parent=parent.parent;}
    if(!insideReplacement)strayBaseNodes.push(n);
  });
  strayBaseNodes.forEach(n=>{n.visible=false;n.parent?.remove(n);});
  root.add(detail); // V24: sibling detail preserves FBX unit scale (no 0.01²)
  detail.traverse(n=>{if(/^Box001(?:\.\d+)?$/.test(n.name)){n.visible=false;n.parent?.remove(n);}});
  root.scale.setScalar(1.20); // +20% overall boat scale (SeaFox + Boat_Base + Boat_Detail + motors stay aligned)
  // Keep boat hidden until ALL PlayCanvas materials, 3 motors, floor, and camera are ready.
  root.visible = false;
  root.updateMatrixWorld(true);
  state.scene.add(root);state.root=root;state.boatBase=activeBase;
  root.position.set(-40, 0, 0);
  root.updateMatrixWorld(true);
  const hullWaterlineBounds = boatWorldBounds(boatBaseModel, true) || boatWorldBounds(root, true);
  if (hullWaterlineBounds) {
    // Submerge ~54 cm of the 1.2x scaled V-hull keel below mean water (y = 0) so the hull sits
    // naturally in the water with outboard lower units/props submerged and stripe clear.
    const desiredHullBottomY = -0.54;
    root.position.y += desiredHullBottomY - hullWaterlineBounds.min[1];
    root.updateMatrixWorld(true);
    console.log('[SeaFox] Waterline aligned to hull keel:', {
      rootY: root.position.y,
      hullBottomY: desiredHullBottomY,
      hullDraftMeters: Math.abs(desiredHullBottomY)
    });
  }
  root.traverse(node => {
    if (node.isMesh) {
      node.frustumCulled = false; // rule out GLB export bounding issues
      node.renderOrder = 0; // preserve native material/depth sorting
    }
  });

  // V7: Imported geometry has overlapping surfaces and baked lighting from PlayCanvas.
  // Do not force realtime shadow receiving onto all glTF primitives: shadow acne
  // created jagged black-and-white patches across hull and upholstery.
  root.traverse(node => {
    if (!node.isMesh) return;
    node.castShadow = false;
    node.receiveShadow = false;
    node.renderOrder = 0; // respect normal opaque/transparent render ordering
  });
  function getPrimitives(node){
    // For multi-primitive glTF meshes, GLTFLoader generates a Group of Mesh children.
    return meshesOf(node).filter(m=>m.visible!==false);
  }
  const boatBasePrimitives=getPrimitives(activeBase);
  state.bowSurfaceMesh=boatBasePrimitives[0]||null; // Boat_Base > Box001 > Body Copy lower bow

  const doorPrimitives=primitiveMeshes(sea,'SM2_SeaFox368_Door');
  // V22: choose color targets from the ORIGINAL PlayCanvas assignment IDs.
  // The uploaded Boat_Base has Box001 material variants, with MatteTelGrey ID
  // 225768495 at slots 1 and 10. Slot 11 is Chrome Copy, not hull paint.
  // Exact third PlayCanvas Box001 render.asset materialAssets (13 primitives),
  // with slot 1 (lower hull) unified to slot 11's Body_base (225751409) material.
  const boatBaseSourceIds=[225757015,225751409,225751230,225751230,
    225751422,225751409,225751422,225751428,225751422,225751422,
    225768495,225751409,313171931];
  // V23: the 18,819-triangle exterior surface is Body Copy (slot 0).
  // Older versions recolored only two trim/hull subdivisions, leaving the
  // largest lower hull completely white. Recolor all three exterior slots,
  // but use EACH slot's original PlayCanvas material so texture maps survive.
  const exteriorHullSlots=[1,11]; // EXACT PlayCanvas ChangeMaterial.js boatIndexes, not guessed hull geometry
  state.hullMeshes=boatBasePrimitives.filter((m,i)=>exteriorHullSlots.includes(i));
  state.floorMeshes=boatBasePrimitives.filter((m,i)=>i===12);
  state.doorColorMeshes=doorPrimitives.filter((m,i)=>i===1); // PlayCanvas ChangeMaterial.js doorIndexes=[1]
  state.hullSlotIndex=new Map(state.hullMeshes.map(m=>[m,boatBasePrimitives.indexOf(m)]));
  state.boatBaseSlotIds=boatBaseSourceIds;
  window.SeaFoxConfig.v22SlotAssignments=boatBasePrimitives.map((m,i)=>({
    slot:i,mesh:m.name,exportedMaterial:m.material?.name,playcanvasMaterialId:boatBaseSourceIds[i],
    role:exteriorHullSlots.includes(i)?'hull':i===12?'floor':'other'
  }));
  if(boatBasePrimitives.length!==13)console.warn('[SeaFox V19] Unexpected replacement material slots',boatBasePrimitives.length);
  window.SeaFoxConfig.verifyBoatBase = () => {
    const external=state.boatBase;
    const old=[];
    state.scene?.traverse(n=>{
      if(!/^Box001(?:\.\d+)?$/.test(n.name))return;
      let p=n,allowed=false;
      while(p){if(p===boatBaseModel){allowed=true;break;}p=p.parent;}
      if(!allowed)old.push(n);
    });
    return {
      oldBox001Visible:old.filter(n=>n.visible).length,
      oldBox001Nodes:old.length,
      replacementPresent:!!external?.parent,
      replacementSlots:boatBasePrimitives.length,
      hullSlots:state.hullMeshes.map(m=>boatBasePrimitives.indexOf(m)),
      floorSlots:state.floorMeshes.map(m=>boatBasePrimitives.indexOf(m)),
      allControlsOnReplacement:state.hullMeshes.concat(state.floorMeshes).every(m=>boatBasePrimitives.includes(m)),
      strippedOriginalAsset:window.SeaFoxConfig.boatBaseAssetStripped,
    };
  };
  // Boat_Detail > Object002 is the PlayCanvas whiteStripsMaterial (227417574) hull stripe.
  state.stripeMeshes=primitiveMeshes(detail,'Object002');
  window.SeaFoxConfig.materialMap={
    baseCount:boatBasePrimitives.length,doorCount:doorPrimitives.length,
    baseMaterialNames:boatBasePrimitives.map(m=>m.material?.name),
    hullMeshes:state.hullMeshes.map(m=>m.name),
    stripeMeshes:state.stripeMeshes.map(m=>m.name),floorMeshes:state.floorMeshes.map(m=>m.name),
    duplicateBaseNodes:0, externalBoatBase: true, hiddenSeaFoxBox001: removedOriginalCount, removedOriginalBox001:removedOriginalCount,
    baseAlignment:window.SeaFoxConfig.boatBaseAlignment
  };
  if(!state.hullMeshes.length)status('Boat loaded, hull material slots could not be found',true);
  // Disable harsh global glare without changing the proprietary water shader.
  // Exposure is exposed by the original WaterPro app. The change affects the entire scene.
  if(typeof app.toneMappingExposure==='number') {
    app.toneMappingExposure = 0.68;
  }
  // The actual Water Pro post-processing strength is a runtime node uniform,
  // not the plain settings object used in V5. Disable bloom on its live uniform.
  const bloomUniform=app.o1oq46x8?.bloom?.strength;
  if(bloomUniform && 'value' in bloomUniform) bloomUniform.value=0;
  if (app.params?.postProcessing?.bloom) app.params.postProcessing.bloom.strength=0;
  const device = window.__SEAFOX_DEVICE__ || {};
  // Keep dynamic pixel-ratio scaling OFF on mobile so FBOs are never reallocated mid-render
  // (which caused repeated black-screen flashes on mobile GPUs).
  if (device.isMobile && app.o1vfkswm) {
    app.o1vfkswm.o5s4jzad = false;
  }
  // Protect mobile Safari/Chrome against abrupt GPU context loss when switching apps/tabs.
  const canvasEl = document.querySelector('body > canvas') || app.controls?.domElement;
  if (canvasEl && !canvasEl.__seafoxContextGuarded) {
    canvasEl.__seafoxContextGuarded = true;
    canvasEl.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      console.warn('[SeaFox] WebGL context lost — waiting to restore');
    }, false);
    canvasEl.addEventListener('webglcontextrestored', () => {
      console.log('[SeaFox] WebGL context restored');
      applyCameraConstraints(state.app);
    }, false);
  }
  // Fallback animated ocean plane ONLY for ultra-low-end mobile GPUs that lack BOTH
  // EXT_color_buffer_half_float and EXT_color_buffer_float (where FFT FBOs cannot render).
  if (device.isMobile && canvasEl) {
    try {
      const gl = canvasEl.getContext('webgl2') || canvasEl.getContext('webgl');
      const canFloatFBO = !gl || !!(gl.getExtension('EXT_color_buffer_half_float') || gl.getExtension('EXT_color_buffer_float'));
      if (!canFloatFBO && !state.scene.getObjectByName('SeaFox_FallbackOcean')) {
        console.warn('[SeaFox Mobile] Device lacks float/half-float FBO extensions; activating lightweight fallback ocean');
        if (app.o2fu2e9v?.ozkuetmc?.o25s4rld) {
          const wpMesh = app.o2fu2e9v.ozkuetmc.o25s4rld();
          if (wpMesh) wpMesh.visible = false;
        }
        const sampleMesh = meshesOf(root)[0];
        if (sampleMesh?.geometry) {
          const MeshCtor = sampleMesh.constructor;
          const GeoCtor = sampleMesh.geometry.constructor;
          const AttrCtor = sampleMesh.geometry.attributes.position.constructor;
          const geo = new GeoCtor();
          const S = 450;
          const verts = new Float32Array([-S,0,-S, S,0,-S, S,0,S, -S,0,-S, S,0,S, -S,0,S]);
          const norms = new Float32Array([0,1,0, 0,1,0, 0,1,0, 0,1,0, 0,1,0, 0,1,0]);
          const uvs = new Float32Array([0,0, 36,0, 36,36, 0,0, 36,36, 0,36]);
          geo.setAttribute('position', new AttrCtor(verts, 3));
          geo.setAttribute('normal', new AttrCtor(norms, 3));
          geo.setAttribute('uv', new AttrCtor(uvs, 2));
          const texLoader = new API.TextureLoader();
          const oceanMat = new API.MeshStandardMaterial({
            name: 'SeaFox_MobileFallbackOcean',
            color: '#0e3c54',
            roughness: 0.28,
            metalness: 0.12
          });
          texLoader.loadAsync('./assets/foam1-DlqjBnHn.jpg').then(t => {
            t.wrapS = API.RepeatWrapping; t.wrapT = API.RepeatWrapping;
            t.repeat.set(28, 28);
            oceanMat.map = t;
            oceanMat.color.set('#1f6180');
            oceanMat.needsUpdate = true;
            const animateUV = () => {
              if (!state.root) return;
              t.offset.x = (t.offset.x + 0.00045) % 1;
              t.offset.y = (t.offset.y + 0.00030) % 1;
              requestAnimationFrame(animateUV);
            };
            requestAnimationFrame(animateUV);
          }).catch(() => {});
          const plane = new MeshCtor(geo, oceanMat);
          plane.name = 'SeaFox_FallbackOcean';
          plane.position.set(-40, 0, 0);
          plane.frustumCulled = false;
          state.scene.add(plane);
        }
      }
    } catch (e) { console.warn('[SeaFox Mobile] Fallback water probe skipped:', e); }
  }
  console.log('[SeaFox] Device optimization profile:', window.SeaFoxConfig.deviceProfile());
  applyCameraConstraints(app);
  if (!state.__resizeBound) {
    state.__resizeBound = true;
    window.addEventListener('resize', () => applyCameraConstraints(state.app));
  }
  hideWaterProDemoUI();
  setLoaderText('Loading marine finishes & textures…');
  // Keep the original PBR material mode (do not use unlit isolation).
  setBoatIsolation(false);
  if (typeof API.TextureLoader !== 'function' || typeof API.MeshStandardMaterial !== 'function') {
    throw new Error('V25: Water Pro bridge missing TextureLoader/MeshStandardMaterial. Reload original-waterpro.js with V25 package.');
  }
  // V16: map PlayCanvas scene material IDs & source texture assets to SeaFox primitives.
  // safeMapsOnly skips downloading/decoding 28 unused normal/AO/roughness maps (~185 MB VRAM saved on both desktop & mobile).
  try {
    const result=await window.SeaFoxPlayCanvasV16.apply(root,API,{
      safeMapsOnly: true,
      maxTextureSize: device.maxTextureSize || 0
    });
    console.log('[SeaFox V25] Original PlayCanvas materials applied',result);
    if (!result.assignedMaterials) console.error('[SeaFox V25] Zero materials assigned: check v16Report mismatch/skipped arrays');
    // Match lower hull (slot 1) to upper hull side (slot 11, Body_base 225751409)
    // so both parts use the exact same material on load and on Hull Color changes.
    if (boatBasePrimitives[1] && boatBasePrimitives[11]?.material) {
      const upperHullMat = boatBasePrimitives[11].material;
      const lowerHullMat = upperHullMat.clone();
      lowerHullMat.vertexColors = !!boatBasePrimitives[1].geometry?.attributes?.color;
      lowerHullMat.userData = { ...(upperHullMat.userData || {}), playcanvasSourceAssetId: 225751409 };
      lowerHullMat.needsUpdate = true;
      boatBasePrimitives[1].material = lowerHullMat;
      boatBasePrimitives[1].userData.__fbxSourceMats = lowerHullMat;
      console.log('[SeaFox] Lower hull slot 1 matched to upper hull slot 11 material:', lowerHullMat.name);
    }
    // Triple Yamaha F350C outboards: Boat.fbx includes the starboard motor (X = +81.6 cm)
    // and the triple cable harness (NS_F350C_cable_004). Clone the 6 motor parts to the
    // center (X = 0, Y -7.9 cm, Z +1.8 cm) and port (X = -81.6 cm) positions matched to the cables.
    const outboardPartNames = [
      'SM2_F350C_body001',
      'NS_F350C_body_screws001',
      'SM2_F350C_prop001',
      'SM2_F350C_mount_unit001',
      'SM2_F350C_rotation_unit001',
      'SM2_F350C_hydraulics001'
    ];
    const outboardOffsetsCm = [
      { label: 'center', dx: -81.6, dy: -7.9, dz: 1.8 },
      { label: 'port',   dx: -163.2, dy: 0.0, dz: 0.0 }
    ];
    state.outboardClones = [];
    for (const partName of outboardPartNames) {
      const src = sea.getObjectByName(partName);
      if (!src || !src.parent) continue;
      // Temporarily detach non-serializable Material refs in userData before Object3D.clone(true).
      const savedUserData = new Map();
      src.traverse(obj => {
        if (obj.userData && Object.keys(obj.userData).length) {
          savedUserData.set(obj, obj.userData);
          obj.userData = {};
        }
      });
      try {
        for (const spec of outboardOffsetsCm) {
          const clone = src.clone(true);
          clone.name = `${partName}__${spec.label}`;
          clone.position.set(
            src.position.x + spec.dx,
            src.position.y + spec.dy,
            src.position.z + spec.dz
          );
          clone.traverse(obj => {
            if (!obj.isMesh) return;
            obj.frustumCulled = false;
            obj.castShadow = false;
            obj.receiveShadow = false;
            obj.renderOrder = 0;
            obj.userData = { __fbxSourceMats: obj.material };
          });
          src.parent.add(clone);
          state.outboardClones.push(clone);
        }
      } finally {
        for (const [obj, data] of savedUserData) obj.userData = data;
      }
    }
    root.updateMatrixWorld(true);
    console.log('[SeaFox] Triple F350C outboards ready (starboard + center + port); cloned nodes:', state.outboardClones.length);
    // V20: The new Box001 was mapped to variant 1 in V19, which shifted slots
    // 10-12 (and left the last slot without its source material). Variant 0
    // matches the uploaded GLB's names and original PlayCanvas export order.
    // Do not reduce materials globally: correct only exterior base's intense
    // reflection response, preserving their original diffuse colors and maps.
    function stabilizeReplacementHull() {
      const diagnostics=[];
      const targetIndices=[0,1,2,3,4,5,6,8,9,10,11,12];
      for (const i of targetIndices) {
        const mesh=boatBasePrimitives[i];
        if(!mesh || !mesh.material)continue;
        const mat=mesh.material;
        const before={slot:i, name:mat.name, metalness:mat.metalness, roughness:mat.roughness,
          map:!!mat.map, sourceId:mat.userData?.playcanvasSourceAssetId};
        // Unnaturally low roughness on the hull made Water Pro lighting appear
        // magenta / clipped. Preserve original color and all color textures.
        mat.roughness=Math.max(.48,Number(mat.roughness)||0);
        mat.metalness=Math.min(.12,Number(mat.metalness)||0);
        if ('envMapIntensity' in mat)mat.envMapIntensity=.35;
        mat.needsUpdate=true;
        diagnostics.push({...before, renderedRoughness:mat.roughness,
          renderedMetalness:mat.metalness});
      }
      window.SeaFoxConfig.v20HullMaterials=diagnostics;
      console.table(diagnostics);
    }
    // V21 source material values preserved: no arbitrary PBR overrides.
    // stabilizeReplacementHull();
    // V18: User confirmed SAFE TEXTURE MAPS removes severe hull/seat shader artifacts.
    // Apply AFTER source PlayCanvas material import, so maps are not reintroduced.
    // Keep color/diffuse maps and original numeric material values unchanged.
    setSafeTextureMode(true); // Safe Texture Maps enabled by default
    setBowSurfaceFix(true); // V27: targeted bow-only AO/normal/gloss fix
    await applyFloor(ui.floor, { animateCamera: false }); // Apply default White Floor material (313171931) without moving startup camera
    window.SeaFoxConfig.v18Status = { sourceMaterialsImported: true, safeMapsDefault: true, waterlineDraftMeters: 0.25, replacementBase: 'Boat_Combined_From_FBX.glb' };
    console.log('[SeaFox] Safe Texture Maps active by default; hull/stripe/floor controls preserve safe maps.');
  } catch (error) {
    console.error('[SeaFox V16] Material import failed:',error);
    // Broken import must never silently render damaged PBR maps.
    setSafeTextureMode(true);
    status('V16 material import failed, Safe Texture Maps enabled',true);
  }
  window.SeaFoxConfig.v20MaterialAudit=()=>boatBasePrimitives.map((m,i)=>({
    slot:i, name:m.material?.name || null,
    sourceId:m.userData?.__fbxSourceMats?.userData?.playcanvasSourceAssetId ?? m.material?.userData?.playcanvasSourceAssetId ?? null,
    baseColor:m.material?.color?.getHexString()||null,
    hasBaseColorMap:!!m.material?.map,
    roughness:m.material?.roughness,
    metalness:m.material?.metalness,
  }));
  window.SeaFoxConfig.v20Version='V23 exterior hull source-material routing';
  window.SeaFoxConfig.v21Audit=()=>({
    replacementSlots:boatBasePrimitives.map((m,i)=>({slot:i,material:m.material?.name,sourceId:m.material?.userData?.playcanvasSourceAssetId||null,diffuse:!!m.material?.map,normal:!!m.material?.normalMap,ao:!!m.material?.aoMap,roughness:!!m.material?.roughnessMap})),
    floorOptions:{black:312510391,white:313171931},
    hullMaterialId:225768495,
    safeMaps:state.safeMaps,
    oldBase:window.SeaFoxConfig.verifyBoatBase()
  });
  window.SeaFoxConfig.v22Audit=()=>{
    const old=[];
    sea.traverse(n=>{if(/^Box001(?:\.\d+)?$/.test(n.name))old.push(n.name);});
    return {
      hierarchy:{parent:root.name,children:root.children.map(c=>c.name),
        seaFoxParent:sea.parent?.name,boatBaseParent:boatBaseModel.parent?.name},
      oldSeaFoxBox001:old,
      newBoatBase:boatBaseModel.getObjectByName('Box001')?.name || null,
      sourceSlots:window.SeaFoxConfig.v22SlotAssignments,
      hullSlots:state.hullMeshes.map(m=>boatBasePrimitives.indexOf(m)),
      floorSlots:state.floorMeshes.map(m=>boatBasePrimitives.indexOf(m)),
      boatBaseAlignment:window.SeaFoxConfig.boatBaseAlignment,
      v16Report:window.SeaFoxConfig.v16Report,
      stripeSource:'Strip entity was not included in exported GLB; not connected'
    };
  };
  // V23: identify individual Boat_Base material slots without guessing from a screenshot.
  window.SeaFoxConfig.v23Audit=()=>({
    hullSlots:exteriorHullSlots,
    floorSlots:[12],
    base:boatBasePrimitives.map((m,i)=>({
      slot:i,
      exportedMaterial:window.SeaFoxConfig.v22SlotAssignments[i]?.exportedMaterial,
      sourceId:m.material?.userData?.playcanvasSourceAssetId??null,
      appliedName:m.material?.name,
      triangles:Math.round((m.geometry?.index?.count || m.geometry?.attributes?.position?.count || 0)/3),
      color:m.material?.color?.getHexString()||null,
      diffuse:!!m.material?.map,
      glossAsRoughness:!!m.material?.roughnessMap,
      ambientOcclusion:!!m.material?.aoMap,
      normal:!!m.material?.normalMap,
      visible:m.visible
    })),
    imported:window.SeaFoxConfig.v16Report,
    verifyOldBase:window.SeaFoxConfig.verifyBoatBase()
  });
  window.SeaFoxConfig.v25Audit=()=>({
    source:'Boat.fbx', convertedModel:'Boat_Combined_From_FBX.glb',
    hierarchy:root.children.map(n=>({name:n.name,scale:n.scale.toArray()})),
    originalBox001InsideSeaFox:!!sea.getObjectByName('Box001'),
    replacementBox001Count:boatBaseModel.children.filter(n=>/^Box001$/.test(n.name)).length,
    hullSlots:state.hullMeshes.map(m=>boatBasePrimitives.indexOf(m)),
    floorSlots:state.floorMeshes.map(m=>boatBasePrimitives.indexOf(m)),
    basePrimitiveCount:boatBasePrimitives.length,
    materialImport:window.SeaFoxConfig.v16Report,
    waterProUnmodified:true
  });
  // V26 source audit uses explicit PlayCanvas asset IDs and FBX material primitive counts.
  window.SeaFoxConfig.v26Audit=()=>{
    const manifest=window.SeaFoxPlayCanvasV16?.getManifest?.();
    const output=[];
    root.traverse(node=>{
      const list=manifest?.entities?.[node.name];
      if(!list || !node.children?.length)return;
      const direct=node.children.filter(n=>n.isMesh);
      if(!direct.length)return;
      const variant=node.name==='Box001'?2:0;
      const sourceIds=Array.isArray(list[0])?(list[variant]||list[0]):list;
      direct.forEach((mesh,i)=>output.push({
        entity:node.name,slot:i,triangles:Math.round((mesh.geometry?.index?.count||mesh.geometry?.attributes?.position?.count||0)/3),
        expectedId:sourceIds[i]??null,actualId:mesh.material?.userData?.playcanvasSourceAssetId??null,
        expectedMaterial:manifest?.materials?.[String(sourceIds[i])]?.name||'(none)',
        renderedMaterial:mesh.material?.name||null,correct:(sourceIds[i]??null)===(mesh.material?.userData?.playcanvasSourceAssetId??null)
      }));
    });
    const bad=output.filter(x=>!x.correct);
    return {source:'Boat.fbx single geometry + PlayCanvas project manifest',boxVariant:2,
      totalAssigned:output.length,matched:output.length-bad.length,mismatches:bad,
      boatBase:output.filter(x=>x.entity==='Box001'),
      hullColorSlots:state.hullMeshes.map(m=>boatBasePrimitives.indexOf(m)),floorSlots:[12],
      doorColorSlots:[1],materialImport:window.SeaFoxConfig.v16Report};
  };
  console.log('[SeaFox V26] Exact source material IDs (Box001 variant 2) active. Audit:',window.SeaFoxConfig.v26Audit());
  console.log('[SeaFox V25] Boat.fbx single source; PlayCanvas material slots and configurator preserved');
  console.log('[SeaFox V22] PlayCanvas hierarchy, material role report',window.SeaFoxConfig.v22Audit());
  setLoaderText('Preparing ocean & camera…');
  configureOcean(oceanDefaults);
  // Reveal the boat only after all PlayCanvas materials, triple motors, safe maps, and default floor are ready.
  root.visible = true;
  root.updateMatrixWorld(true);
  state.loaded = true;
  // On mobile, use smooth zero-GPU-stall wave motion instead of per-frame WebGL readPixels buoyancy.
  // Desktop keeps full real-time GPU wave buoyancy unchanged.
  if (window.__SEAFOX_DEVICE__?.isMobile) startBoatMotion();
  else if(!registerNativeWaterProBuoyancy(app,root)) startBoatMotion();
  focusBoatView();
  applyCameraConstraints(app);
  hideWaterProDemoUI();
  setTimeout(() => { hideWaterProDemoUI(); applyCameraConstraints(app); }, 250);
  setTimeout(() => { hideWaterProDemoUI(); applyCameraConstraints(app); }, 1000);
  // Wait two rendered frames so the first revealed frame shows the fully textured boat centered in view.
  await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  revealConfiguredScene();
  status('SeaFox V25 single Boat.fbx • '+meshesOf(root).length+' rendered primitives • original PlayCanvas material loader');
  console.log('[SeaFox V19] Replacement verification',window.SeaFoxConfig.verifyBoatBase());
  console.log('[SeaFox] Material mapping',window.SeaFoxConfig.materialMap);
  draco.dispose();
 }
 window.__attachSeaFox=async(app,API)=>{
   try { return await attachSeaFox(app,API); }
   catch (err) { revealConfiguredScene(); throw err; }
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',buildUI);else buildUI();
})();
