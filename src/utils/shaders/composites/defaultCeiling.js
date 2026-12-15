import { Fn, color, mx_noise_float, uv, vec2 } from "three/tsl";
import { renderCircle } from "../sdf/sdf-circle";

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
    return renderCircle({
        p: uv(),
        b: 0.333,
        feather: 0.01,
        outline: true,
    }).oneMinus();
});

const ceilingAlbedo = /*@__PURE__*/ Fn(() => {
    return unlitMetal().add(ceilingRingLight());
});

export { unlitMetal, ceilingRingLight, ceilingAlbedo };
