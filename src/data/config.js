import {
    float,
    int,
    sin,
    cos,
    atan,
    fract,
    hash,
    time,
    pow2,
    abs,
    mx_noise_float,
    vec2,
    vec3,
    color,
} from "three/tsl";

const roomData = {
    1: {
        audio: "https://cdn.freesound.org/previews/845/845950_2524442-lq.mp3", //"mp3/845950.mp3",
        materials: {
            walls: "particle",
            floor: "dirt",
            ceiling: "ceiling",
            gate: "metal",
            portal1: "brick",
            portal2: "brick",
            abyss1: "abyss",
            abyss2: "abyss",
        },
        layers: [
            /*
            {
                audioFilter: {band:"none"},
                draw: {
                    shape: "circle", 
                    lifespan: -1,
                    directionFn: () => [-1, 0],
                    posOffsetFn: () => [0.2, 0.5],
                    sizeFn: () => [0.1/2.5, 0.1],
                    expantionFn: () => 0.075
                },
                data: {
                    memory: 6,
                    initialCount:6,
                    initialEnergy:0.1,
                },
            },
            */
            {
                audioFilter: {
                    band: "mid-low",
                    threshold: 0.09,
                    method: "max",
                },
                draw: {
                    shape: "circle",
                    lifespan: 3.3,
                    directionFn: ({ idx, speed }) => [
                        0,
                        float(-1).mul(speed ?? 1),
                    ],
                    posOffsetFn: () => [0.0, 0.5, 1, 1],
                    sizeFn: ({ speed }) => [float(0.08).mul(speed), 0.01],
                    expantionFn: ({ speed, lifePct }) =>
                        float(speed).add(lifePct).mul(0.16),
                    fgColorFn: ({ p, idx, lifePct, speed }) =>
                        vec3(
                            p.y.add(float(lifePct).oneMinus()).mul(p.x),
                            idx.div(16),
                            p.y.add(lifePct).mul(p.x),
                        ),
                    echoAmt: 0.9,
                    echoFreq: 24,
                },
                data: {
                    memory: 16,
                    initialCount: 0,
                    initialEnergy: 1,
                },
            },
            {
                audioFilter: {
                    band: "mid-high",
                    threshold: 0.001,
                    method: "max",
                },
                draw: {
                    shape: "osc",
                    lifespan: -1,
                    outlineFn: () => false, // maps to osc direction param
                    expantionFn: () => 0, // maps to osc offset
                    sizeFn: ({ speed }) => [3, 3],
                    directionFn: () => [0, 0],
                    bendFn: ({ speed }) => float(speed).mul(-100),
                },
                data: {
                    memory: 1,
                    initialCount: 0,
                    initialEnergy: 1,
                },
            },
        ],
    },
    2: {
        audio: "https://cdn.freesound.org/previews/845/845942_2524442-lq.mp3", //"mp3/845942.mp3",
        materials: {
            walls: "mul-layers",
            floor: "dirt",
            ceiling: "ceiling",
            gate: "metal",
            portal1: "brick",
            portal2: "brick",
            abyss1: "abyss",
            abyss2: "abyss",
        },
        layers: [
            {
                audioFilter: { band: "all", threshold: 0.3 },
                draw: {
                    shape: "circle",
                    expantionFn: ({ idx }) => float(idx).mul(0.005),
                    outlineFn: ({ idx }) => int(idx).mod(2).equal(1),
                    lifespan: 0,
                    directionFn: ({ idx, lifePct }) => [0, 1],
                    posOffsetFn: () => [0.0, 0.25],
                    sizeFn: ({ idx, lifePct }) => [
                        float(1)
                            .add(sin(float(idx).mul(0.5)))
                            .mul(0.03),
                        float(1),
                    ],
                    maxDisp: 0.2,
                    distortionFn: ({ p, k }) =>
                        mx_noise_float(
                            p.mul(22).add(vec2(k.mul(7.3), k.mul(21.1))),
                            p.x.mul(0.666),
                            0,
                        ),
                    fgColorFn: ({ p, idx, lifePct, speed }) =>
                        vec3(
                            float(speed).div(p.x),
                            0,
                            float(speed).mul(0.01).oneMinus(),
                        ),
                    bgColorFn: ({ p }) => vec3(p.y.oneMinus(), 0, p.y),
                    echoAmt: 7,
                    echoStrength: 0.345,
                    echoFreq: 9,
                },
                data: {
                    memory: 6,
                    initialCount: 0,
                    initialEnergy: 1,
                },
            },
        ],
    },
    3: {
        audio: "https://cdn.freesound.org/previews/845/845943_2524442-lq.mp3", //"mp3/845943.mp3",
        materials: {
            walls: "particle",
            floor: "dirt",
            ceiling: "ceiling",
            gate: "metal",
            portal1: "brick",
            portal2: "brick",
            abyss1: "abyss",
            abyss2: "abyss",
        },
        layers: [
            {
                audioFilter: { band: "mid-high", threshold: 0.15 },
                draw: {
                    shape: "osc",
                    lifespan: 0,
                    outlineFn: () => false, // maps to osc direction param
                    expantionFn: () => fract(time), // maps to osc offset
                    sizeFn: () => [sin(time).add(1), sin(time).add(1)],
                    directionFn: () => [0, 0],
                },
                data: {
                    memory: 1,
                    initialCount: 0,
                    initialEnergy: 0,
                },
            },
            {
                audioFilter: { band: "low", threshold: 0.95 },
                draw: {
                    shape: "osc",
                    lifespan: 0,
                    outlineFn: () => true, // maps to osc direction param
                    expantionFn: () => 0, // maps to osc offset
                    sizeFn: ({ speed }) => [
                        float(speed).mul(20),
                        float(speed).mul(100),
                    ],
                    directionFn: () => [0, 0],
                },
                data: {
                    memory: 1,
                    initialCount: 0,
                    initialEnergy: 0,
                },
            },
        ],
    },
    4: {
        audio: "https://cdn.freesound.org/previews/845/845944_2524442-lq.mp3", //"mp3/845944.mp3",
        materials: {
            walls: "mul-layers",
            floor: "dirt",
            ceiling: "ceiling",
            gate: "metal",
            portal1: "brick",
            portal2: "brick",
            abyss1: "abyss",
            abyss2: "abyss",
        },
        layers: [
            {
                audioFilter: { band: "all", threshold: 0.1 },
                draw: {
                    shape: "noise",
                    lifespan: 0,
                    posOffsetFn: () => [0, 0], // primary distribution
                    directionFn: () => [1, 1], // velocity
                    sizeFn: ({}) => [10, abs(sin(time))], // scale
                    compMode: 1,
                    fgColor: vec3(0, 0, 1),
                    bgColor: vec3(1, 0, 0),
                    wrap: "mirror",
                },
                data: {
                    memory: 1, //maxParticles
                    initialEnergy: 0, // initialization value
                    initialCount: 0, // num of active instances at construction
                },
            },
            {
                audioFilter: { band: "mid-low", threshold: 0.6 },
                draw: {
                    shape: "circle",
                    lifespan: 2,
                    expantionFn: () => 0.05,
                    directionFn: ({ idx, lifePct }) => [
                        hash(int(idx).add(lifePct))
                            .add(sin(time).mul(2))
                            .div(3),
                        hash(int(idx).add(lifePct)).add(cos(time)).div(2),
                    ],
                    posOffsetFn: () => [0.5, 0.5, 0, 0.88],
                    sizeFn: ({ idx, lifePct }) => [
                        hash(int(idx)).add(sin(time)).add(lifePct).div(20),
                        hash(int(idx).add(lifePct)).add(cos(time)).div(20),
                    ],
                    compMode: 1,
                    fgColor: vec3(0, 0, 1),
                    bgColor: vec3(1),
                },
                data: {
                    memory: 12,
                    initialCount: 0,
                    initialEnergy: 0,
                },
            },
            {
                audioFilter: { band: "mid-high", threshold: 0.1 },
                draw: {
                    shape: "square",
                    expantionFn: () => 0.15,
                    lifespan: 0,
                    directionFn: ({ idx, lifePct }) => [
                        hash(int(idx).sub(1)).add(sin(time)).div(-2),
                        hash(int(idx).add(lifePct).sub(1))
                            .add(sin(time))
                            .div(-2),
                    ],
                    posOffsetFn: () => [0, 0.5, 0, 0.88],
                    sizeFn: ({ idx, lifePct }) => [
                        hash(int(idx).sub(1)).add(sin(time)).div(5),
                        hash(int(idx).add(lifePct).sub(1))
                            .add(sin(time))
                            .div(20),
                    ],
                    compMode: 1,
                    fgColor: vec3(0.05, 0, 0.95),
                    bgColor: vec3(1),
                },
                data: {
                    memory: 12,
                    initialCount: 0,
                    initialEnergy: 0,
                },
            },
        ],
    },
    5: {
        audio: "",
        materials: {
            walls: "simplebox",
            floor: "dirt",
            ceiling: "ceiling",
            gate: "metal",
            portal1: "brick",
            portal2: "brick",
            abyss1: "abyss",
            abyss2: "abyss",
        },
    },
    6: {
        audio: "https://cdn.freesound.org/previews/845/845946_2524442-lq.mp3", //"mp3/845946.mp3",
        materials: {
            walls: "brighten-layers",
            floor: "dirt",
            ceiling: "ceiling",
            gate: "metal",
            portal1: "brick",
            portal2: "brick",
            abyss1: "abyss",
            abyss2: "abyss",
        },
        layers: [
            {
                audioFilter: { band: "mid-low", threshold: 0.5 },
                draw: {
                    shape: "box",
                    expantionFn: ({ idx }) => float(idx).mul(0.01),
                    lifespan: 0,
                    directionFn: ({ idx, lifePct }) => [
                        atan(idx),
                        atan(pow2(idx)),
                    ],
                    posOffsetFn: () => [time.mul(0.333), time.mul(0.667)],
                    sizeFn: ({ idx, lifePct }) => [0.01, 0.05],
                    maxDisp: 0.2,
                    distortionFn: ({ p, k }) =>
                        sin(p.x.mul(k).mul(time.mod(19)))
                            .add(sin(p.y.mul(time.mod(18)).mul(k)).add(1))
                            .mul(0.11),
                    fgColor: color(0x991111),
                    bgColor: color(0x0000000),
                    // compMode: 1
                },
                data: {
                    memory: 8,
                    initialCount: 0,
                    initialEnergy: 0,
                },
            },
            {
                audioFilter: { band: "mid-high", threshold: 0.05 },
                draw: {
                    shape: "circle",
                    expantionFn: ({ idx }) => float(idx).mul(0.005),
                    lifespan: 0,
                    directionFn: ({ idx, lifePct }) => [
                        cos(idx),
                        sin(pow2(idx)).negate(),
                    ],
                    posOffsetFn: () => [time.mul(0.025), time.mul(0.00075)],
                    sizeFn: ({ idx, lifePct }) => [
                        sin(idx).mul(0.12),
                        sin(idx).mul(0.2),
                    ],
                    maxDisp: 0.3,
                    distortionFn: ({ p, k }) =>
                        mx_noise_float(
                            p.mul(11).add(vec2(k.mul(29), k.mul(11))),
                            p.x.mul(0.9),
                            0,
                        ),
                    fgColor: color(0x111199),
                    bgColor: color(0x000000),
                    // compMode: 1
                },
                data: {
                    memory: 12,
                    initialCount: 0,
                    initialEnergy: 0,
                },
            },
        ],
    },
    7: {
        audio: "",
        materials: {
            walls: "wireframe",
            floor: "wireframe",
            ceiling: "wireframe",
            gate: "wireframe",
            portal1: "wireframe",
            portal2: "wireframe",
            abyss1: "wireframe",
            abyss2: "wireframe",
        },
    },
    8: {
        audio: "",
        materials: {
            walls: "uv",
            floor: "uv",
            ceiling: "uv",
            gate: "uv",
            portal1: "uv",
            portal2: "uv",
            abyss1: "uv",
            abyss2: "uv",
        },
    },
};

const cameraData = {
    fov: 135,
    near: null,
    far: null,
    position: {
        x: 0,
        y: 0,
        z: 0,
    },
};

function getSceneData(key) {
    return roomData[key];
}

function getCameraData() {
    return cameraData;
}

export { getSceneData, getCameraData };
