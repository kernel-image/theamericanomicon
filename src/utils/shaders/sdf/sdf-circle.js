import * as THREE from "three";
import { Fn, uv, smoothstep, vec3, vec2, length, abs, select } from "three/tsl";
import { drawSDF } from "./drawSdf";

const circle = /*@__PURE__*/ Fn(
    ({ p, b, pt = vec2(0.5) }) => {
        return length(p.sub(pt)).sub(b);
    },
    { p: "vec2", b: "vec2", return: "float" },
);

const drawCircle = /*@__PURE__*/ Fn(
    ([p, b = vec2(0.2), expantion = 0.001, outline = false]) => {
        const d = circle({ p, b });
        const domain = select(outline, abs(d), d);
        return vec3(smoothstep(0, expantion, domain).oneMinus());
    },
    {
        p: "vec2",
        b: "vec2",
        expantion: "float",
        outline: "bool",
        return: "vec3",
    },
);

const renderCircle = /*@__PURE__*/ Fn(
    ({
        p,
        b = vec2(0.5),
        outline = false,
        expantion = 0.001,
        echoAmt = 0.0,
        echoStrength = 0.0,
        echoFreq = 1.0,
        echoMinD = 0,
    }) => {
        const d = circle({ p, b });
        return drawSDF({
            d,
            outline,
            expantion,
            echoAmt,
            echoStrength,
            echoFreq,
            echoMinD,
        });
    },
    {
        p: "vec2",
        b: "vec2",
        outline: "bool",
        expantion: "float",
        echoAmt: "float",
        echoStrength: "float",
        echoFreq: "float",
        echoMinD: "float",
        return: "float",
    },
);

export { circle, drawCircle, renderCircle };
