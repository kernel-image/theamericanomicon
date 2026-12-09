import {
    Fn,
    color,
    smoothstep,
    mix,
    mx_noise_float,
    uv,
    vec2,
    vec3,
} from "three/tsl";
import { drawCircle } from "../sdf/sdf-circle";

const unlitMetal = /*@__PURE__*/ Fn(() => {
    const baseColor = color(0x303031);
    const smallNoise = mx_noise_float(uv().mul(vec2(0.1, 500.0))).clamp(
        0.2,
        0.31,
    );
    const noisyBase = baseColor.mul(smallNoise);
    return noisyBase;
});

const ceilingRingLight = /*@_PURE_@*/ Fn(() => {
    return drawCircle(uv(), 0.333, 0.01, true);
});

const ceilingAlbedo = /*@__PURE__*/ Fn(() => {
    return unlitMetal().add(ceilingRingLight());
});

export { unlitMetal, ceilingRingLight, ceilingAlbedo };
