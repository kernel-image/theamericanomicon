import { MeshBasicNodeMaterial } from "three/webgpu";
import { compLayers } from "../../utils/shaders/composites/particleShader";

const getPartiMat = (compMode='brighten')=>{
    const mat = new MeshBasicNodeMaterial();
    const partiShader = compLayers(compMode);
    mat.colorNode = partiShader;
    mat.emissiveNode = partiShader;
    return mat;
}

export {getPartiMat}
