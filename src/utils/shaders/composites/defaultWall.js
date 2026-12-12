import {
    Fn,
    vec2,
    vec3,
    uv,
    time,
    fract,
    smoothstep
} from "three/tsl";
import { box } from "../sdf/sdf-box";
import { mirrorGrid } from "../generators/grid";
import {
    roundCornerSDF,
    getRoundessFromNormalizedInput,
} from "../behaviorNodes/roundCorners";

export const defaultWallShader = Fn(
    ({ size = 0.04, roundness = 0.1 }) => {
        const st = fract(uv());
        const out = mirrorGrid({
            p: st.add(vec2(time.mul(0.072), 0)),
            drawFn: box,
            s: 0.33,
            aspect: vec2(1, 1),
            gapPct: 0.5,
            theta: 0.6,
            ppTheta: time.mul(0.5),
        });
        out.assign(
            smoothstep(
                0,
                0.021,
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
