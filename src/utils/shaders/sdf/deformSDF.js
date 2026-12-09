import { Fn, abs, max, smoothstep, float, vec2, sqrt } from "three/tsl";
import { drawSDF } from "./drawSdf";
import { SDF_CENTER } from "./center";

const deformSDF = Fn(({ p, b, idx, drawFn, distortionFn, maxDisp, speed }) => {
    const d = drawFn({ p, b });

    const local = p.sub(SDF_CENTER);
    const A = distortionFn({ p: local, k: float(idx).add(speed) });
    // edge-localisation: 1 on the edge → 0 at maxDisp away from it
    const w = float(1).sub(smoothstep(0, max(maxDisp, 0.0001), abs(d)));

    return d.sub(A.mul(w));
});

const drawDeformedSDF = ({
    p,
    b,
    idx,
    drawFn,
    distortionFn,
    maxDisp,
    expantion,
    outline,
    speed,
    echoAmt,
    echoStrength,
    echoFreq,
}) => {
    const d = deformSDF({ p, b, idx, drawFn, distortionFn, maxDisp, speed });
    //omitting echoMinD default here since it causes interesting artifacts
    return drawSDF({
        d,
        expantion,
        outline,
        echoAmt,
        echoStrength,
        echoFreq /*echoMinD:0*/,
    });
};

export { drawDeformedSDF };
