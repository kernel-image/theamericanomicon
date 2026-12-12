import { Fn, min, atan, floor, mat2, sin, cos, TWO_PI, vec2 } from "three/tsl";

const polarArray = /*@__PURE__*/ Fn(
    ({ sdf, p, n, b, c: center = vec2(0.5), radius = 0.11, theta = 0 }) => {
        const sp = TWO_PI.div(n);
        const tp = p.sub(center);
        const an = atan(tp.y, tp.x).sub(theta);
        const id = floor(an.div(sp));

        const a1 = sp.mul(id).add(theta);
        const a2 = sp.mul(id.add(1.0)).add(theta);
        const r1 = mat2(cos(a1), sin(a1).mul(-1), sin(a1), cos(a1)).mul(tp);
        const r2 = mat2(cos(a2), sin(a2).mul(-1), sin(a2), cos(a2)).mul(tp);

        const radialOffset = vec2(radius, 0);

        return min(
            sdf({ p: r1.sub(radialOffset), b, pt: vec2(0) }),
            sdf({ p: r2.sub(radialOffset), b, pt: vec2(0) }),
        );
    },
);

export { polarArray };
