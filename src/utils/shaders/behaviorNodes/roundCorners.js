import { Fn, float, remapClamp } from "three/tsl";

const roundCornerSDF = Fn(({ d, amt }) => {
    return d.sub(amt);
});

const getRoundessFromNormalizedInput = Fn(({ input, size, sides }) => {
    return remapClamp(float(input), 0, 1, 0, float(size).mul(sides));
});

export { roundCornerSDF, getRoundessFromNormalizedInput };
