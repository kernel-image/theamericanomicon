import { MeshBasicNodeMaterial } from "three/webgpu";
import { addPartiShaders } from "../../utils/shaders/composites/particleShader";
import {mix, color, clamp} from 'three/tsl';

const getPartiMat = ({colorA=0x111199, colorB=0x991111})=>{
    const mat = new MeshBasicNodeMaterial();
    const partiShader = clamp(addPartiShaders(), 0, 1);
    const albedo = mix(color(colorA), color(colorB), partiShader.x);
    mat.colorNode = albedo;
    mat.emissiveNode = albedo;
    return mat;
}

export {getPartiMat}