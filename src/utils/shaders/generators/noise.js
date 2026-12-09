import { Fn, mx_noise_float, vec3, vec2, uv } from "three/tsl";

const noiseShader = Fn(
    ({ scale = 1, offset = vec2(0), amp = 1, pivot = 0 }) => {
        return vec3(perlinNoise({ st: uv(), scale, offset, amp, pivot }));
    },
);

const drawNoise = Fn(({ p, b, offset }) => {
    return perlinNoise({ p, b, offset }).oneMinus();
});

const perlinNoise = Fn(({ p, b = 1, offset = vec2(0), amp = 1, pivot = 0 }) => {
    return mx_noise_float(p.mul(b).add(offset), amp, pivot);
});

export { noiseShader, drawNoise, perlinNoise };
