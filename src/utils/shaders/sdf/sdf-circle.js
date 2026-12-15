import { Fn, smoothstep, vec3, vec2, length, abs, select, float } from "three/tsl";
import { drawSDF } from "./drawSdf";

const circle = /*@__PURE__*/ Fn(
    ({ p, b, pt = vec2(0.5) }) => {
        return length(p.sub(pt)).sub(float(b));
    },
    { p: "vec2", b: "vec2", pt: "vec2", return: "float" },
);

const drawCircle = /*@__PURE__*/ Fn(
    ([p, b = vec2(0.2), feather = 0.001, outline = false]) => {
        const d = circle({ p, b });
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

const renderCircle = /*@__PURE__*/ Fn(
    ({
        p,
        b = vec2(0.5),
        pt = vec2(0.5),
        outline = false,
        feather = 0.001,
        echoAmt = 0.0,
        echoStrength = 0.0,
        echoFreq = 1.0,
        echoMinD = 0,
    }) => {
        const d = circle({ p, b, pt });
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
        outline: "bool",
        feather: "float",
        echoAmt: "float",
        echoStrength: "float",
        echoFreq: "float",
        echoMinD: "float",
        return: "float",
    },
);

export { circle, drawCircle, renderCircle };
