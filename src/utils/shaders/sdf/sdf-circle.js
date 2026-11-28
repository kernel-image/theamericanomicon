import * as THREE from 'three';
import { Fn, uv, smoothstep, vec3, vec2, length, abs, select } from 'three/tsl';

const circle = /*@__PURE__*/ Fn(([position, radius]) => {
  return length(position.sub(vec2(0.5))).sub(radius);
}, { position: "vec2", radius: "float", return: "float"});

const drawCircle = /*@__PURE__*/ Fn(([ p, r = 0.2,  expantion = 0.001, outline = false]) => {
    const d = circle(p, r);
    const domain = select(outline, abs(d), d);
    return vec3(smoothstep(0, expantion, domain).oneMinus());
}, {p:'vec2', b:'vec2', expantion:'float', outline:'bool', return:'vec3'});

export { circle, drawCircle };