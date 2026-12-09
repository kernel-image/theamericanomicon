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
    float,
} from "three/tsl";
import { drawSDF } from "./drawSdf";

const box = /*@__PURE__@*/ Fn(
    ({ p = vec2(0.5), b = vec2(0.5), pt = vec2(0.5) }) => {
        const d = abs(p.sub(pt)).sub(b);
        return length(max(d, 0.0)).add(min(max(d.x, d.y), 0.0));
    },
    { p: "vec2", b: "vec2", pt: "vec2", return: "float" },
);

const drawBox = /*@__PURE__*/ Fn(
    ([p, b = vec2(0.5), expantion = 0.001, outline = false]) => {
        const d = box({ p, b });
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

const renderBox = /*@__PURE__*/ Fn(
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
        const d = box({ p, b });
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

export { box, drawBox, renderBox };
