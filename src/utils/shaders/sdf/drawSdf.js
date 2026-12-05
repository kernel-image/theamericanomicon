import { Fn, smoothstep, select, mix, abs } from "three/tsl";

export const drawSDF = /*@_PURE_@*/ Fn(({d, outsideColor=0xffffff, insideColor=0xffffff, bgColor=0x000000, outline = false, expantion=0.1, echosAmt=0.0, echosFreq=1.0})=>{
    const fill = select(d.greaterThan(0), outsideColor, insideColor);
                    // .mul(float(echosAmt).mul(cos(abs(d).mul(echosFreq).mul(100))));
    const domain = select(outline, abs(d), d);
    const out = mix(fill, bgColor, smoothstep(0, expantion, domain));
    return out;
}, {d: 'float', outsideColor: 'vec3', insideColor: 'vec3', bgColor: 'vec3', outline: 'bool', expantion:'float', echosAmt: 'float', echosFreq:'float', return:'vec3'});

