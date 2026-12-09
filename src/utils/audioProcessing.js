function updateAudioSignal(analyser, freqData, elapsedTime, particleBands) {
    analyser.getByteFrequencyData(freqData);

    particleBands.forEach((band) => {
        const audioFilter = band?.audioFilter;
        if (audioFilter) {
            const energy = audioFilter.sampleFrequencies(
                freqData,
                audioFilter.startBin,
                audioFilter.endBin,
            );
            if (band.draw.lifespan === 0) {
                const isOn = energy > audioFilter.threshold;
                const spawnTime = isOn ? elapsedTime : -999;
                const spawnEnergy = isOn ? energy : 0;
                for (let i = 0; i < band.data.instanceData.length; i++) {
                    band.data.instanceData[i].set(spawnTime, spawnEnergy);
                }
            }
            // console.log(`bins ${audioFilter.startBin} - ${audioFilter.endBin}:  energy ${energy} > threshold ${audioFilter.threshold} ? ${energy > audioFilter.threshold}`);
            // console.log(`elapsed time: ${elapsedTime} - last trigger: ${band.lastTriggerTime} > ${audioFilter.cooldown} ? ${(elapsedTime - band.lastTriggerTime) > audioFilter.cooldown}`)
            if (
                energy > audioFilter.threshold &&
                elapsedTime - band.data.lastTriggerTime > audioFilter.cooldown
            ) {
                band.data.instanceData[band.data.nextSlot].set(
                    elapsedTime,
                    energy,
                );
                band.data.nextSlot =
                    (band.data.nextSlot + 1) % band.data.instanceData.length;
                band.data.lastTriggerTime = elapsedTime;
                // console.log(`spawning in ${band.nextSlot} at ${elapsedTime}`);
            }
        }
    });
}

const analysisFilter = (
    startBin,
    endBin,
    threshold = 0.75,
    method = "max",
    cooldown = 0.1,
) => {
    const sampleFrequencies = (freqData, binIdxStart, binIdxEnd) => {
        if (freqData?.length < 1) {
            console.log("no frequency data available");
            return;
        }
        if (binIdxStart < 0 || binIdxStart > binIdxEnd) {
            console.log("invalid frequency start bin");
            return;
        }
        if (binIdxEnd >= freqData.length) {
            console.log("invalid frequency end bin");
            return;
        }

        if (method == "avg") {
            let sum = 0;
            for (var i = binIdxStart; i <= binIdxEnd; i++) {
                sum += freqData[i];
            }
            const numBins = 1 + binIdxEnd - binIdxStart;
            return sum / numBins / 255; // normalize 0-255 byte range
        } else if (method == "max") {
            const sliced = freqData.slice(binIdxStart, binIdxEnd + 1);
            return Math.max(...sliced) / 255;
        }
    };
    return {
        startBin,
        endBin,
        threshold,
        cooldown,
        sampleFrequencies,
    };
};

//presets assuming 16 band analyzer
const getAudioFilter = ({ band, threshold = 0.75, method = "max" }) => {
    switch (band.toLowerCase()) {
        case "low":
            return analysisFilter(0, 3, threshold, method);
        case "mid-low":
            return analysisFilter(4, 7, threshold, method);
        case "mid-high":
            return analysisFilter(8, 11, threshold, method);
        case "high":
            return analysisFilter(12, 15, threshold, method);
        case "none":
            return null;
        case "all":
        default:
            return analysisFilter(0, 15, threshold, method);
    }
};

export { updateAudioSignal, getAudioFilter };
