import { Fn, smoothstep, select, mix, abs, max, vec3 } from "three/tsl";

export const drawSDF = /*@_PURE_@*/ Fn(({d, outsideColor=vec3(1), insideColor=vec3(1), bgColor=vec3(0), outline = false, expantion=0.1, echosAmt=0.0, echosFreq=1.0})=>{
    // const fill = select(d.greaterThan(0), outsideColor, insideColor);
                    // .mul(float(echosAmt).mul(cos(abs(d).mul(echosFreq).mul(100))));
    const domain = select(outline, abs(d), d);
    // const out = mix(fill, bgColor, smoothstep(0, max(expantion, 0.001), domain));
    return smoothstep(0, max(expantion, 0.001), domain);
}, {d: 'float', outsideColor: 'vec3', insideColor: 'vec3', bgColor: 'vec3', outline: 'bool', expantion:'float', echosAmt: 'float', echosFreq:'float', return:'float'});

