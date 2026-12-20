import {
    Fn,
    float,
    fract,
    vec2,
    bool,
    mat2,
    sin,
    cos,
    mx_noise_float,
    select,
    abs,
} from "three/tsl";

const getBehavior = (tipe, offsetFn) => {
    if (!tipe.trim()) {
        console.log("please specifiy requested behavior type");
    }

    switch (tipe) {
        case "layout":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return Fn(({}) => {
                    return vec2(0);
                });
            }
            return Fn(
                ({ idx, maxShapes }) => {
                    const [x, y, spreadX = 1, spreadY = 0] = offsetFn();
                    return vec2(spreadX, spreadY)
                        .mul(float(idx).div(maxShapes))
                        .add(vec2(x, y));
                },
                // { idx: "int", maxShapes: "int", return: "vec2" },
            );
        case "roundness":
        case "color":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return undefined;
            }
            return Fn(({ p, idx, lifePct, speed }) => {
                return offsetFn({ p, idx, lifePct, speed });
            });
        case "size":
        case "direction":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return Fn(({}) => {
                    return vec2(0);
                });
            }
            return Fn(({ idx, maxShapes, lifePct, speed }) => {
                return offsetFn({ idx, maxShapes, lifePct, speed });
            });
        case "movement":
            return Fn(
                ({
                    posOffsetFn,
                    idx,
                    maxShapes,
                    st,
                    speed,
                    directionFn,
                    lifePct,
                    age,
                    wrap,
                }) => {
                    const p = st.sub(
                        posOffsetFn({idx, maxShapes}).add(
                            age.mul(speed).mul(directionFn({ idx, maxShapes, lifePct, speed })),
                        ),
                    );
                    return select(
                        wrap.equal(-1),
                        abs(fract(p.mul(0.5)).mul(2).sub(1)).oneMinus(),
                        fract(p),
                    );
                },
            );
        case "feather":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return Fn(({}) => {
                    return float(0.001);
                });
            }
            return Fn(({ idx, lifePct, speed }) => {
                return float(offsetFn({ idx, lifePct, speed }));
            });
        case "rotation":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return Fn(({}) => {
                    return float(0);
                });
            }
            return Fn(({ idx, lifePct, speed, maxShapes }) => {
                return float(offsetFn({ idx, lifePct, speed, maxShapes }));
            });
        case "outline":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return Fn(({}) => {
                    return bool(false);
                });
            }
            return Fn(({ idx, lifePct }) => {
                return bool(offsetFn({ idx, lifePct }));
            });
        case "distortion":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return Fn(({ p }) => {
                    return mx_noise_float(p);
                });
            }
            return Fn(({ p, k }) => {
                return offsetFn({ p, k });
            });
        case "bend":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return Fn(({ st }) => {
                    return st;
                });
            }
            return Fn(({ st, idx, lifePct, speed }) => {
                const k = offsetFn({ idx, lifePct, speed });
                const c = cos(float(st.x).mul(k));
                const s = sin(float(st.x).mul(k));
                const m = mat2(c, float(s).mul(-1), s, c);
                const r = st.mul(m);
                return r;
            });
        case "count":
            if (!offsetFn) {
                // console.log(`${tipe}: using default`);

                return Fn(({}) => {
                    return float(3);
                });
            }
            return Fn(({ idx, lifePct, speed, maxShapes }) => {
                return float(offsetFn({ idx, lifePct, speed, maxShapes }));
            });
    }
};

export { getBehavior };
