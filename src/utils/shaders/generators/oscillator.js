import {
    Fn,
    cos,
    remapClamp,
    uv,
    float,
    select,
    TWO_PI,
    vec3,
} from "three/tsl";

const oscShader = Fn(({ direction = 0, freq = 30, amp = 1, offset = 0 }) => {
    return vec3(cosOsc({ st: uv(), direction, freq, amp, offset }));
});

const cosOsc = Fn(({ st, direction, freq, offset, amp = 1 }) => {
    const p = select(float(direction).equal(float(0)), st.x, st.y);
    const val = cos(float(p).mul(TWO_PI).mul(freq).add(offset)).mul(amp);
    const remappedVal = remapClamp(
        val,
        float(-1),
        float(1),
        float(0),
        float(1),
    );
    return remappedVal;
});

const drawCos = Fn(({ p, b, expantion, outline }) => {
    const useX = select(outline, 0, 1);
    const frequency = select(outline, b.x, b.y);
    return cosOsc({
        st: p,
        freq: frequency,
        offset: expantion,
        direction: useX,
    });
});

export { oscShader, drawCos };
