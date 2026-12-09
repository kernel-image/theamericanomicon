import { MeshBasicNodeMaterial } from "three/webgpu";
import { drawBricks } from "../../utils/shaders/composites/defaultBrick";
import { getLighting } from "../../utils/simpleLight";
import { color } from "three/tsl";

const brickMat = (() => {
    const mat = new MeshBasicNodeMaterial();
    const albedo = drawBricks();

    mat.colorNode = getLighting({
        albedo,
        groundColor: color(0x221100),
        skyColor: color(0x333333),
    });

    return mat;
})();

export { brickMat };
