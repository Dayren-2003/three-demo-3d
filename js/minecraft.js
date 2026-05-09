import * as THREE from 'three';
import { FirstPersonControls } from 'three/addons/controls/FirstPersonControls.js';
import { ImprovedNoise } from 'three/addons/math/ImprovedNoise.js';
import * as BufferGeometryUtils from 'three/addons/utils/BufferGeometryUtils.js';

export function initMinecraft(container) {

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xbfd1e5);

    const camera = new THREE.PerspectiveCamera(
        60,
        container.clientWidth / container.clientHeight,
        1,
        20000
    );

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // 💡 LUCES (IMPORTANTE)
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.5);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(1, 1, 0.5);
    scene.add(dirLight);

    // 🧱 TEXTURA (TU IMAGEN)
    const texture = new THREE.TextureLoader().load('textures/atlas.png');
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.magFilter = THREE.NearestFilter;

    const material = new THREE.MeshLambertMaterial({ map: texture });

    // 🌍 TERRENO (PERLIN)
    const worldWidth = 64;
    const worldDepth = 64;

    const data = [];
    const perlin = new ImprovedNoise();
    const z = Math.random() * 100;

    for (let i = 0; i < worldWidth * worldDepth; i++) {
        const x = i % worldWidth;
        const y = Math.floor(i / worldWidth);
        data[i] = Math.abs(perlin.noise(x / 10, y / 10, z) * 10);
    }

    const geometries = [];
    const matrix = new THREE.Matrix4();
    const box = new THREE.BoxGeometry(10, 10, 10);

    for (let zPos = 0; zPos < worldDepth; zPos++) {
        for (let xPos = 0; xPos < worldWidth; xPos++) {

            const height = data[xPos + zPos * worldWidth] | 0;

            matrix.makeTranslation(
                xPos * 10 - worldWidth * 5,
                height * 10,
                zPos * 10 - worldDepth * 5
            );

            geometries.push(box.clone().applyMatrix4(matrix));
        }
    }

    const geometry = BufferGeometryUtils.mergeGeometries(geometries);

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 🎮 CONTROLES
    const controls = new FirstPersonControls(camera, renderer.domElement);
    controls.movementSpeed = 200;
    controls.lookSpeed = 0.1;

    camera.position.set(0, 200, 0);

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);
        controls.update(clock.getDelta());
        renderer.render(scene, camera);
    }

    animate();
}