import { WebGPURenderer } from "three/webgpu";
import { updateAudioSignal } from "./utils/audioProcessing";
import { updateCamControls } from "./utils/camControl";
import { getScene, getCamera } from "./sceneLoader";
import { isPlaying, analyzer, freqData, getElapsedTime } from "./audioMan";
import { getPartiSystem } from "./sceneLoader";
import { frame, cancelFrame } from "motion";

let renderer, resizeFrame;
const viewport = document.querySelector("#app");

async function initRenderer() {
    renderer = new WebGPURenderer({ alpha: false });
    viewport.appendChild(renderer.domElement);
    renderer.setPixelRatio(window.devicePixelRatio);
    await renderer.init();
    const observer = new ResizeObserver(scheduleResize);
    observer.observe(viewport);
    window.addEventListener("resize", scheduleResize);
    resizeRenderer();
}

function scheduleResize() {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(resizeRenderer);
}

function resizeRenderer() {
    const { width, height } = viewport.getBoundingClientRect();
    const camera = getCamera();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false); //updateStyle=false
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    /*
    const overlay = document.querySelector(".overlay");
    const canvas = document.querySelector("canvas");
    const mute = document.querySelector(".muteButton");
    
    console.log({
        overlay: overlay?.getBoundingClientRect().toJSON(),
        canvas: canvas?.getBoundingClientRect().toJSON(),
        mute: mute?.getBoundingClientRect().toJSON(),
        muteOffsetParent: mute?.offsetParent,
        innerWidth,
        innerHeight,
        visualViewport: {
            width: visualViewport?.width,
            height: visualViewport?.height,
            scale: visualViewport?.scale,
        },
    });
    */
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
