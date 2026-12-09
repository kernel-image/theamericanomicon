import { MeshBasicNodeMaterial } from "three/webgpu";
import { oscShader } from "../../utils/shaders/generators/oscillator";
import { mix, color, time } from "three/tsl";

const getOscMat = () => {
    const mat = new MeshBasicNodeMaterial();
    const shade = oscShader({ offset: time, freq: time.mul(0.01).mod(10) });
    mat.colorNode = shade;
    mat.emissiveNode = shade;
    return mat;
};

export { getOscMat };
