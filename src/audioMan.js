import { getAudioPath } from "./sceneLoader";

const audioCtx = new AudioContext();
const audioEl = new Audio();
let analyzer, volume, progressCaptureId, fadeId, isMuted, freqData;
const progressCaptureInterval = 7000;
const trackProgress = {};

const initAudio = () => {
    document.body.addEventListener("click", () => {
        // check if context is in suspended state (autoplay policy)
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }
    });

    const initStream = (ctx, element, url) => {
        element.crossOrigin = "anonymous";
        element.loop = false;
        element.src = url;
        element.addEventListener("ended", () => {
            // console.log(`${getTrackId(audioEl.src)} ended`);
            setResumePoint(getTrackId(audioEl.src), 0);
            // loop
            playAudioSrc();
        });
        return ctx.createMediaElementSource(element);
    };

    const wireAudioNodes = (ctx, source, intermediateNodes = []) => {
        intermediateNodes.push(ctx.destination);
        intermediateNodes.reduce((acc, cur) => acc.connect(cur), source);
    };
    audioEl.preload = "metadata";
    const path = getAudioPath();
    const source = initStream(audioCtx, audioEl, path);
    analyzer = audioCtx.createAnalyser();
    analyzer.fftSize = 32; // => frequencyBinCount: 16
    volume = audioCtx.createGain();
    wireAudioNodes(audioCtx, source, [analyzer, volume]);
    freqData = new Uint8Array(analyzer.frequencyBinCount);
};

const updateAudioSrc = (url) => {
    if (audioEl.src != url && url.trim()) {
        clearInterval(progressCaptureId);
        // console.log(`updating audio source to ${url}`);
        audioEl.src = url;
    }
};

const getTrackId = (srcPath) => {
    if (srcPath) {
        const splitPath = srcPath.split("/");
        const baseName = splitPath[splitPath.length - 1];
        return baseName.split(".")[0];
    } else {
        console.log(`undefined audio source path`);
        return "";
    }
};

const playAudioSrc = () => {
    // console.log('play audio');
    const trackId = getTrackId(audioEl.src);
    const resumePoint = trackProgress[trackId] || 0;
    // console.log(`${trackId} resumePoint: ${resumePoint} === ${trackProgress[trackId]} ? ${resumePoint === trackProgress[trackId]}`);
    // console.log(`duration ${audioEl.duration} < resumePoint ? ${resumePoint < audioEl.duration} `);
    audioEl.currentTime = resumePoint < audioEl.duration ? resumePoint : 0;
    // console.log(`audioEl currentTime set to ${audioEl.currentTime}`);
    clearInterval(fadeId);
    if (!isMuted) volume.gain.value = 1;
    audioEl.play();
    clearInterval(progressCaptureId);
    progressCaptureId = setInterval(() => {
        setResumePoint(trackId);
        // console.log(`${trackId} @ ${trackProgress[trackId]}`);
    }, progressCaptureInterval);
};

const startSceneAudio = () => {
    const url = getAudioPath();
    if (url.trim()) {
        updateAudioSrc(url);
        if (audioEl.readyState >= 1) {
            playAudioSrc();
        } else {
            const playRetry = setInterval(() => {
                if (audioEl.readyState >= 1) {
                    playAudioSrc();
                    clearInterval(playRetry);
                }
            }, 100);
        }
    } else {
        console.log("no audio assigned to this scene.");
        audioEl.pause();
        clearInterval(fadeId);
    }
};

const setResumePoint = (trackId, value = null) => {
    if (!value) {
        trackProgress[trackId] = audioEl.currentTime;
    } else if (audioEl.duration && value < audioEl.duration && value >= 0) {
        trackProgress[trackId] = value;
    } else {
        // console.log(`resetting progress for track ${trackId}`);
        trackProgress[trackId] = 0;
    }
    // console.log(`${trackId} resume point now at: $${trackProgress[trackId]}`);
};

const toggleMute = () => {
    isMuted = !isMuted;
    if (isMuted) {
        volume.gain.value = 0;
    } else {
        volume.gain.value = 1;
    }
    return isMuted;
};

const fadeOutAudio = (duration) => {
    const stepDuration = 10;
    const steps =
        (duration > stepDuration ? duration : stepDuration) / stepDuration;
    const rate = volume.gain.value / steps;
    fadeId = setInterval(() => {
        volume.gain.value -= rate;
        if (volume.gain.value < 0.05) {
            volume.gain.value = 0;
            clearInterval(fadeId);
            audioEl.pause();
            clearInterval(progressCaptureId);
            // console.log(`${getTrackId(audioEl.src)} playback stopped gracefully`);
        }
    }, stepDuration);
};

const isPlaying = () => {
    if (
        audioCtx &&
        audioEl &&
        audioCtx.state === "running" &&
        !audioEl.paused
    ) {
        return true;
    }
    return false;
};

const getElapsedTime = () => {
    return audioCtx.currentTime;
};

const cancelAudioTrackProgressCapture = () => {
    clearInterval(progressCaptureId);
};

export {
    initAudio,
    isPlaying,
    toggleMute,
    fadeOutAudio,
    startSceneAudio,
    analyzer,
    freqData,
    getElapsedTime,
    cancelAudioTrackProgressCapture,
};
