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
    mix,
} from "three/tsl";
import { box } from "../sdf/sdf-box";
import { triangle } from "../sdf/sdf-triangle";
import { polarArray } from "../generators/polarArray";
import {
    roundCornerSDF,
    getRoundessFromNormalizedInput,
} from "../behaviorNodes/roundCorners";

export const polyArrayShader = Fn(
    ({ maxShapes = 2, size = 0.044, roundness = 0.1, speed = 0.1 }) => {
        const st = fract(uv());
        let out = float(1e6).toVar();

        Loop(maxShapes, ({ i }) => {
            const x = fract(float(i).div(maxShapes).add(time.mul(speed)));
            const pt = vec2(x, 0.5);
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
        return mix(
            mix(vec3(1, 0, 0), vec3(0, 0, 1), out),
            mix(vec3(0, 0, 1), vec3(1, 0, 0), out),
            fract(time.mul(0.1)),
        );
    },
);
