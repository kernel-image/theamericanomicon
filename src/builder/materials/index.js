import { matUv } from './mat-uv'
import { matWireframe } from './mat-wireframe';
import { unlitMetalMat } from './mat-metal'
import { dirt } from './mat-dirt';
import { simpleBoxes } from './mat-pattern-simpleBox';
import { getPartiMat } from './mat-parti-proto';
import { getPartiMat as colorMask} from './mat-parti-mask'
import { ceilingMat } from './mat-ceiling';
import { getOscMat } from './mat-osc';
import { getNoiseMat } from './mat-noise';

function matLookup(key){
    switch(key){
        case "uv": 
            return matUv;
        case "wireframe":
            return matWireframe;
        case "dirt":
            return dirt;
        case "metal":
            return unlitMetalMat;
        case "simpleBoxes":
            return simpleBoxes;
        case "particle":
            return getPartiMat();
        case "ceiling":
            return ceilingMat;
        case "colors":
            return colorMask({});
        case "osc":
            return getOscMat();
        case "noise":
            return getNoiseMat();
        default:
            return matWireframe;
    }
}
export {
    matLookup, matWireframe as defaultMat  
};