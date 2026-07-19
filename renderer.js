import * as THREE from "three";

export function createRenderer() {

    const renderer = new THREE.WebGLRenderer({

        antialias: true,
        alpha: false,
        powerPreference: "high-performance"

    });

    renderer.setPixelRatio(

        Math.min(window.devicePixelRatio, 2)

    );

    renderer.setSize(

        window.innerWidth,
        window.innerHeight

    );

    renderer.shadowMap.enabled = true;

    renderer.shadowMap.type =
        THREE.PCFSoftShadowMap;

    renderer.outputColorSpace =
        THREE.SRGBColorSpace;

    renderer.toneMapping =
        THREE.ACESFilmicToneMapping;

    renderer.toneMappingExposure = 1.1;

    document.body.appendChild(

        renderer.domElement

    );

    window.addEventListener(

        "resize",

        () => {

            renderer.setSize(

                window.innerWidth,

                window.innerHeight

            );

            renderer.setPixelRatio(

                Math.min(

                    window.devicePixelRatio,

                    2

                )

            );

        }

    );

    return renderer;

}