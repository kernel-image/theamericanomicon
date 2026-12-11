import { Fn, Loop, vec2, vec3, uv, float, time, fract, smoothstep, min, select } from "three/tsl";
import { box } from "../sdf/sdf-box";
import { triangle } from "../sdf/sdf-triangle";
import { roundCornerSDF, getRoundessFromNormalizedInput } from "../behaviorNodes/roundCorners";

export const defaultWallShader = Fn(({maxShapes = 1, size=.05, roundess= 0.15, speed = 0.1}) => {
    const st = fract(uv());
    let out = float(1e6).toVar();
    Loop(maxShapes, ({ i }) => {
        const x = fract(float(i).div(maxShapes).add(time.mul(speed)));
        // const d = box({p:st, b:vec2(size), pt: vec2(x, 0.5)});
        const d = triangle({p:st, b: size, pt: vec2(x, 0.5)});
        out.assign(min(out, d));
    });
    out.assign(smoothstep( 0, .001, 
        select(float(roundess).greaterThan(0), 
            roundCornerSDF(out, getRoundessFromNormalizedInput({input:roundess, size, sides:3})), 
            out)));
    return vec3(out.oneMinus());
});
