import { matUv } from "./mat-uv";
import { matWireframe } from "./mat-wireframe";
import { unlitMetalMat } from "./mat-metal";
import { dirt } from "./mat-dirt";
import { simpleBoxes } from "./mat-pattern-simpleBox";
import { getPartiMat } from "./mat-parti-unlit";
import { brickMat } from "./mat-brick";
import { ceilingMat } from "./mat-ceiling";
import { getOscMat } from "./mat-osc";
import { getNoiseMat } from "./mat-noise";
import { abyssMat } from "./mat-abyss";
import { polarMat } from "./mat-polar";

function matLookup(key) {
    switch (key) {
        case "uv":
            return matUv;
        case "wireframe":
            return matWireframe;
        case "dirt":
            return dirt;
        case "metal":
            return unlitMetalMat;
        case "ceiling":
            return ceilingMat;
        case "brick":
            return brickMat;
        case "abyss":
            return abyssMat;
        case "simpleBoxes":
            return simpleBoxes;
        case "particle":
        case "brighten-layers":
            return getPartiMat();
        case "add-layers":
            return getPartiMat("add");
        case "mul-layers":
            return getPartiMat("mul");
        case "darken-layers":
            return getPartiMat("darken");
        case "osc":
            return getOscMat();
        case "noise":
            return getNoiseMat();
        case "polar":
            return polarMat;
        default:
            return matWireframe;
    }
}
export { matLookup, matWireframe as defaultMat };
