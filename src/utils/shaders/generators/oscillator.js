import { Fn, cos, remapClamp, uv, float, select, TWO_PI, vec3 } from 'three/tsl';

const oscShader = Fn(({direction=0, freq=30, amp=1, offset=0}) => {
    const p = select(float(direction).equal(float(0)), uv().x, uv().y);
    const val = cos(float(p).mul(TWO_PI).mul(freq).add(offset)).mul(amp);
    const remappedVal = remapClamp(val, float(-1), float(1), float(0), float(1));
    return vec3(remappedVal);
});

export {oscShader}