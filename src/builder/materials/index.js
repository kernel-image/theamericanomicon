import { matUv } from './mat-uv'
import { matWireframe } from './mat-wireframe';
import { metal } from './mat-metal';
import { dirt } from './mat-dirt';
import { simpleBoxes } from './mat-pattern-simpleBox';
import { getPartiMat } from './mat-parti-proto';
import { ceilingMat } from './mat-ceiling';

function matLookup(key){
    switch(key){
        case "uv": 
            return matUv;
        case "wireframe":
            return matWireframe;
        case "dirt":
            return dirt;
        case "metal":
            return metal;
        case "simpleBoxes":
            return simpleBoxes;
        case "particle":
            return getPartiMat();
        case "ceiling":
            return ceilingMat;
        default:
            return matWireframe;
    }
}
export {
    matLookup, matWireframe as defaultMat  
};