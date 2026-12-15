import { Fn, abs, max, smoothstep, float } from "three/tsl";
import { drawSDF } from "./drawSdf";
import { SDF_CENTER } from "./center";
import { roundCornerSDF } from "../behaviorNodes/roundCorners";
import { rotateCoords } from "../behaviorNodes/rotation";

const deformSDF = Fn(
    ({
        p,
        b,
        idx,
        drawFn,
        distortionFn,
        maxDisp,
        speed,
        roundness,
        theta,
        ppTheta,
        ppb,
        particleCount,
    }) => {
        const d = roundCornerSDF({
            drawFn,
            p,
            b,
            theta,
            roundness,
            ppTheta,
            ppb,
            particleCount,
        });

        const local = rotateCoords({ p: p.sub(SDF_CENTER), theta });
        const A = distortionFn({ p: local, k: float(idx).add(speed) });
        // edge-localisation: 1 on the edge → 0 at maxDisp away from it
        const w = float(1).sub(smoothstep(0, max(maxDisp, 0.0001), abs(d)));

        return d.sub(A.mul(w));
    },
);

const drawDeformedSDF = ({
    p,
    b,
    idx,
    drawFn,
    distortionFn,
    maxDisp,
    feather,
    outline,
    speed,
    echoAmt,
    echoStrength,
    echoFreq,
    echoMinD,
    roundness,
    theta,
    ppTheta,
    ppb,
    particleCount,
}) => {
    const d = deformSDF({
        p,
        b,
        idx,
        drawFn,
        distortionFn,
        maxDisp,
        speed,
        roundness,
        theta,
        ppTheta,
        ppb,
        particleCount,
    });
    return drawSDF({
        d,
        feather,
        outline,
        echoAmt,
        echoStrength,
        echoFreq,
        echoMinD,
    });
};

export { drawDeformedSDF };
