import * as THREE from "three/webgpu";
import { defaultWallShader } from "../../utils/shaders";
import {
    positionLocal,
    normalLocal,
    normalize,
    dFdx,
    dFdy,
    cross,
    positionView,
    remapClamp,
} from "three/tsl";

const simpleBoxes = (() => {
    const mat = new THREE.MeshStandardNodeMaterial();
    const squares = defaultWallShader({});
    // const displaceAmount = squares.x.mul(0.25);
    // mat.positionNode = positionLocal.add(normalLocal.mul(displaceAmount));
    // recalculate normals
    // const displacedNormalView = normalize(cross(dFdx(positionView), dFdy(positionView)));
    // const albedo = (squares.x.add(0.15)).mul(remapClamp(displacedNormalView, -1, 1, 0.1, 1));
    mat.emissiveNode = squares;
    
    return mat;
})();

export { simpleBoxes };
