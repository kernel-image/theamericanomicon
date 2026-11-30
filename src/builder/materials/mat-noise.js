import { MeshBasicNodeMaterial } from "three/webgpu";
import {mix, color, time, mod, sin, cos, vec2} from 'three/tsl';
import { noiseShader } from "../../utils/shaders/generators/noise";

const getNoiseMat = ()=>{
    const mat = new MeshBasicNodeMaterial();
    const shade = noiseShader({scale: time.mod(100), offset: vec2(sin(time.mul(0.1)), cos(time.mul(-0.1)))});
    mat.colorNode = shade;
    mat.emissiveNode = shade;
    return mat;
}

export {getNoiseMat}