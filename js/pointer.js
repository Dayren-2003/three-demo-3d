import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

export function initPointer(container) {

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    scene.fog = new THREE.Fog(0xffffff, 0, 750);

    // CAMARA
    const camera = new THREE.PerspectiveCamera(
        75,
        container.clientWidth / container.clientHeight,
        1,
        1000
    );

    camera.position.y = 10;

    // RENDERER
    const renderer = new THREE.WebGLRenderer({ antialias: true });

    renderer.setSize(container.clientWidth, container.clientHeight);

    renderer.setPixelRatio(window.devicePixelRatio);

    renderer.outputColorSpace = THREE.SRGBColorSpace;

    container.appendChild(renderer.domElement);

    // CONTROLES
    const controls = new PointerLockControls(camera, renderer.domElement);

    container.addEventListener('click', () => {
        controls.lock();
    });

    scene.add(controls.object);

    // LUZ
    const light = new THREE.HemisphereLight(
        0xeeeeff,
        0x777788,
        2.5
    );

    light.position.set(0.5, 1, 0.75);

    scene.add(light);

    // =========================
    // PISO ORIGINAL THREE.JS
    // =========================

    let floorGeometry = new THREE.PlaneGeometry(
        2000,
        2000,
        100,
        100
    );

    floorGeometry.rotateX(-Math.PI / 2);

    const position = floorGeometry.attributes.position;

    const vertex = new THREE.Vector3();

    for (let i = 0; i < position.count; i++) {

        vertex.fromBufferAttribute(position, i);

        vertex.x += Math.random() * 20 - 10;
        vertex.y += Math.random() * 2;
        vertex.z += Math.random() * 20 - 10;

        position.setXYZ(i, vertex.x, vertex.y, vertex.z);
    }

    floorGeometry = floorGeometry.toNonIndexed();

    const colorsFloor = [];

    const color = new THREE.Color();

    const floorPosition = floorGeometry.attributes.position;

    for (let i = 0; i < floorPosition.count; i++) {

        color.setHSL(
            Math.random() * 0.3 + 0.5,
            0.75,
            Math.random() * 0.25 + 0.75
        );

        colorsFloor.push(color.r, color.g, color.b);
    }

    floorGeometry.setAttribute(
        'color',
        new THREE.Float32BufferAttribute(colorsFloor, 3)
    );

    const floorMaterial = new THREE.MeshBasicMaterial({
        vertexColors: true
    });

    const floor = new THREE.Mesh(floorGeometry, floorMaterial);

    scene.add(floor);

    // =========================
    // CAJAS ORIGINALES
    // =========================

    const boxGeometry = new THREE.BoxGeometry(
        20,
        20,
        20
    ).toNonIndexed();

    const boxPosition = boxGeometry.attributes.position;

    const colorsBox = [];

    for (let i = 0; i < boxPosition.count; i++) {

        color.setHSL(
            Math.random() * 0.3 + 0.5,
            0.75,
            Math.random() * 0.25 + 0.75
        );

        colorsBox.push(color.r, color.g, color.b);
    }

    boxGeometry.setAttribute(
        'color',
        new THREE.Float32BufferAttribute(colorsBox, 3)
    );

    for (let i = 0; i < 500; i++) {

        const boxMaterial = new THREE.MeshPhongMaterial({
            specular: 0xffffff,
            flatShading: true,
            vertexColors: true
        });

        const box = new THREE.Mesh(
            boxGeometry,
            boxMaterial
        );

        box.position.x =
            Math.floor(Math.random() * 20 - 10) * 20;

        box.position.y =
            Math.floor(Math.random() * 20) * 20 + 10;

        box.position.z =
            Math.floor(Math.random() * 20 - 10) * 20;

        scene.add(box);
    }

    // MOVIMIENTO
    let moveForward = false;
    let moveBackward = false;
    let moveLeft = false;
    let moveRight = false;

    document.addEventListener('keydown', (e) => {

        switch (e.code) {

            case 'KeyW':
                moveForward = true;
                break;

            case 'KeyS':
                moveBackward = true;
                break;

            case 'KeyA':
                moveLeft = true;
                break;

            case 'KeyD':
                moveRight = true;
                break;
        }
    });

    document.addEventListener('keyup', (e) => {

        switch (e.code) {

            case 'KeyW':
                moveForward = false;
                break;

            case 'KeyS':
                moveBackward = false;
                break;

            case 'KeyA':
                moveLeft = false;
                break;

            case 'KeyD':
                moveRight = false;
                break;
        }
    });

    // ANIMACION
    function animate() {

        requestAnimationFrame(animate);

        if (controls.isLocked) {

            if (moveForward) controls.moveForward(2);

            if (moveBackward) controls.moveForward(-2);

            if (moveLeft) controls.moveRight(-2);

            if (moveRight) controls.moveRight(2);
        }

        renderer.render(scene, camera);
    }

    animate();

    // RESPONSIVE
    window.addEventListener('resize', () => {

        camera.aspect =
            container.clientWidth / container.clientHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            container.clientWidth,
            container.clientHeight
        );
    });
}