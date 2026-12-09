import * as THREE from "three/webgpu";
import { abyss } from "../../utils/shaders/composites/abyssShader";

const abyssMat = (() => {
    const mat = new THREE.MeshBasicNodeMaterial();
    mat.colorNode = abyss();
    return mat;
})();

export { abyssMat };
