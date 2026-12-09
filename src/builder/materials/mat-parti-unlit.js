import { MeshBasicNodeMaterial } from "three/webgpu";
import { compPartiLayers } from "../../utils/shaders/composites/particleShader";

const getPartiMat = (compMode = "brighten") => {
    const mat = new MeshBasicNodeMaterial();
    const partiShader = compPartiLayers(compMode);
    mat.colorNode = partiShader;
    return mat;
};

export { getPartiMat };
