import {Fn, color, smoothstep, mix, mx_noise_float, uv, vec2, vec3} from 'three/tsl';
import  { drawCircle } from '../sdf/sdf-circle';

const unlitMetal = /*@__PURE__*/ Fn(()=>{
    const baseColor = color(0x303031);
    const smallNoise = mx_noise_float(uv().mul(vec2(.01, 3000.0))).clamp(0.2, 0.31);
    const noisyBase = baseColor.mul(smallNoise);
    return noisyBase;
});

const ceilingAlbedo = /*@__PURE__*/ Fn(()=>{
    const ring = drawCircle(uv(), 0.333, 0.01, true);
    return unlitMetal().add(ring);
});

export {unlitMetal, ceilingAlbedo}