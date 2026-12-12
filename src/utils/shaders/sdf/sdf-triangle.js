import { Fn, abs, length, sign, If, sqrt, float, clamp, vec2 } from "three/tsl";
import { rotateCoords } from "../behaviorNodes/rotation";

const triangle = /*@_PURE_@*/ Fn(
    ({ p, b, pt = vec2(0.5), theta = 0.0 }) => {
        const k = sqrt(3.0);
        p = p.sub(pt).toVar();
        If(float(theta).equal(0).not(), 
            () => { p.assign(rotateCoords({ p, theta })); }
        );
        p.x.assign(abs(p.x).sub(b));
        p.y.assign(p.y.add(float(b).div(k)));
        If(p.x.add(k.mul(p.y)).greaterThan(0.0), () => {
            p.assign(
                vec2(p.x.sub(k.mul(p.y)), p.x.mul(-1).mul(k).sub(p.y)).div(2.0),
            );
        });
        p.x.subAssign(clamp(p.x, b.mul(-2.0), 0.0));
        return length(p).mul(sign(p.y)).mul(-1);
    },
    {
        p: "vec2",
        b: "float",
        pt: "vec2",
        theta: "float",
        return: "float",
    },
);

export { triangle };
