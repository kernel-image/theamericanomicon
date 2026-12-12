import { MeshBasicNodeMaterial } from "three/webgpu";
import { polyArrayShader } from "../../utils/shaders/composites/polyArrayShader";

const polarMat = (() => {
    const mat = new MeshBasicNodeMaterial();
    const shade = polyArrayShader({});
    mat.colorNode = shade;
    return mat;
})();

export { polarMat };
