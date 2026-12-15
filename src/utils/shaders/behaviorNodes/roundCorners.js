import { Fn, float, remap, tan, PI, reciprocal } from "three/tsl";

const roundCornerSDF = Fn(
    ({
        p,
        b,
        theta,
        pt,
        feather,
        outline,
        echoAmt,
        echoStrength,
        echoFreq,
        echoMinD,
        roundness,
        ppTheta,
        ppb,
        particleCount,
        drawFn,
    }) => {
        const rounding = getRoundessFromNormalizedInput({
            input: roundness,
            size: b,
            sides: 3,
        });
        // sub amt from sdf primitive b to offset expantion
        const adustedBounds = b.sub(rounding);
        const d = drawFn({
            p,
            b: adustedBounds,
            theta,
            pt,
            feather,
            outline,
            echoAmt,
            echoStrength,
            echoFreq,
            echoMinD,
            ppTheta,
            ppb,
            particleCount,
        });
        return d.sub(rounding);
    },
);

const getRoundessFromNormalizedInput = Fn(({ input, size, sides }) => {
    // when input is 1, shape is still recognizable, at around 1.75 it is a circle
    return remap(
        float(input),
        0,
        1,
        0,
        float(size).mul(reciprocal(tan(PI.div(sides)))),
    );
});

export { roundCornerSDF, getRoundessFromNormalizedInput };
