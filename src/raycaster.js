import * as THREE from "three";
import { getCamera, getPortals } from "./sceneLoader";
import { setSelectedPortal, attemptNav } from "./nav";
import { getPointObserver } from "./utils/pointerObserver";

const raycastMan = () => {
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const canvas = document.querySelector("canvas");
    const pointObserver = getPointObserver(canvas);
    let isCooling = false;
    let cooldownId;

    const cooldown = () => {
        isCooling = true;
        return setTimeout(resetCooldown, 300);
    };

    const handlePointerMove =(event) => {
        if (!isCooling) {
            cooldownId = cooldown();
            updatePointer(event.clientX, event.clientY);
            checkIntersect(getPortals(), handleIntersect);
        }
    };

    const handleTap = (event) => {
        if (isCooling) {
            clearTimeout(cooldownId);
            isCooling = false;
        }
        updatePointer(event.clientX, event.clientY);
        checkIntersect(getPortals(), handleIntersect);
        attemptNav();
    };

    function resetCooldown() {
        isCooling = false;
    }

    function updatePointer(x, y) {
        const rect = canvas.getBoundingClientRect();
        pointer.x =
            ((x - rect.left) / rect.width) * 2 - 1;

        pointer.y =
            -((y - rect.top) / rect.height) * 2 + 1;

    }

    function checkIntersect(meshArray, callback) {
        raycaster.setFromCamera(pointer, getCamera());
        const intersects = raycaster.intersectObjects(meshArray);
        if (intersects.length > 0) {
            intersects.sort((a,b) => a.distance - b.distance)
            callback(intersects[0].object);
            return true;
        }
        setSelectedPortal(null);
        return false;
    }

    function handleIntersect(mesh) {
        //console.log(`intersecting ${mesh.name}`);
        setSelectedPortal(mesh.name);
    }

    function subscribeToPoint () {
        if (pointObserver) {
            pointObserver.subscribeToTap(handleTap);
            pointObserver.subscribeToMove(handlePointerMove);
            return true;
        } else {
            console.log("pointObserver not accessible to raycaster");
            return false;
        }
    }

    subscribeToPoint();
    
};

export { raycastMan };
