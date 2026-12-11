import { Fn, Loop, vec2, vec3, uv, float, time, fract, smoothstep } from "three/tsl";
// import { box } from "../sdf/sdf-box";
import { triangle } from "../sdf/sdf-triangle";
import { roundCornerSDF } from "../behaviorNodes/roundCorners";

export const defaultWallShader = Fn(({maxShapes = 3, roundess= 0.75, speed = 0.1}) => {
    const st = fract(uv());
    let out = float(1).toVar();
    Loop(maxShapes, ({ i }) => {
        const x = fract(float(i).div(maxShapes).add(time.mul(speed)));
        // const boxD = box({p:st, b:vec2(0.06, 0.06), pt: vec2(x, 0.5)});
        const triD = triangle({p:st, b: 0.06, pt: vec2(x, 0.5)})
        // const roundD = roundCornerSDF(triD, roundess);
        out.mulAssign(smoothstep( 0, .001, triD));
    });
    return vec3(out.oneMinus());
});
