import { Fn, cos, remapClamp, uv, float, select, TWO_PI, vec3 } from 'three/tsl';

const oscShader = Fn(({direction=0, freq=30, amp=1, offset=0}) => {
    return cosOsc({st:uv(), direction, freq, amp, offset});
});

const cosOsc = Fn(({st, direction, freq, offset, amp=1}) => {
    const p = select(float(direction).equal(float(0)), st.x, st.y);
    const val = cos(float(p).mul(TWO_PI).mul(freq).add(offset)).mul(amp);
    const remappedVal = remapClamp(val, float(-1), float(1), float(0), float(1));
    return vec3(remappedVal);
});

const drawCos = Fn(([st, freq, offset, dir]) => {
    const useX = select(dir, 0, 1);
    const posOffset = select(dir, offset.x, offset.y);
    const frequency = select(dir, freq.x, freq.y);
    return cosOsc({st, freq: frequency, offset: posOffset, direction: useX});
});

export {oscShader, drawCos}