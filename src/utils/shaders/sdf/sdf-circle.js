import * as THREE from 'three';
import { Fn, uv, smoothstep, vec3, vec2, length, abs, select } from 'three/tsl';
import { drawSDF } from './drawSdf';
import { SDF_CENTER } from './center';

const circle = /*@__PURE__*/ Fn(({p, b}) => {
  return length(p.sub(SDF_CENTER)).sub(b);
}, { p: "vec2", b: "vec2", return: "float"});

const drawCircle = /*@__PURE__*/ Fn(([ p, b = vec2(0.2),  expantion = 0.001, outline = false]) => {
    const d = circle({p, b});
    const domain = select(outline, abs(d), d);
    return vec3(smoothstep(0, expantion, domain).oneMinus());
}, {p:'vec2', b:'vec2', expantion:'float', outline:'bool', return:'vec3'});

const renderCircle = /*@__PURE__*/ Fn(({ p, b = vec2(0.5), insideColor = vec3(1.0), outsideColor = vec3(1.0), bgColor = vec3(0), outline = false, expantion = 0.001, echosAmt = 0.0, echosFreq = 1.0 }) => {
    const d = circle({p, b});
    return drawSDF({d, insideColor, outsideColor, bgColor, outline, expantion, echosAmt, echosFreq});
}, {p:'vec2', b:'vec2', insideColor:'vec3', outsideColor:'vec3', bgColor:'vec3', outline:'bool', expantion:'float', echosAmt:'float', echosFreq:'float', return:'float'});

export { circle, drawCircle, renderCircle };