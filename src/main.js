import "./style.css";
import * as THREE from "three/webgpu";
import { initScene } from "./sceneLoader";
import { initFade } from "./utils/fadeInOut";
import { stateMan } from "./state";
import { raycastMan } from "./raycaster";
import { animate } from "motion";
import { threeEffect } from "motion/three";
import { initCamControls } from "./utils/camControl";
import { initRenderer, compileShaders } from "./renderer";
import { initAudio } from "./audioMan";
import { initUI } from "./ui";

async function init() {
    initFade();
    console.log(`initializing: scene ${stateMan.nextScene()}`);
    initScene();
    initAudio();
    await initRenderer();
    await compileShaders();
    initCamControls();
    raycastMan();
    animate.addEffect(threeEffect);
    initUI();
}

await init();
