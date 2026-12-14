import { Fn, abs, length, sign, If, sqrt, float, clamp, vec2 } from "three/tsl";
import { rotateCoords } from "../behaviorNodes/rotation";
import { getRoundessFromNormalizedInput } from "../behaviorNodes/roundCorners";
import { drawSDF } from "./drawSdf";

const triangle = /*@_PURE_@*/ Fn(
    ({ p, b, pt = vec2(0.5), theta = 0.0 }) => {
        const k = sqrt(3.0);
        p = p.sub(pt).toVar();
        If(float(theta).equal(0).not(), () => {
            p.assign(rotateCoords({ p, theta }));
        });
        p.x.assign(abs(p.x).sub(float(b)));
        p.y.assign(p.y.add(float(b).div(k)));
        If(p.x.add(k.mul(p.y)).greaterThan(0.0), () => {
            p.assign(
                vec2(p.x.sub(k.mul(p.y)), p.x.mul(-1).mul(k).sub(p.y)).div(2.0),
            );
        });
        p.x.subAssign(clamp(p.x, b.mul(-2.0), 0.0));
        return length(p).mul(sign(p.y)).mul(-1);
    },
    {
        p: "vec2",
        b: "vec2",
        pt: "vec2",
        theta: "float",
        return: "float",
    },
);

const renderTriangle = /*@__PURE__*/ Fn(
    ({
        p,
        b = vec2(0.5),
        pt = vec2(0.5),
        theta = 0,
        outline = false,
        feather = 0.001,
        echoAmt = 0.0,
        echoStrength = 0.0,
        echoFreq = 1.0,
        echoMinD = 0,
        roundness = 0,
    }) => {
        const rounding = getRoundessFromNormalizedInput({
            input: roundness,
            size: b,
            sides: 3,
        });
        const d = triangle({ p, b, pt, theta }).sub(rounding);
        return drawSDF({
            d,
            outline,
            feather,
            echoAmt,
            echoStrength,
            echoFreq,
            echoMinD,
        });
    },
    {
        p: "vec2",
        b: "vec2",
        pt: "vec2",
        theta: "float",
        outline: "bool",
        feather: "float",
        echoAmt: "float",
        echoStrength: "float",
        echoFreq: "float",
        echoMinD: "float",
        roundness: "float",
        return: "float",
    },
);

export { triangle, renderTriangle };
