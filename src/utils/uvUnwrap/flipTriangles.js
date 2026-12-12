// import * as THREE from "three";

export function flipTriangles(plane) {
    plane.setIndex([0, 2, 3, 0, 3, 1]);
}
/*
function defaultTriangles(plane){
    plane.setIndex([0, 2, 1, 2, 3, 1]);
}
*/
