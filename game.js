window.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("gameCanvas");

    const engine = new BABYLON.Engine(
        canvas,
        true
    );

    const scene = new BABYLON.Scene(engine);

    scene.clearColor = new BABYLON.Color4(
        0.53,
        0.81,
        0.98,
        1
    );

    const camera = new BABYLON.ArcRotateCamera(

        "camera",

        Math.PI / 2,

        1.2,

        20,

        new BABYLON.Vector3(0,0,0),

        scene

    );

    camera.attachControl(canvas,true);

    const light = new BABYLON.HemisphericLight(

        "sun",

        new BABYLON.Vector3(
            0,
            1,
            0
        ),

        scene

    );

    light.intensity = 1.2;

    const ground = BABYLON.MeshBuilder.CreateGround(

        "ground",

        {

            width:300,

            height:300

        },

        scene

    );

    const material = new BABYLON.StandardMaterial(

        "groundMaterial",

        scene

    );

    material.diffuseColor =
        new BABYLON.Color3(
            0.25,
            0.65,
            0.25
        );

    ground.material = material;

    let player;

BABYLON.SceneLoader.ImportMesh(
    "",
    "models/",
    "girl.glb",
    scene,
    function(meshes){

        player = meshes[0];

        player.name = "player";

        player.position.y = 0;

        player.scaling = new BABYLON.Vector3(
            1,
            1,
            1
        );

    }
);

    document
        .getElementById("loading")
        .style.display="none";

    engine.runRenderLoop(function(){

        scene.render();

    });

    window.addEventListener(

        "resize",

        function(){

            engine.resize();

        }

    );

});