import { Fn, mx_noise_float, vec3, uv } from "three/tsl"


const noiseShader = Fn(({scale=1, offset=vec2(0), amp=1, pivot=0}) => {
    const noise = mx_noise_float(uv().mul(scale).add(offset), amp, pivot);
    return vec3(noise);
});

export {noiseShader}