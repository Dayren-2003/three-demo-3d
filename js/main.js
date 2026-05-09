import { initMinecraft } from './minecraft.js';
import { initMap } from './map.js';
import { initOrbit } from './orbit.js';
import { initPointer } from './pointer.js';
import { initTransform } from './transform.js';

window.onload = () => {

    initMinecraft(
        document.getElementById("minecraft")
    );

    initMap(
        document.getElementById("map")
    );

    initOrbit(
        document.getElementById("orbit")
    );

    initPointer(
        document.getElementById("pointer")
    );

    initTransform(
        document.getElementById("transform")
    );

};