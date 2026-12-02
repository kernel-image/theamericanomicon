import { MeshBasicNodeMaterial } from "three/webgpu";
import { compLayers } from "../../utils/shaders/composites/particleShader";

const getPartiMat = ()=>{
    const mat = new MeshBasicNodeMaterial();
    const partiShader = compLayers('darken');
    mat.colorNode = partiShader;
    mat.emissiveNode = partiShader;
    return mat;
}

export {getPartiMat}
