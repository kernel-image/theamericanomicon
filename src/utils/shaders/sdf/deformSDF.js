import {Fn, abs, max, smoothstep, float} from 'three/tsl';
import { drawSDF } from './drawSdf';
import { SDF_CENTER } from './center';
const deformSDF = Fn(({p, b, idx, drawFn, distortionFn, maxDisp}) => { 

    const d = drawFn({ p, b }).toVar();

    // evaluate the modulation in local space
    const local = p.sub(SDF_CENTER);
    const A = distortionFn({ p: local, k: idx });

    // edge-localisation: 1 on the edge → 0 at maxDisp away from it
    const w = float(1).sub(smoothstep(0, max(maxDisp, 0.0001), abs(d)));

    return d.sub(A.mul(w));      // +A pushes the edge outward, -A pulls it in
   
});

const drawDeformedSDF = ({p, b, idx, drawFn, distortionFn, maxDisp, smoothness, expantion, outline}) => {
    const d = deformSDF({p, b, idx, drawFn, distortionFn, maxDisp, smoothness})
    return drawSDF({d, expantion, outline});
}

export { drawDeformedSDF }
    