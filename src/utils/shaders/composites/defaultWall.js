import { Fn, Loop, vec2, vec3, uv, float, time, fract, smoothstep, min, select, remapClamp } from "three/tsl";
// import { box } from "../sdf/sdf-box";
import { triangle } from "../sdf/sdf-triangle";
import { roundCornerSDF } from "../behaviorNodes/roundCorners";

export const defaultWallShader = Fn(({maxShapes = 1, size=.06, roundess= 1, speed = 0.1}) => {
    const st = fract(uv());
    let out = float(1e6).toVar();
    Loop(maxShapes, ({ i }) => {
        const x = fract(float(i).div(maxShapes).add(time.mul(speed)));
        // const boxD = box({p:st, b:vec2(0.06, 0.06), pt: vec2(x, 0.5)});
        const triD = triangle({p:st, b: size, pt: vec2(x, 0.5)});
        out.assign(min(out, triD));
    });
    out.assign(smoothstep( 0, .001, 
        select(float(roundess).greaterThan(0), 
            roundCornerSDF(out, remapClamp(float(roundess), 0, 1, 0, float(size).mul(2))), 
            out)));
    return vec3(out.oneMinus());
});
