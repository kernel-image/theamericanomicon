import { stateMan } from "./state";
import { initScene } from "./sceneLoader";
import { fadeIn, fadeOut } from "./utils/fadeInOut";
import { resetPosition, animateCam2Portal } from "./animator";
import {
    cancelAudioTrackProgressCapture,
    fadeOutAudio,
    startSceneAudio,
    resumeAudioCtx
} from "./audioMan";
import { compileShaders, startRenderLoop, stopRenderLoop } from "./renderer";

let selectedPortal = null;
const portalIds = ["abyss1", "abyss2"];

function attemptNav() {
    if (selectedPortal) {
        animateCam2Portal(selectedPortal);
        switch (selectedPortal) {
            case portalIds[0]:
                stateMan.prevScene();
                swapScenes();
                break;
            case portalIds[1]:
                stateMan.nextScene();
                swapScenes();
                break;
        }
    }
}

function swapScenes() {
    cancelAudioTrackProgressCapture();
    fadeOut();
    fadeOutAudio();
    setTimeout(() => {
        stopRenderLoop();
        initScene();
        resetPosition();
        startScene();
    }, 1200);
}

async function startScene() {
    await compileShaders();
    resumeAudioCtx();
    startRenderLoop();
    fadeIn();
    startSceneAudio();
}

function setSelectedPortal(value) {
    if (portalIds.indexOf(value) >= 0) {
        selectedPortal = value;
    } else {
        //console.log(`invalid portal id: ${value}.  deselecting`);
        selectedPortal = null;
    }
}

function getSelectedPortal() {
    return selectedPortal;
}

export { getSelectedPortal, setSelectedPortal, attemptNav, startScene };
