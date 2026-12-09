import { Fn, vec3, vec2, uv, time, fract, cos, mix } from "three/tsl";
import { renderBox } from "../sdf/sdf-box";

const abyss = Fn(
    ({
        colorA = vec3(1, 0, 0),
        colorB = vec3(0, 0, 1),
        speed = 1.2,
        timeOffset = 0,
    }) => {
        const p = uv();
        const box = renderBox({
            p,
            b: vec2(fract(time.mul(speed).add(timeOffset)).oneMinus()),
            outline: true,
            expantion: 0.1,
            echoAmt: 200,
            echoStrength: 1,
            echoFreq: 4,
            echoMinD: -99.0,
        });
        return mix(
            vec3(0),
            mix(colorA, colorB, cos(p.x.mul(6.28)).mul(0.5).add(0.5)),
            box,
        );
    },
);

export { abyss };
