import * as THREE from "three/webgpu";
import { unlitMetal } from "../../utils/shaders/composites/defaultCeiling";

const material = new THREE.MeshPhysicalMaterial({
    color: 0x575757,
    metalness: 0.85,
    anisotropy: 0.25,
    roughness: 0.15,
    iridescence: 0.3,
    wireframe: false,
});

const unlitMetalMat = (() => {
    const mat = new THREE.MeshBasicNodeMaterial();
    mat.colorNode = unlitMetal();
    return mat;
})();

export { material as metal, unlitMetalMat };
