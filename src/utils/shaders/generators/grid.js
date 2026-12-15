import { Fn, vec2, round, select, int, float } from "three/tsl";
import { rotateCoords } from "../behaviorNodes/rotation";

const mirrorGrid = Fn(
    ({
        p,
        drawFn,
        s = 0.1,
        aspect = vec2(1, 1),
        gapPct = 0.1,
        theta = 0.0,
        ppTheta = 0.0,
        outline = false,
        feather = 0.001,
        echoAmt = 0,
        echoStrength = 0,
        echoFreq = 12,
        echoMinD = 0,
        roundness = 0,
    }) => {
        p = rotateCoords({ p, theta }).toVar(); // global grid rotation
        const cell = aspect.mul(s);
        const id = round(p.div(cell));
        const r = p.sub(id.mul(cell));
        // mirroring
        p.assign(
            vec2(
                select(int(id.x).bitAnd(int(1)).equal(0), r.x, r.x.mul(-1)),
                select(int(id.y).bitAnd(int(1)).equal(0), r.y, r.y.mul(-1)),
            ),
        );
        // per particle rotation
        p.assign(rotateCoords({ p, theta: ppTheta })); //TODO: provide option for id multiplier
        const b = cell.div(2).mul(float(gapPct).oneMinus()); //TODO: provide option for id multiplier
        return drawFn({
            p,
            b,
            pt: vec2(0),
            theta: 0,
            outline,
            feather,
            echoAmt,
            echoStrength,
            echoFreq,
            echoMinD,
            roundness,
        });
    },
);

const composeGridLayer = (drawFn) =>
    Fn(
        ({
            p,
            b,
            outline,
            feather,
            echoAmt,
            echoStrength,
            echoFreq,
            echoMinD,
            roundness,
            theta,
            ppTheta,
        }) =>
            mirrorGrid({
                p,
                drawFn,
                s: b.x,
                gapPct: b.y,
                outline,
                feather,
                echoAmt,
                echoStrength,
                echoFreq,
                echoMinD,
                roundness,
                theta,
                ppTheta,
            }),
    );

export { mirrorGrid, composeGridLayer };
