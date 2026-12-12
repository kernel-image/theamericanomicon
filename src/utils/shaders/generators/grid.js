import { Fn, vec2, round, select, int, float, If } from "three/tsl";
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
        p.assign(rotateCoords({ p, theta: ppTheta }));
        const b = cell.div(2).mul(float(gapPct).oneMinus());
        return drawFn({ p, b, pt: vec2(0), theta: 0 });
    },
);

export { mirrorGrid };
