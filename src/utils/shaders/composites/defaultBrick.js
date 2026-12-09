import { box } from "@/utils/shaders/sdf/sdf-box";
import { mirrorGrid } from "@/utils/shaders/generators/grid";
import { perlinNoise } from "../generators/noise";
import { Fn, uv, mix, vec3, vec2, smoothstep } from "three/tsl";

const drawBricks = Fn(
    ({
        s = 0.25,
        aspect = vec2(1, 1),
        gapPct = 0.15,
        brickColor = vec3(0.08, 0.1, 0.08),
        groutColor = vec3(0.35, 0.35, 0.16),
    }) => {
        const st = uv();
        const grid = smoothstep(
            0,
            0.05,
            mirrorGrid({ p: st, drawFn: box, s, aspect, gapPct }),
        );

        const bigNoise = perlinNoise({
            p: st,
            b: vec2(16),
            amp: 0.01,
            pivot: 0.5,
        });
        const medNoise = perlinNoise({
            p: st,
            b: vec2(32),
            amp: 0.02,
            pivot: 0.5,
        });
        const smallNoise = perlinNoise({ p: st, b: vec2(64), amp: 0.04 });
        const mixedNoise = bigNoise.mul(medNoise).add(smallNoise);

        const brick = mixedNoise.mul(brickColor);
        const grout = smallNoise.mul(groutColor);

        const comp = mix(brick, grout, grid);
        return comp;
    },
);

export { drawBricks };
