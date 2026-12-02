import { Fn, mx_noise_float, vec3, vec2, uv } from "three/tsl"


const noiseShader = Fn(({scale=1, offset=vec2(0), amp=1, pivot=0}) => {
    return perlinNoise({st: uv(), scale, offset, amp, pivot});
});


const drawNoise = Fn(([st, scale, delta=0]) => {
    return perlinNoise({st, scale, offset: vec2(delta)})
})

const perlinNoise = Fn(({ st, scale=1, offset=vec2(0), amp=1, pivot=0}) => {
    const noise = mx_noise_float(st.mul(scale).add(offset), amp, pivot);
    return vec3(noise);
})

export {noiseShader, drawNoise}