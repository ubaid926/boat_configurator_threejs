/* SeaFox V16 - automatic PlayCanvas materials on original SeaFox geometry.
 * Converts source PlayCanvas diffuse/metal/normal/AO/gloss settings to Three MeshStandardMaterial.
 * Gloss red-channel has been inverted to roughness green-channel offline.
 * The original Water Pro renderer is untouched.
 */
window.SeaFoxPlayCanvasV16 = (() => {
  let report = null;
  let activeManifest = null;
  let currentOptions = { safeMapsOnly: true, maxTextureSize: 0 };
  const keyPrefix = './playcanvas-v16/';
  const clamp = (x,a,b) => Math.min(b, Math.max(a,Number(x)||0));
  const isTex = x => x !== undefined && x !== null && x !== '';
  const colorHex = arr => Array.isArray(arr) && arr.length>=3 ? arr.map(v=>Math.round(clamp(v,0,1)*255).toString(16).padStart(2,'0')).join('') : 'ffffff';
  function downscaleTextureIfNeeded(tex, maxSize) {
    if (!tex || !maxSize || maxSize <= 0) return tex;
    const img = tex.image;
    if (!img) return tex;
    const w = img.naturalWidth || img.width || 0;
    const h = img.naturalHeight || img.height || 0;
    if (w <= maxSize && h <= maxSize) return tex;
    const scale = maxSize / Math.max(w, h);
    const nw = Math.max(1, Math.round(w * scale));
    const nh = Math.max(1, Math.round(h * scale));
    try {
      const canvas = document.createElement('canvas');
      canvas.width = nw; canvas.height = nh;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'medium';
        ctx.drawImage(img, 0, 0, nw, nh);
        tex.image = canvas;
        tex.needsUpdate = true;
      }
    } catch (e) { /* keep original image if canvas draw fails */ }
    return tex;
  }
  async function apply(root, THREE, options={}) {
    const dev = window.__SEAFOX_DEVICE__ || {};
    currentOptions = {
      safeMapsOnly: options.safeMapsOnly !== false,
      maxTextureSize: Number.isFinite(options.maxTextureSize) ? options.maxTextureSize : (dev.maxTextureSize || 0)
    };
    const manifest = await fetch(keyPrefix+'manifest.json').then(r=>{
      if(!r.ok) throw new Error('PlayCanvas manifest HTTP '+r.status);
      return r.json();
    });
    activeManifest = manifest;
    const loader = new THREE.TextureLoader();
    const cached = new Map();
    const statistics = {entityNodes:0,matchedPrimitives:0,assignedMaterials:0,missingTextures:[], skippedEntities:[],mismatchedPrimitives:[],mapCounts:{},availableTextures:0,safeMapsOnly:currentOptions.safeMapsOnly,maxTextureSize:currentOptions.maxTextureSize};
    const textureAssets = manifest.textures;
    async function getTexture(id, mapType, d) {
      if(!isTex(id))return null;
      const rec=textureAssets[String(id)];
      if(!rec?.source){statistics.missingTextures.push(String(id));return null;}
      const source=(mapType==='glossMap' ? rec.source.replace(/\.(png|jpg|jpeg)$/i,'_roughness.png') : rec.source);
      const url=keyPrefix+source;
      const uvIndex=(mapType==='aoMap'||mapType==='lightMap') ? Number(d[mapType+'Uv']??1) : Number(d[mapType+'Uv']??0);
      const tiling=d[mapType+'Tiling']||[1,1],offset=d[mapType+'Offset']||[0,0];
      const isColor=mapType==='diffuseMap'||mapType==='emissiveMap';
      const maxSz=currentOptions.maxTextureSize||0;
      const key=[url,uvIndex,tiling.join(','),offset.join(','),isColor,maxSz].join('|');
      if(cached.has(key))return cached.get(key);
      const promise=loader.loadAsync(url).then(tex=>{
        if(maxSz>0) downscaleTextureIfNeeded(tex, maxSz);
        // Texture coordinates from GLTFLoader are not automatically inherited by new textures.
        tex.flipY=false;
        tex.wrapS=THREE.RepeatWrapping;tex.wrapT=THREE.RepeatWrapping;
        tex.repeat.set(tiling[0]??1,tiling[1]??1);
        tex.offset.set(offset[0]??0,offset[1]??0);
        tex.channel=uvIndex;
        if(dev.isMobile) tex.anisotropy = 1;
        if(isColor && 'SRGBColorSpace' in THREE)tex.colorSpace=THREE.SRGBColorSpace;
        if(!isColor && 'NoColorSpace' in THREE)tex.colorSpace=THREE.NoColorSpace;
        tex.needsUpdate=true;
        statistics.mapCounts[mapType]=(statistics.mapCounts[mapType]||0)+1;
        return tex;
      }).catch(e=>{statistics.missingTextures.push(url);console.warn('[V16] Texture unavailable',url,e);return null;});
      cached.set(key,promise);
      return promise;
    }
    const materialCache=new Map();
    const originalMaterials=new Map();
    async function makeMaterial(id, hasUV1, includeSecondaryMaps) {
      if (id===null || id===undefined) return null;
      const fullMaps = includeSecondaryMaps !== undefined ? !!includeSecondaryMaps : !currentOptions.safeMapsOnly;
      const k=String(id)+'|uv1='+hasUV1+'|full='+fullMaps;
      if(materialCache.has(k))return materialCache.get(k);
      const promise=(async()=>{
        const source=manifest.materials[String(id)];
        if(!source)return null;
        const d=source.settings;
        // Source PlayCanvas Blinn is not binary compatible with PBR;
        // numeric specular/gloss interpreted as physically plausible equivalents.
        const shiny=Number(d.shininess??55);
        const roughness=clamp(Math.sqrt(2/(Math.max(0,shiny)+2)),.09,.98);
        const mat=new THREE.MeshStandardMaterial({
          name:'PC16_'+id+'_'+source.name,
          color:'#'+colorHex(d.diffuse||[1,1,1]),
          metalness:d.useMetalness ? clamp(d.metalness??0,0,1) : 0,
          roughness,
          transparent:(d.opacity??1)<.999,
          opacity:clamp(d.opacity??1,0,1),
          side:d.cull===0?THREE.DoubleSide:THREE.FrontSide,
        });
        if(d.emissive && Array.isArray(d.emissive))mat.emissive.set('#'+colorHex(d.emissive));
        if(d.emissiveIntensity!==undefined)mat.emissiveIntensity=clamp(d.emissiveIntensity,0,5);
        const mapBindings = fullMaps
          ? [['diffuseMap','map'],['normalMap','normalMap'],['aoMap','aoMap'],['glossMap','roughnessMap'],['metalnessMap','metalnessMap'],['emissiveMap','emissiveMap']]
          : [['diffuseMap','map'],['emissiveMap','emissiveMap']];
        await Promise.all(mapBindings.map(async ([pc,slot])=>{
          // AO frequently authored on UV1; don't sample the wrong UV if absent.
          if(pc==='aoMap' && (Number(d.aoMapUv??1)===1) && !hasUV1)return;
          const tex=await getTexture(d[pc],pc,d);
          if(tex){mat[slot]=tex;if(pc==='aoMap')mat.aoMapIntensity=.55;}
        }));
        // Most SeaFox normals are tangent-space. Keep source map but avoid exaggeration.
        if(mat.normalMap){ const f=Number(d.bumpMapFactor??1);mat.normalScale.set(f,f); }
        // V16 gloss conversion is an approximation, not exact PlayCanvas Blinn shading.
        mat.needsUpdate=true;
        return mat;
      })();
      materialCache.set(k,promise);
      return promise;
    }
    const occurrences=new Map();
    const targets=[];
    root.traverse(node=>{
      if(node.userData?.__seafoxDisabledBase)return;
      if(!node.name || !manifest.entities[node.name])return;
      const entry=manifest.entities[node.name];
      if(!Array.isArray(entry) || !entry.length)return;
      // Each named PlayCanvas render entity corresponds to a glTF node with one mesh per primitive.
      // A node can be a Mesh with one material OR a Group with primitive Mesh children.
      const meshes=[];
      if(node.isMesh)meshes.push(node);
      else for(const child of node.children||[]) {
        if(child.isMesh)meshes.push(child);
        // glTF exporter sometimes nests generated primitive groups; only descend for this named node.
        else if(child.type==='Group' && !manifest.entities[child.name]) child.traverse(o=>{if(o.isMesh)meshes.push(o)});
      }
      if(!meshes.length)return;
      const occ=occurrences.get(node.name)||0;occurrences.set(node.name,occ+1);
      const mappedIndex=Number.isInteger(node.userData?.__playcanvasBoxVariant) ? node.userData.__playcanvasBoxVariant : occ;
      const ids=Array.isArray(entry[0]) ? (entry[mappedIndex]||entry[0]) : entry;
      statistics.entityNodes++;
      if(meshes.length!==ids.length) {
        statistics.mismatchedPrimitives.push({name:node.name,expected:ids.length,got:meshes.length});
        return;
      }
      for(let i=0;i<meshes.length;i++)targets.push({mesh:meshes[i],id:ids[i],entity:node.name,slot:i});
    });
    statistics.matchedPrimitives=targets.length;
    await Promise.all(targets.map(async ({mesh,id,entity,slot})=>{
      const uv1=!!mesh.geometry?.attributes?.uv1;
      const mat=await makeMaterial(id,uv1);
      if(!mat){
        if(id===null){mesh.userData.__fbxSourceMats=mesh.material; return;}
        statistics.skippedEntities.push(entity+'['+slot+']='+id);return;
      }
      const prevMat=mesh.material;
      // Each mesh receives a distinct instance to retain hull-color configurator changes.
      mesh.material=mat.clone();
      mesh.material.vertexColors = !!mesh.geometry?.attributes?.color;
      mesh.material.needsUpdate=true;
      mesh.material.userData.playcanvasSourceAssetId=Number(id);
      mesh.userData.__fbxSourceMats=mesh.material; // Safe Maps toggle must restore converted source material.
      if(prevMat && prevMat!==mesh.material){
        const list=Array.isArray(prevMat)?prevMat:[prevMat];
        for(const om of list) try{om?.dispose?.();}catch{}
      }
      statistics.assignedMaterials++;
    }));
    statistics.availableTextures=cached.size;
    report=statistics;
    console.log('[SeaFox V16] PlayCanvas source material conversion complete');
    console.table(statistics);
    if(statistics.missingTextures.length)console.warn('[V16] Missing textures',statistics.missingTextures);
    if(statistics.mismatchedPrimitives.length)console.warn('[V16] Mesh assignment mismatches',statistics.mismatchedPrimitives);
    window.SeaFoxConfig.v16Report=statistics;
    window.SeaFoxConfig.materialMode='PlayCanvas source automatic';
    window.SeaFoxConfig.makePlayCanvasMaterial=async(id,mesh)=>{
      const hasUV1=!!mesh?.geometry?.attributes?.uv1;
      const src=await makeMaterial(id,hasUV1);
      if(!src)throw new Error('Original PlayCanvas material missing: '+id);
      const mat=src.clone();mat.vertexColors=!!mesh?.geometry?.attributes?.color;
      mat.userData.playcanvasSourceAssetId=Number(id);mat.needsUpdate=true;
      return mat;
    };
    return statistics;
  }
  return {apply, get report(){return report;}, getManifest(){return activeManifest;}};
})();
