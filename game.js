window.addEventListener("DOMContentLoaded", function () {

    const canvas = document.getElementById("gameCanvas");

    const engine = new BABYLON.Engine(canvas, true);

    const scene = new BABYLON.Scene(engine);

    scene.clearColor = new BABYLON.Color4(
        0.53,
        0.81,
        0.98,
        1
    );

    // Камера

    const camera = new BABYLON.ArcRotateCamera(
        "camera",
        Math.PI / 2,
        1.2,
        20,
        new BABYLON.Vector3(0, 1, 0),
        scene
    );

    camera.attachControl(canvas, true);

    camera.lowerRadiusLimit = 8;
    camera.upperRadiusLimit = 40;

    // Свет

    const light = new BABYLON.HemisphericLight(
        "sun",
        new BABYLON.Vector3(0, 1, 0),
        scene
    );

    light.intensity = 1.2;

    // Земля

    const ground = BABYLON.MeshBuilder.CreateGround(
        "ground",
        {
            width: 300,
            height: 300
        },
        scene
    );

    const groundMaterial =
        new BABYLON.StandardMaterial(
            "groundMaterial",
            scene
        );

    groundMaterial.diffuseColor =
        new BABYLON.Color3(
            0.25,
            0.65,
            0.25
        );

    ground.material = groundMaterial;

    // Игрок

    const player =
        BABYLON.MeshBuilder.CreateCapsule(
            "player",
            {
                radius: 0.4,
                height: 2
            },
            scene
        );

    player.position =
        new BABYLON.Vector3(
            0,
            1,
            0
        );

    // Материал игрока

    const playerMaterial =
        new BABYLON.StandardMaterial(
            "playerMaterial",
            scene
        );

    playerMaterial.diffuseColor =
        new BABYLON.Color3(
            1,
            1,
            1
        );

    player.material = playerMaterial;

    // Камера смотрит на игрока

    camera.lockedTarget = player;

    // Координаты движения

    let moveForward = false;
    let moveBackward = false;
    let moveLeft = false;
    let moveRight = false;

    const speed = 0.15;

    // Управление клавиатурой

    window.addEventListener(
        "keydown",
        function (event) {

            switch (event.key.toLowerCase()) {

                case "w":
                    moveForward = true;
                    break;

                case "s":
                    moveBackward = true;
                    break;

                case "a":
                    moveLeft = true;
                    break;

                case "d":
                    moveRight = true;
                    break;

            }

        }
    );

    window.addEventListener(
        "keyup",
        function (event) {

            switch (event.key.toLowerCase()) {

                case "w":
                    moveForward = false;
                    break;

                case "s":
                    moveBackward = false;
                    break;

                case "a":
                    moveLeft = false;
                    break;

                case "d":
                    moveRight = false;
                    break;

            }

        }
    );

    // Скрываем экран загрузки

    document
        .getElementById("loading")
        .style.display = "none";

    // Игровой цикл

    engine.runRenderLoop(function () {

        if (moveForward)
            player.position.z += speed;

        if (moveBackward)
            player.position.z -= speed;

        if (moveLeft)
            player.position.x -= speed;

        if (moveRight)
            player.position.x += speed;

        scene.render();

    });

    // Изменение размера окна

    window.addEventListener(
        "resize",
        function () {

            engine.resize();

        }
    );

});