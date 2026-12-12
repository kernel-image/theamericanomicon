import {
    Fn,
    Loop,
    vec2,
    vec3,
    uv,
    float,
    time,
    fract,
    smoothstep,
    min,
    TWO_PI,
} from "three/tsl";
import { box } from "../sdf/sdf-box";
import { triangle } from "../sdf/sdf-triangle";
import { polarArray } from "../generators/polarArray";
import {
    roundCornerSDF,
    getRoundessFromNormalizedInput,
} from "../behaviorNodes/roundCorners";

export const defaultWallShader = Fn(
    ({ maxShapes = 3, size = 0.05, roundess = 0.15, speed = 0.1 }) => {
        const st = fract(uv());
        let out = float(1e6).toVar();
        Loop(maxShapes, ({ i }) => {
            const x = fract(float(i).div(maxShapes).add(time.mul(speed)));
            // const d = box({p:st, b:vec2(size), pt: vec2(x, 0.5)});
            // const d = triangle({p:st, b: size, pt: vec2(x, 0.5)});
            const d = polarArray({
                sdf: triangle,
                p: st,
                b: size,
                n: 8,
                center: vec2(x, 0.5),
                theta: time.mul(0.666).mod(TWO_PI),
            });
            out.assign(min(out, d));
        });
        out.assign(smoothstep(0, 0.001, out));
        return vec3(out.oneMinus());
    },
);
