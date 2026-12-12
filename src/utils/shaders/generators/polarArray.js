import { Fn, min, atan, floor, TWO_PI, vec2 } from "three/tsl";
import { rotateCoords } from "../behaviorNodes/rotation";

const polarArray = /*@__PURE__*/ Fn(
    ({
        sdf,
        p,
        n,
        b,
        center = vec2(0.5),
        radius = 0.11,
        theta = 0.0,
        ppTheta = 0.0,
    }) => {
        const sp = TWO_PI.div(n);
        const tp = p.sub(center);
        const an = atan(tp.y, tp.x).sub(theta);
        const id = floor(an.div(sp));

        const a1 = sp.mul(id).add(theta);
        const a2 = sp.mul(id.add(1.0)).add(theta);
        const r1 = rotateCoords({ p: tp, theta: a1 });
        const r2 = rotateCoords({ p: tp, theta: a2 });
        const radialOffset = vec2(radius, 0);

        return min(
            sdf({ p: r1.sub(radialOffset), b, pt: vec2(0), theta: ppTheta }),
            sdf({ p: r2.sub(radialOffset), b, pt: vec2(0), theta: ppTheta }),
        );
    },
);

export { polarArray };
