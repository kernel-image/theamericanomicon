import * as THREE from "three";
import { uniformArray } from "three/tsl";
import { getAudioFilter } from "./audioProcessing";

const initializeLayers = (
    layers = [
        {
            maxParticles: 100,
            initialSpawnCount: 0,
            initialEnergy: 1,
            audioFilter: null,
        },
    ],
) => {
    const createInstanceData = (size, initialCount, initialEnergy = 1) => {
        const data = Array.from(
            { length: size },
            () => new THREE.Vector2(-999.0, 0),
        );
        for (var i = 0; i < initialCount; i++) {
            data[i] = new THREE.Vector2(0, initialEnergy);
        }
        return data;
    };

    return layers.map((config) => {
        const spawnData = createInstanceData(
            config.data.memory,
            config.data.initialCount,
            config.data.initialEnergy,
        );
        const filter = config.audioFilter;
        return {
            ...config,
            audioFilter: getAudioFilter({
                band: filter?.band,
                threshold: filter?.threshold,
                method: filter?.method,
            }),
            data: {
                ...config.data,
                instanceData: spawnData,
                instanceDataUniform: uniformArray(spawnData, "vec2"),
                nextSlot: Number(config.data.initialCount) % spawnData.length,
                lastTriggerTime: -999.0,
            },
        };
    });
};

export { initializeLayers };
