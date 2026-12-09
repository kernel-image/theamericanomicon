import { MeshBasicNodeMaterial } from "three/webgpu";
import { mix, color, time, mod, sin, cos, vec2 } from "three/tsl";
import { noiseShader } from "../../utils/shaders/generators/noise";

const getNoiseMat = () => {
    const mat = new MeshBasicNodeMaterial();
    const shade = noiseShader({
        scale: time.mul(0.5).mod(50),
        offset: vec2(time.mul(0.1), time.mul(-0.1)),
    });
    mat.colorNode = shade;
    mat.emissiveNode = shade;
    return mat;
};

export { getNoiseMat };
