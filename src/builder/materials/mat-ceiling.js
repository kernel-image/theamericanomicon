import * as THREE from 'three/webgpu'
import { ceilingAlbedo } from '@/utils/shaders/composites/defaultCeiling';
import {oneMinus} from 'three/tsl';

const ceilingMat = (() => {
    const mat = new THREE.MeshStandardNodeMaterial();
    const albedo = ceilingAlbedo();
    // mat.colorNode = albedo;
    mat.emissiveNode = albedo;
    // mat.metallic = ceilingAlbedo().oneMinus();
    return mat;
})();

export { ceilingMat }