import { Fn, max, min, abs } from "three/tsl";

const smin = Fn(([a, b, k]) => {
    const h = max(k.sub(abs(a.sub(b))), 0.0).div(k);
    return min(a, b).sub(h.mul(h).mul(k).mul(0.25));
});

const smax = Fn(([a, b, k]) => {
    return smin(a.negate(), b.negate(), k).negate();
});

export { smin, smax };
