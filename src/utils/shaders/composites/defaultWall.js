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
    If,
} from "three/tsl";
import { box } from "../sdf/sdf-box";
import { triangle } from "../sdf/sdf-triangle";
import { polarArray } from "../generators/polarArray";
import {
    roundCornerSDF,
    getRoundessFromNormalizedInput,
} from "../behaviorNodes/roundCorners";

export const defaultWallShader = Fn(
    ({ maxShapes = 2, size = 0.04, roundness = 0.1, speed = 0.1 }) => {
        const st = fract(uv());
        let out = float(1e6).toVar();
        Loop(maxShapes, ({ i }) => {
            const x = fract(float(i).div(maxShapes).add(time.mul(speed)));
            const pt = vec2(x, 0.5);
            // const d = box({p:st, b:vec2(size), pt: vec2(x, 0.5)});
            // const d = triangle({p:st, b: size, pt: vec2(x, 0.5)});
            const theta = time.mul(0.666).mod(TWO_PI);
            If(i.mod(2).equal(0), () => {
                const d = polarArray({
                    sdf: triangle,
                    p: st,
                    b: size,
                    n: 8,
                    center: pt,
                    theta,
                    ppTheta: theta,
                });
                out.assign(min(out, d));
            }).Else(() => {
                const d = polarArray({
                    sdf: box,
                    p: st,
                    b: size,
                    n: 8,
                    center: pt,
                    theta,
                    ppTheta: theta,
                });
                out.assign(min(out, d));
            });
        });
        out.assign(
            smoothstep(
                0,
                0.001,
                roundCornerSDF({
                    d: out,
                    amt: getRoundessFromNormalizedInput({
                        input: roundness,
                        size,
                        sides: 3,
                    }),
                }),
            ),
        );
        return vec3(out.oneMinus());
    },
);
