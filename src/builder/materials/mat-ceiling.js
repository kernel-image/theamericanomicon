import * as THREE from "three/webgpu";
import {
    ceilingAlbedo,
    ceilingRingLight,
} from "@/utils/shaders/composites/defaultCeiling";

const ceilingMat = (() => {
    const mat = new THREE.MeshBasicNodeMaterial();
    const albedo = ceilingAlbedo();
    mat.colorNode = albedo;
    return mat;
})();

export { ceilingMat };
