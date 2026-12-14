import {
    Fn,
    vec2,
    vec3,
    min,
    max,
    abs,
    length,
    smoothstep,
    select,
    If,
    float,
} from "three/tsl";
import { rotateCoords } from "../behaviorNodes/rotation";
import { drawSDF } from "./drawSdf";
import { getRoundessFromNormalizedInput } from "../behaviorNodes/roundCorners";

const box = /*@__PURE__@*/ Fn(
    ({ p, b = vec2(0.5), pt = vec2(0.5), theta = 0.0 }) => {
        p = p.sub(pt).toVar();
        If(float(theta).equal(0).not(), () => {
            p.assign(rotateCoords({ p, theta }));
        });
        p.assign(abs(p).sub(b));
        return length(max(p, 0.0)).add(min(max(p.x, p.y), 0.0));
    },
    { p: "vec2", b: "vec2", pt: "vec2", theta: "float", return: "float" },
);

const drawBox = /*@__PURE__*/ Fn(
    ([p, b = vec2(0.5), feather = 0.001, outline = false]) => {
        const d = box({ p, b });
        const domain = select(outline, abs(d), d);
        return vec3(smoothstep(0, feather, domain).oneMinus());
    },
    {
        p: "vec2",
        b: "vec2",
        feather: "float",
        outline: "bool",
        return: "vec3",
    },
);

const renderBox = /*@__PURE__*/ Fn(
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
            sides: 4,
        });
        const d = box({ p, b, pt, theta }).sub(rounding);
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

export { box, drawBox, renderBox };
