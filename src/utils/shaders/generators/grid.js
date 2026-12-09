import { Fn, vec2, round, select, int, float } from "three/tsl";

const mirrorGrid = Fn(
    ({ p, drawFn, s = 0.1, aspect = vec2(1, 1), gapPct = 0.1 }) => {
        const cell = aspect.mul(s);
        const id = round(p.div(cell));
        const r = p.sub(id.mul(cell));
        const m = vec2(
            select(int(id.x).bitAnd(int(1)).equal(0), r.x, r.x.mul(-1)),
            select(int(id.y).bitAnd(int(1)).equal(0), r.y, r.y.mul(-1)),
        );
        const b = cell.div(2).mul(float(gapPct).oneMinus());
        return drawFn({ p: m, b, pt: vec2(0) });
    },
);

export { mirrorGrid };
