import { Fn, mat2, sin, cos } from "three/tsl";

const rotateCoords = Fn(
    ({ p, theta }) => {
        return mat2(cos(theta), sin(theta).mul(-1), sin(theta), cos(theta)).mul(
            p,
        );
    },
    { p: "vec2", theta: "float", return: "vec2" },
);

export { rotateCoords };
