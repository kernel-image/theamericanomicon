import { WebGPURenderer } from "three/webgpu";
import { updateAudioSignal } from "./utils/audioProcessing";
import { updateCamControls } from "./utils/camControl";
import { getScene, getCamera } from "./sceneLoader";
import { isPlaying, analyzer, freqData, getElapsedTime } from "./audioMan";
import { getPartiSystem } from "./sceneLoader";
import { frame, cancelFrame } from "motion";

let renderer;

async function initRenderer() {
    renderer = new WebGPURenderer({ alpha: false });
    document.body.appendChild(renderer.domElement);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    await renderer.init();
    window.addEventListener("resize", onWindowResize);
}

function onWindowResize() {
    const camera = getCamera();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    getRenderer().setSize(window.innerWidth, window.innerHeight);
}

async function compileShaders() {
    await renderer.compileAsync(getScene(), getCamera());
}

function getRenderer() {
    return renderer;
}

function update() {
    updateCamControls();
    if (isPlaying()) {
        updateAudioSignal(
            analyzer,
            freqData,
            getElapsedTime(),
            getPartiSystem(),
        );
    }
    renderer.render(getScene(), getCamera());
}

function startRenderLoop() {
    frame.render(update, true);
}

function stopRenderLoop() {
    cancelFrame(update);
}

export {
    initRenderer,
    getRenderer,
    compileShaders,
    startRenderLoop,
    stopRenderLoop,
};
