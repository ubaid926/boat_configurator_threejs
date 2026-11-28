
var ChangeMaterial = pc.createScript('changeMaterial');

// === Boat Attributes ===
ChangeMaterial.attributes.add('materialBoat', { type: 'asset' });
ChangeMaterial.attributes.add('materialBoatTint', { type: 'asset' });
ChangeMaterial.attributes.add('boat', { type: 'entity' });

// === Door Attributes ===
ChangeMaterial.attributes.add('materialDoor', { type: 'asset' });
ChangeMaterial.attributes.add('materialDoorTint', { type: 'asset' });
ChangeMaterial.attributes.add('door', { type: 'entity' });

// === Strips Attributes ===
ChangeMaterial.attributes.add('strip', { type: 'entity' });
ChangeMaterial.attributes.add('whiteStripsMaterial', { type: 'asset' });

ChangeMaterial.attributes.add('blackFloorMat', {
    type: 'asset',
    assetType: 'material',
    title: 'Black Floor Material'
});

ChangeMaterial.attributes.add('whiteFloorMat', {
    type: 'asset',
    assetType: 'material',
    title: 'White Floor Material'
});

/* ------------------ Helpers ------------------ */
ChangeMaterial.prototype._setMaterialOnIndexes = function (entity, materialAsset, indexes) {
    if (!entity || !entity.render || !materialAsset || !materialAsset.resource) return;
    var meshes = entity.render.meshInstances;
    for (var i = 0; i < indexes.length; i++) {
        var idx = indexes[i];
        if (idx >= 0 && idx < meshes.length) {
            meshes[idx].material = materialAsset.resource;
        }
    }
};

ChangeMaterial.prototype._setDiffuse = function (materialAsset, hex) {
    if (!materialAsset || !materialAsset.resource) return;
    materialAsset.resource.diffuse.fromString(hex);
    materialAsset.resource.update();
};

// Default color flow (Boat+Door use base materials)
ChangeMaterial.prototype.applyColor = function (hex, boatIdx, doorIdx) {
    this._setMaterialOnIndexes(this.boat, this.materialBoat, boatIdx);
    this._setDiffuse(this.materialBoat, hex);

    this._setMaterialOnIndexes(this.door, this.materialDoor, doorIdx);
    this._setDiffuse(this.materialDoor, hex);
};

// Tint color flow (Boat+Door use tint materials)
ChangeMaterial.prototype.applyTint = function (hex, boatIdx, doorIdx) {
    this._setMaterialOnIndexes(this.boat, this.materialBoatTint, boatIdx);
    this._setDiffuse(this.materialBoatTint, hex);

    this._setMaterialOnIndexes(this.door, this.materialDoorTint, doorIdx);
    this._setDiffuse(this.materialDoorTint, hex);
};

/* ------------------ Initialize ------------------ */
ChangeMaterial.prototype.initialize = function () {
    var self = this;

// Apply material to all entities tagged "floor"

var applyFloorMaterial = function(materialAsset) {

    if (!materialAsset || !materialAsset.resource) return;

    var floorEntities = self.app.root.findByTag('boatFloor');

    floorEntities.forEach(function(entity) {

        var meshInstances = [];

        if (entity.render) {
            meshInstances = entity.render.meshInstances;
        } else if (entity.model) {
            meshInstances = entity.model.meshInstances;
        }

        // Only change Material #12
        var meshIndex = 12;

        if (meshInstances && meshInstances[meshIndex]) {
            meshInstances[meshIndex].material = materialAsset.resource;
        }
    });
};

// Black Floor
this.app.on('ui:blackFloorMat', function() {
    applyFloorMaterial(self.blackFloorMat);
});

// White Floor
this.app.on('ui:whiteFloorMat', function() {
    applyFloorMaterial(self.whiteFloorMat);
});


// Black Floor
this.app.on('ui:blackFloorMat', function() {
    applyFloorMaterial(self.blackFloorMat);
});

// White Floor
this.app.on('ui:whiteFloorMat', function() {
    applyFloorMaterial(self.whiteFloorMat);
});

    // Mesh indexes
    var boatIndexes = [1, 11]; // Boat parts to recolor
    var doorIndexes = [1];     // Door part to recolor

    // ---- Default Colors (Boat+Door base materials on indexes) ----
    var dc = function (hex) { self.applyColor(hex, boatIndexes, doorIndexes); };

    this.app.on('ui:BlackMetallic',      function () { dc('#181a1c'); });
    this.app.on('ui:AgateBlack',         function () { dc('#241e2b'); });
    this.app.on('ui:Amethyst',           function () { dc('#291e1a'); });
    this.app.on('ui:BMWWhite',           function () { dc('#f1f1f3'); });
    this.app.on('ui:BourgogneRed',       function () { dc('#6b0405'); });
    this.app.on('ui:DarkEmerald',        function () { dc('#011d0d'); });
    this.app.on('ui:DesertYellow',       function () { dc('#b59a53'); });
    this.app.on('ui:Emerald',            function () { dc('#03341F'); });
    this.app.on('ui:FirstLightKiss',     function () { dc('#a29b90'); });
    this.app.on('ui:FrozenBerry',        function () { dc('#644138'); });
    this.app.on('ui:GentianBlue',        function () { dc('#171e90'); });
    this.app.on('ui:GildedRainbow',      function () { dc('#142F14'); });
    this.app.on('ui:GlacialBlue',        function () { dc('#a5c6c9'); });
    this.app.on('ui:GlazedBlack',        function () { dc('#2b2b29'); });
    this.app.on('ui:GraphiteGrey',       function () { dc('#33312d'); });
    this.app.on('ui:HavanaBrown',        function () { dc('#3d1f05'); });
    this.app.on('ui:IcebergRainbow',     function () { dc('#182f2c'); });
    this.app.on('ui:IridescentEmerald',  function () { dc('#123c37'); });
    this.app.on('ui:IronMountain',       function () { dc('#3f3e38'); });
    this.app.on('ui:LaserBlack',         function () { dc('#17181a'); });
    this.app.on('ui:LoftyGreen',         function () { dc('#95bf9d'); });
    this.app.on('ui:MahoganyRed',        function () { dc('#310c02'); });
    this.app.on('ui:MaryKayPink',        function () { dc('#f2cbbf'); });
    this.app.on('ui:MatteBlack2',        function () { dc('#21211f'); });
    this.app.on('ui:MatteFrozenBerry',   function () { dc('#65423c'); });
    this.app.on('ui:NardoGrey',          function () { dc('#82847c'); });
    this.app.on('ui:OberonBlack',        function () { dc('#242717'); });
    this.app.on('ui:ObsidianDiamondBlack', function () { dc('#10110e'); });
    this.app.on('ui:PearlyWhite',        function () { dc('#f2eee9'); });
    this.app.on('ui:RoseGrey',           function () { dc('#463125'); });
    this.app.on('ui:SaharanYellow',      function () { dc('#edd58d'); });
    this.app.on('ui:SatinCeramicWhite',  function () { dc('#e7e3e0'); });
    this.app.on('ui:SatinIronMountain',  function () { dc('#616055'); });
    this.app.on('ui:SatinKhakiCanary',   function () { dc('#decd8a'); });
    this.app.on('ui:SatinMuriwaiWhite',  function () { dc('#d2d2b7'); });
    this.app.on('ui:SatinRoseGold',      function () { dc('#603c2b'); });
    this.app.on('ui:SilverGrey',         function () { dc('#a8a9a0'); });
    this.app.on('ui:SilverRainbow',      function () { dc('#44483e'); });
    this.app.on('ui:StardustPurple',     function () { dc('#b49bae'); });
    this.app.on('ui:SunsetRainbow',      function () { dc('#240319'); });
    this.app.on('ui:TiffanyBlue',        function () { dc('#71cbcb'); });
    this.app.on('ui:WindsorBlue',        function () { dc('#546776'); });
    this.app.on('ui:LiquidCopper',       function () { dc('#c45331'); });
    this.app.on('ui:SatinNardoGrey',     function () { dc('#7d7d71'); });
    this.app.on('ui:TealRainbow',        function () { dc('#032b2b'); });
    this.app.on('ui:BrightOrange',       function () { dc('#c77326'); });
    this.app.on('ui:Sunflower',          function () { dc('#c59122'); });
    this.app.on('ui:GoldSparkle',        function () { dc('#c9cbc8'); });
    this.app.on('ui:IceBlue',            function () { dc('#41596e'); });

    // ---- Tint Colors (Boat+Door tint materials on the same indexes) ----
    // Keep PhantomPurpleBlue boat logic intact, add Door tint index 1 alongside.
    this.app.on('ui:PhantomPurpleBlue',  function () { self.applyTint('#243179', boatIndexes, doorIndexes); });
    this.app.on('ui:PhantomPurpleGreen', function () { self.applyTint('#1a5f51', boatIndexes, doorIndexes); });

    // ---- Strips (unchanged) ----
    this.app.on('ui:whiteStripsMaterial', function () {
        self.whiteStripsMaterial.resource.diffuse.fromString('#ffffff');
        self.whiteStripsMaterial.resource.update();
    });
    this.app.on('ui:greyStripsMaterial', function () {
        self.whiteStripsMaterial.resource.diffuse.fromString('#814e00');
        self.whiteStripsMaterial.resource.update();
    });
    this.app.on('ui:brownStripsMaterial', function () {
        self.whiteStripsMaterial.resource.diffuse.fromString('#646464');
        self.whiteStripsMaterial.resource.update();
    });
    this.app.on('ui:blackStripsMaterial', function () {
        self.whiteStripsMaterial.resource.diffuse.fromString('#191919');
        self.whiteStripsMaterial.resource.update();
    });
    this.app.on('ui:nblueStripsMaterial', function () {
        self.whiteStripsMaterial.resource.diffuse.fromString('#1456BE');
        self.whiteStripsMaterial.resource.update();
    });
    
};

ChangeMaterial.prototype.update = function (dt) {};


// uncomment the swap method to enable hot-reloading for this script
// update the method body to copy state from the old instance
// ChangeMaterial.prototype.swap = function(old) { };

// learn more about scripting here:
// https://developer.playcanvas.com/user-manual/scripting/




// var ChangeMaterial = pc.createScript('changeMaterial');

// ChangeMaterial.attributes.add('materialBoat', {
//     type: 'asset'
// });
// ChangeMaterial.attributes.add('boat', {
//     type: 'entity'
// });
// ChangeMaterial.attributes.add('strip', {
//     type: 'entity'
// });

// ChangeMaterial.attributes.add('whiteStripsMaterial', {
//     type: 'asset'
// });

// // initialize code called once per entity
// ChangeMaterial.prototype.initialize = function() {
//     //Boat Material
//     var self =  this;
//      this.app.on('ui:BlackMetallic',function(){
//         this.materialBoat.resource.diffuse.fromString('#181a1c');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Black',function(){
//         this.materialBoat.resource.diffuse.fromString('#0e1316');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Anthracite',function(){
//         this.materialBoat.resource.diffuse.fromString('#3c3f41');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:GlacierGray',function(){
//         this.materialBoat.resource.diffuse.fromString('#344452');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Charcoal',function(){
//         this.materialBoat.resource.diffuse.fromString('#434647');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Silver',function(){
//         this.materialBoat.resource.diffuse.fromString('#828586');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:StormGray',function(){
//         this.materialBoat.resource.diffuse.fromString('#8b8d8d');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:White',function(){
//         this.materialBoat.resource.diffuse.fromString('#ced1d3');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Ivory',function(){
//         this.materialBoat.resource.diffuse.fromString('#cabb94');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:GoldMetallic',function(){
//         this.materialBoat.resource.diffuse.fromString('#786434');
//         this.materialBoat.resource.update();
//     },this);


//     var self =  this;
//      this.app.on('ui:Lemon',function(){
//         this.materialBoat.resource.diffuse.fromString('#c29b39');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:BrightYellow',function(){
//         this.materialBoat.resource.diffuse.fromString('#d2a916');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:LucidYellow',function(){
//         this.materialBoat.resource.diffuse.fromString('#cfc82b');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Envy',function(){
//         this.materialBoat.resource.diffuse.fromString('#105b40');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:KellyGreen',function(){
//         this.materialBoat.resource.diffuse.fromString('#147f45');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:LightGreen',function(){
//         this.materialBoat.resource.diffuse.fromString('#67a24b');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Teal',function(){
//         this.materialBoat.resource.diffuse.fromString('#138481');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:MidnightBlue',function(){
//         this.materialBoat.resource.diffuse.fromString('#151e2a');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:NightBlue',function(){
//         this.materialBoat.resource.diffuse.fromString('#1C2526');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:DarkBlue',function(){
//         this.materialBoat.resource.diffuse.fromString('#00008B');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:BoatBlue',function(){
//         this.materialBoat.resource.diffuse.fromString('#151e2a');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:DeepBlueMetallic',function(){
//         this.materialBoat.resource.diffuse.fromString('#273561');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:BlueMetallic',function(){
//         this.materialBoat.resource.diffuse.fromString('#273663');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:BlueRaspberry',function(){
//         this.materialBoat.resource.diffuse.fromString('#2c2e6b');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:CosmicBlue',function(){
//         this.materialBoat.resource.diffuse.fromString('#1f4589');
//         this.materialBoat.resource.update();
//     },this);
    
//     var self =  this;
//      this.app.on('ui:IntenseBlue',function(){
//         this.materialBoat.resource.diffuse.fromString('#134f8c');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:BlueFire',function(){
//         this.materialBoat.resource.diffuse.fromString('#0d6088');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:CardinalRed',function(){
//         this.materialBoat.resource.diffuse.fromString('#f7c200da');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:SkyBlue',function(){
//         this.materialBoat.resource.diffuse.fromString('#4ba9c8');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Fuchsia',function(){
//         this.materialBoat.resource.diffuse.fromString('#962c62');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:HotPink',function(){
//         this.materialBoat.resource.diffuse.fromString('#bd4672');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:BlackRose',function(){
//         this.materialBoat.resource.diffuse.fromString('#3c2627');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Explosion',function(){
//         this.materialBoat.resource.diffuse.fromString('#422f6a');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:WhiteAluminum',function(){
//         this.materialBoat.resource.diffuse.fromString('#7d8081');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Wicked',function(){
//         this.materialBoat.resource.diffuse.fromString('#1f0f39');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:EmberBlack',function(){
//         this.materialBoat.resource.diffuse.fromString('#261516');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:GalaxyBlack',function(){
//         this.materialBoat.resource.diffuse.fromString('#1e251a');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Cinder',function(){
//         this.materialBoat.resource.diffuse.fromString('#6d2f37');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:RedMetallic',function(){
//         this.materialBoat.resource.diffuse.fromString('#7f272d');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:DragonFireRed',function(){
//         this.materialBoat.resource.diffuse.fromString('#a6292c');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:DarkRed',function(){
//         this.materialBoat.resource.diffuse.fromString('#53101e');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:FlameRed',function(){
//         this.materialBoat.resource.diffuse.fromString('#ab2023');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:RodRed',function(){
//         this.materialBoat.resource.diffuse.fromString('#b5352a');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:FieryOrange',function(){
//         this.materialBoat.resource.diffuse.fromString('#ab4331');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:LiquidCopper',function(){
//         this.materialBoat.resource.diffuse.fromString('#c45331');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:BurntOrange',function(){
//         this.materialBoat.resource.diffuse.fromString('#c96a25');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:DeepOrange',function(){
//         this.materialBoat.resource.diffuse.fromString('#ca6d25');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:BrightOrange',function(){
//         this.materialBoat.resource.diffuse.fromString('#c77326');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:Sunflower',function(){
//         this.materialBoat.resource.diffuse.fromString('#c59122');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:GoldSparkle',function(){
//         this.materialBoat.resource.diffuse.fromString('#c9cbc8');
//         this.materialBoat.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:IceBlue',function(){
//         this.materialBoat.resource.diffuse.fromString('#41596e');
//         this.materialBoat.resource.update();
//     },this);




    

//     //Strips Material
//     var self =  this;
//      this.app.on('ui:whiteStripsMaterial',function(){
//         this.whiteStripsMaterial.resource.diffuse.fromString('#ffffff');
//         this.whiteStripsMaterial.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:greyStripsMaterial',function(){
//         this.whiteStripsMaterial.resource.diffuse.fromString('#814e00');
//         this.whiteStripsMaterial.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:brownStripsMaterial',function(){
//         this.whiteStripsMaterial.resource.diffuse.fromString('#646464');
//         this.whiteStripsMaterial.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:blackStripsMaterial',function(){
//         this.whiteStripsMaterial.resource.diffuse.fromString('#191919');
//         this.whiteStripsMaterial.resource.update();
//     },this);
//     var self =  this;
//      this.app.on('ui:nblueStripsMaterial',function(){
//         this.whiteStripsMaterial.resource.diffuse.fromString('#1456BE');
//         this.whiteStripsMaterial.resource.update();
//     },this);
// };

    


// // update code called every frame
// ChangeMaterial.prototype.update = function(dt) {

// };

// // uncomment the swap method to enable hot-reloading for this script
// // update the method body to copy state from the old instance
// // ChangeMaterial.prototype.swap = function(old) { };

// // learn more about scripting here:
// // https://developer.playcanvas.com/user-manual/scripting/

