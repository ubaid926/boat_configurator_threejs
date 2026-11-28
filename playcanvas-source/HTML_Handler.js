// var HtmlHandler = pc.createScript('htmlHandler');

// // initialize code called once per entity
// HtmlHandler.prototype.initialize = function() {
//      window.onmessage = function(event) {
//         console.log(event.data);
//         if (event.data === "BlackMetallic:") {
//         console.log("Received BlackMetallic message");
//         this.app.fire("ui:BlackMetallic");
//     }
//     else if (event.data === "Black:") {
//         console.log("Received Black message");
//         this.app.fire("ui:Black");
//     }
//     else if (event.data === "Anthracite:") {
//         console.log("Received Anthracite message");
//         this.app.fire("ui:Anthracite");
//     }
//     else if (event.data === "Charcoal:") {
//         console.log("Received Charcoal message");
//         this.app.fire("ui:Charcoal");
//     }
//     else if (event.data === "WhiteAluminum:") {
//         console.log("Received WhiteAluminum message");
//         this.app.fire("ui:WhiteAluminum");
//     }
//     else if (event.data === "Silver:") {
//         console.log("Received Silver message");
//         this.app.fire("ui:Silver");
//     }
//     else if (event.data === "StormGray:") {
//         console.log("Received StormGray message");
//         this.app.fire("ui:StormGray");
//     }
//     else if (event.data === "White:") {
//         console.log("Received White message");
//         this.app.fire("ui:White");
//     }
//     else if (event.data === "Ivory:") {
//         console.log("Received Ivory message");
//         this.app.fire("ui:Ivory");
//     }
//     else if (event.data === "GoldMetallic:") {
//         console.log("Received GoldMetallic message");
//         this.app.fire("ui:GoldMetallic");
//     }
//     else if (event.data === "Lemon:") {
//         console.log("Received Lemon message");
//         this.app.fire("ui:Lemon");
//     }
//     else if (event.data === "BrightYellow:") {
//         console.log("Received BrightYellow message");
//         this.app.fire("ui:BrightYellow");
//     }
//     else if (event.data === "LucidYellow:") {
//         console.log("Received LucidYellow message");
//         this.app.fire("ui:LucidYellow");
//     }
//     else if (event.data === "Envy:") {
//         console.log("Received Envy message");
//         this.app.fire("ui:Envy");
//     }
//     else if (event.data === "KellyGreen:") {
//         console.log("Received KellyGreen message");
//         this.app.fire("ui:KellyGreen");
//     }
//     else if (event.data === "LightGreen:") {
//         console.log("Received LightGreen message");
//         this.app.fire("ui:LightGreen");
//     }
//     else if (event.data === "Teal:") {
//         console.log("Received Teal message");
//         this.app.fire("ui:Teal");
//     }
//     else if (event.data === "MidnightBlue:") {
//         console.log("Received MidnightBlue message");
//         this.app.fire("ui:MidnightBlue");
//     }
//     else if (event.data === "BoatBlue:") {
//         console.log("Received BoatBlue message");
//         this.app.fire("ui:BoatBlue");
//     }
//     else if (event.data === "DeepBlueMetallic:") {
//         console.log("Received DeepBlueMetallic message");
//         this.app.fire("ui:DeepBlueMetallic");
//     }
//     else if (event.data === "BlueMetallic:") {
//         console.log("Received BlueMetallic message");
//         this.app.fire("ui:BlueMetallic");
//     }
//     else if (event.data === "BlueRaspberry:") {
//         console.log("Received BlueRaspberry message");
//         this.app.fire("ui:BlueRaspberry");
//     }
//     else if (event.data === "CosmicBlue:") {
//         console.log("Received CosmicBlue message");
//         this.app.fire("ui:CosmicBlue");
//     }
//     else if (event.data === "IntenseBlue:") {
//         console.log("Received IntenseBlue message");
//         this.app.fire("ui:IntenseBlue");
//     }
//     else if (event.data === "BlueFire:") {
//         console.log("Received BlueFire message");
//         this.app.fire("ui:BlueFire");
//     }
//     else if (event.data === "CardinalRed:") {
//         console.log("Received CardinalRed message");
//         this.app.fire("ui:CardinalRed");
//     }
//     else if (event.data === "SkyBlue:") {
//         console.log("Received SkyBlue message");
//         this.app.fire("ui:SkyBlue");
//     }
//     else if (event.data === "Fuchsia:") {
//         console.log("Received Fuchsia message");
//         this.app.fire("ui:Fuchsia");
//     }
//     else if (event.data === "HotPink:") {
//         console.log("Received HotPink message");
//         this.app.fire("ui:HotPink");
//     }
//     else if (event.data === "BlackRose:") {
//         console.log("Received BlackRose message");
//         this.app.fire("ui:BlackRose");
//     }
//     else if (event.data === "Explosion:") {
//         console.log("Received Explosion message");
//         this.app.fire("ui:Explosion");
//     }
//     else if (event.data === "Wicked:") {
//         console.log("Received Wicked message");
//         this.app.fire("ui:Wicked");
//     }
//     else if (event.data === "EmberBlack:") {
//         console.log("Received EmberBlack message");
//         this.app.fire("ui:EmberBlack");
//     }
//     else if (event.data === "GalaxyBlack:") {
//         console.log("Received GalaxyBlack message");
//         this.app.fire("ui:GalaxyBlack");
//     }
//     else if (event.data === "Cinder:") {
//         console.log("Received Cinder message");
//         this.app.fire("ui:Cinder");
//     }
//     else if (event.data === "RedMetallic:") {
//         console.log("Received RedMetallic message");
//         this.app.fire("ui:RedMetallic");
//     }
//     else if (event.data === "DragonFireRed:") {
//         console.log("Received DragonFireRed message");
//         this.app.fire("ui:DragonFireRed");
//     }
//     else if (event.data === "DarkRed:") {
//         console.log("Received DarkRed message");
//         this.app.fire("ui:DarkRed");
//     }
//     else if (event.data === "FlameRed:") {
//         console.log("Received FlameRed message");
//         this.app.fire("ui:FlameRed");
//     }
//     else if (event.data === "RodRed:") {
//         console.log("Received RodRed message");
//         this.app.fire("ui:RodRed");
//     }
//     else if (event.data === "GoldSparkle:") {
//         console.log("Received GoldSparkle message");
//         this.app.fire("ui:GoldSparkle");
//     }
//     else if (event.data === "FieryOrange:") {
//         console.log("Received FieryOrange message");
//         this.app.fire("ui:FieryOrange");
//     }
//     else if (event.data === "MatteLiquidCopper:") {
//         console.log("Received MatteLiquidCopper message");
//         this.app.fire("ui:MatteLiquidCopper");
//     }
//     else if (event.data === "BurntOrange:") {
//         console.log("Received BurntOrange message");
//         this.app.fire("ui:BurntOrange");
//     }
//     else if (event.data === "DeepOrange:") {
//         console.log("Received DeepOrange message");
//         this.app.fire("ui:DeepOrange");
//     }
//     else if (event.data === "NightBlue:") {
//         console.log("Received NightBlue message");
//         this.app.fire("ui:NightBlue");
//     }
//     else if (event.data === "DarkBlue:") {
//         console.log("Received DarkBlue message");
//         this.app.fire("ui:DarkBlue");
//     }
//     else if (event.data === "BrightOrange:") {
//         console.log("Received BrightOrange message");
//         this.app.fire("ui:BrightOrange");
//     }
//     else if (event.data === "Sunflower:") {
//         console.log("Received Sunflower message");
//         this.app.fire("ui:Sunflower");
//     }
//     else if (event.data === "IceBlue:") {
//         console.log("Received IceBlue message");
//         this.app.fire("ui:IceBlue");
//     }



//     else if (event.data === "greyStripsMaterial:") {
//         console.log("Received greyStripsMaterial message");
//         this.app.fire("ui:greyStripsMaterial");
//     }
//     else if (event.data === "brownStripsMaterial:") {
//         console.log("Received brownStripsMaterial message");
//         this.app.fire("ui:brownStripsMaterial");
//     }
//     else if (event.data === "whiteStripsMaterial:") {
//         console.log("Received whiteStripsMaterial message");
//         this.app.fire("ui:whiteStripsMaterial");
//     }
//     else if (event.data === "blackStripsMaterial:") {
//         console.log("Received blackStripsMaterial message");
//         this.app.fire("ui:blackStripsMaterial");
//     }
//     else if (event.data === "nblueStripsMaterial:") {
//         console.log("Received nblueStripsMaterial message");
//         this.app.fire("ui:nblueStripsMaterial");
//     }
// }.bind(this);
// };


// // update code called every frame
// HtmlHandler.prototype.update = function(dt) {

// };




var HtmlHandler = pc.createScript('htmlHandler');

// initialize code called once per entity
HtmlHandler.prototype.onKeyDown = function (e) {

    const halfCapMaterials = this.app.assets.findByTag('halfCapMat')
    const halfCapMaterials0 = this.app.assets.findByTag('halfCapMat0')
    const pload = this.app.root.findByTag('pload')
    const assets = this.app.assets.list();
    // Example: A key
    if (e.key === pc.KEY_C) {
        // this.frontTextAnim()
        // console.log('Pitch:', this.orbit.pitch);
        // console.log('Yaw:', this.orbit.yaw);
        // console.log('Distance:', this.orbit.distance);

    }
    if (e.key === pc.KEY_A) {
        console.log('Pitch:', this.orbit.pitch);
        console.log('Yaw:', this.orbit.yaw);
        console.log('Distance:', this.orbit.distance);
        const app = this.app;
        const vram = app.stats.vram;

        // Convert bytes to MB (1 MB = 1024 * 1024 bytes)
        const textureVramMB = vram.tex / (1024 * 1024);
        const meshVramMB = (vram.vb + vram.ib) / (1024 * 1024);
        const totalVramMB = textureVramMB + meshVramMB;

        console.log('textureVram', textureVramMB.toFixed(2) + ' MB');
        console.log('meshVram', meshVramMB.toFixed(2) + ' MB');
        console.log(`Total VRAM Used: ${totalVramMB.toFixed(2)} MB`);
    

    }
    // Example: Space key

};
HtmlHandler.prototype.initialize = function () {
    this.cameraEnt = this.app.root.findByName('Main Camera');
    this.orbit = this.cameraEnt.script.orbitCamera;
    // this.app.keyboard.on(pc.EVENT_KEYDOWN, this.onKeyDown, this);
    window.onmessage = function (event) {
        console.log(event.data);
        if (event.data === "BlackMetallic:") {
            console.log("Received BlackMetallic message");
            this.app.fire("ui:BlackMetallic");
        }
        else if (event.data === "AgateBlack:") {
            console.log("Received AgateBlack message");
            this.app.fire("ui:AgateBlack");
        }
        else if (event.data === "Amethyst:") {
            console.log("Received Amethyst message");
            this.app.fire("ui:Amethyst");
        }
        else if (event.data === "BMWWhite:") {
            console.log("Received BMWWhite message");
            this.app.fire("ui:BMWWhite");
        }
        else if (event.data === "BourgogneRed:") {
            console.log("Received BourgogneRed message");
            this.app.fire("ui:BourgogneRed");
        }
        else if (event.data === "DarkEmerald:") {
            console.log("Received DarkEmerald message");
            this.app.fire("ui:DarkEmerald");
        }
        else if (event.data === "DesertYellow:") {
            console.log("Received DesertYellow message");
            this.app.fire("ui:DesertYellow");
        }
        else if (event.data === "Emerald:") {
            console.log("Received Emerald message");
            this.app.fire("ui:Emerald");
        }
        else if (event.data === "FirstLightKiss:") {
            console.log("Received FirstLightKiss message");
            this.app.fire("ui:FirstLightKiss");
        }
        else if (event.data === "FrozenBerry:") {
            console.log("Received FrozenBerry message");
            this.app.fire("ui:FrozenBerry");
        }
        else if (event.data === "GentianBlue:") {
            console.log("Received GentianBlue message");
            this.app.fire("ui:GentianBlue");
        }
        else if (event.data === "GildedRainbow:") {
            console.log("Received GildedRainbow message");
            this.app.fire("ui:GildedRainbow");
        }
        else if (event.data === "GlacialBlue:") {
            console.log("Received GlacialBlue message");
            this.app.fire("ui:GlacialBlue");
        }
        else if (event.data === "GlazedBlack:") {
            console.log("Received GlazedBlack message");
            this.app.fire("ui:GlazedBlack");
        }
        else if (event.data === "GraphiteGrey:") {
            console.log("Received GraphiteGrey message");
            this.app.fire("ui:GraphiteGrey");
        }
        else if (event.data === "HavanaBrown:") {
            console.log("Received HavanaBrown message");
            this.app.fire("ui:HavanaBrown");
        }
        else if (event.data === "IcebergRainbow:") {
            console.log("Received IcebergRainbow message");
            this.app.fire("ui:IcebergRainbow");
        }
        else if (event.data === "IridescentEmerald:") {
            console.log("Received IridescentEmerald message");
            this.app.fire("ui:IridescentEmerald");
        }
        else if (event.data === "IronMountain:") {
            console.log("Received IronMountain message");
            this.app.fire("ui:IronMountain");
        }
        else if (event.data === "LaserBlack:") {
            console.log("Received LaserBlack message");
            this.app.fire("ui:LaserBlack");
        }
        else if (event.data === "LiquidCopper:") {
            console.log("Received LiquidCopper message");
            this.app.fire("ui:LiquidCopper");
        }
        else if (event.data === "LoftyGreen:") {
            console.log("Received LoftyGreen message");
            this.app.fire("ui:LoftyGreen");
        }
        else if (event.data === "MahoganyRed:") {
            console.log("Received MahoganyRed message");
            this.app.fire("ui:MahoganyRed");
        }
        else if (event.data === "MaryKayPink:") {
            console.log("Received MaryKayPink message");
            this.app.fire("ui:MaryKayPink");
        }
        else if (event.data === "MatteBlack2:") {
            console.log("Received MatteBlack2 message");
            this.app.fire("ui:MatteBlack2");
        }
        else if (event.data === "MatteFrozenBerry:") {
            console.log("Received MatteFrozenBerry message");
            this.app.fire("ui:MatteFrozenBerry");
        }
        else if (event.data === "NardoGrey:") {
            console.log("Received NardoGrey message");
            this.app.fire("ui:NardoGrey");
        }
        else if (event.data === "OberonBlack:") {
            console.log("Received OberonBlack message");
            this.app.fire("ui:OberonBlack");
        }
        else if (event.data === "ObsidianDiamondBlack:") {
            console.log("Received ObsidianDiamondBlack message");
            this.app.fire("ui:ObsidianDiamondBlack");
        }
        else if (event.data === "PearlyWhite:") {
            console.log("Received PearlyWhite message");
            this.app.fire("ui:PearlyWhite");
        }
        else if (event.data === "PhantomPurpleBlue:") {
            console.log("Received PhantomPurpleBlue message");
            this.app.fire("ui:PhantomPurpleBlue");
        }
        else if (event.data === "PhantomPurpleGreen:") {
            console.log("Received PhantomPurpleGreen message");
            this.app.fire("ui:PhantomPurpleGreen");
        }
        else if (event.data === "RoseGrey:") {
            console.log("Received RoseGrey message");
            this.app.fire("ui:RoseGrey");
        }
        else if (event.data === "SaharanYellow:") {
            console.log("Received SaharanYellow message");
            this.app.fire("ui:SaharanYellow");
        }
        else if (event.data === "SatinCeramicWhite:") {
            console.log("Received SatinCeramicWhite message");
            this.app.fire("ui:SatinCeramicWhite");
        }
        else if (event.data === "SatinIronMountain:") {
            console.log("Received SatinIronMountain message");
            this.app.fire("ui:SatinIronMountain");
        }
        else if (event.data === "SatinKhakiCanary:") {
            console.log("Received SatinKhakiCanary message");
            this.app.fire("ui:SatinKhakiCanary");
        }
        else if (event.data === "SatinMuriwaiWhite:") {
            console.log("Received SatinMuriwaiWhite message");
            this.app.fire("ui:SatinMuriwaiWhite");
        }
        else if (event.data === "SatinRoseGold:") {
            console.log("Received SatinRoseGold message");
            this.app.fire("ui:SatinRoseGold");
        }
        else if (event.data === "SilverGrey:") {
            console.log("Received SilverGrey message");
            this.app.fire("ui:SilverGrey");
        }
        else if (event.data === "SilverRainbow:") {
            console.log("Received SilverRainbow message");
            this.app.fire("ui:SilverRainbow");
        }
        else if (event.data === "StardustPurple:") {
            console.log("Received StardustPurple message");
            this.app.fire("ui:StardustPurple");
        }
        else if (event.data === "SunsetRainbow:") {
            console.log("Received SunsetRainbow message");
            this.app.fire("ui:SunsetRainbow");
        }
        else if (event.data === "TealRainbow:") {
            console.log("Received TealRainbow message");
            this.app.fire("ui:TealRainbow");
        }
        else if (event.data === "TiffanyBlue:") {
            console.log("Received TiffanyBlue message");
            this.app.fire("ui:TiffanyBlue");
        }
        else if (event.data === "WindsorBlue:") {
            console.log("Received WindsorBlue message");
            this.app.fire("ui:WindsorBlue");
        }
        else if (event.data === "SatinNardoGrey:") {
            console.log("Received SatinNardoGrey message");
            this.app.fire("ui:SatinNardoGrey");
        }
        else if (event.data === "BrightOrange:") {
            console.log("Received BrightOrange message");
            this.app.fire("ui:BrightOrange");
        }
        else if (event.data === "Sunflower:") {
            console.log("Received Sunflower message");
            this.app.fire("ui:Sunflower");
        }
        else if (event.data === "IceBlue:") {
            console.log("Received IceBlue message");
            this.app.fire("ui:IceBlue");
        }



        else if (event.data === "greyStripsMaterial:") {
            console.log("Received greyStripsMaterial message");
            this.app.fire("ui:greyStripsMaterial");
        }
        else if (event.data === "brownStripsMaterial:") {
            console.log("Received brownStripsMaterial message");
            this.app.fire("ui:brownStripsMaterial");
        }
        else if (event.data === "whiteStripsMaterial:") {
            console.log("Received whiteStripsMaterial message");
            this.app.fire("ui:whiteStripsMaterial");
        }
        else if (event.data === "blackStripsMaterial:") {
            console.log("Received blackStripsMaterial message");
            this.app.fire("ui:blackStripsMaterial");
        }
        else if (event.data === "nblueStripsMaterial:") {
            console.log("Received nblueStripsMaterial message");
            this.app.fire("ui:nblueStripsMaterial");
        }

        else if (event.data === "blackFloorMat:") {
            console.log("Received blackFloorMat message");
            this.app.fire("ui:blackFloorMat");
        }
        else if (event.data === "whiteFloorMat:") {
            console.log("Received whiteFloorMat message");
            this.app.fire("ui:whiteFloorMat");
        }
        else if (event.data === "FloorCamera:") {
            console.log("Floor Camera Message Received");

            this.orbit.pitch = -42.5;
            this.orbit.yaw = -234.25;
            this.orbit.distance = 10.41;
        }
        else if (event.data === "HullCamera:") {
            this.orbit.pitch = -3.8;
            this.orbit.yaw = -303.55;
            this.orbit.distance = 15;
        }

        else if (event.data === "StripeCamera:") {
            this.orbit.pitch = -3.8;
            this.orbit.yaw = -303.55;
            this.orbit.distance = 15;
        }

    }.bind(this);

};


// update code called every frame
HtmlHandler.prototype.update = function (dt) {

};