import { Fn, smoothstep, select, cos, abs, max, clamp, mix, float, TWO_PI } from "three/tsl";

export const drawSDF = /*@_PURE_@*/ Fn(({d, outline = false, expantion=0.1, echoAmt=0.0, echoStrength=0, echoFreq=1.0})=>{
    const domain = select(outline, abs(d), d);
    return smoothstep(0, max(expantion, 0.001), domain).mul(drawEcho({d, echoAmt, echoStrength, echoFreq, expantion}));
}, {d: 'float', outline: 'bool', expantion:'float', echoAmt: 'float', echoStrength: 'float', echoFreq:'float', return:'float'});

export const drawEcho = Fn(({d, echoAmt=4, echoStrength=0, echoFreq=9, expantion=.001}) => {
    const ringSpace = TWO_PI.div(float(echoFreq).mul(100)).mul(echoAmt);
    const mask = smoothstep(0, max(expantion, 0.001), d).mul(smoothstep(ringSpace.sub(expantion), ringSpace, d).oneMinus());
    const pd = smoothstep(0, max(expantion, 0.001), cos(abs(d).mul(echoFreq).mul(100)));
    const gpd = select(d.greaterThan(0) , mix(1, pd, clamp(float(echoStrength), 0, 1).mul(mask)), 1);
    return gpd;
});


