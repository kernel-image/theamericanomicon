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
    round,
    PI,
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
            {
                audioFilter: {
                    band: "mid-low",
                    threshold: 0.09,
                    method: "max",
                },
                draw: {
                    shape: "circle",
                    lifespan: 3.3,
                    directionFn: ({ speed }) => vec2(0, float(-1).mul(speed ?? 1)),
                    posOffsetFn: () => [0.0, 0.5, 1, 1],
                    sizeFn: ({ speed }) => vec2(float(0.08).mul(speed), 0.01),
                    featherFn: ({ speed, lifePct }) =>
                        float(speed).add(lifePct).mul(0.16),
                    fgColorFn: ({ p, idx, lifePct }) =>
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
                    featherFn: () => 0, // maps to osc offset
                    sizeFn: ({}) => vec2(3),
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
                    featherFn: ({ idx }) => float(idx).mul(0.005),
                    outlineFn: ({ idx }) => int(idx).mod(2).equal(1),
                    lifespan: 0,
                    directionFn: ({idx, speed}) => vec2(0.0, hash(idx.add(time)).sub(0.5).mul(speed).mul(1.2)),
                    posOffsetFn: () => [0.0, 0.0],
                    sizeFn: ({ idx }) => vec2(
                        float(1)
                            .add(sin(float(idx).mul(0.5)))
                            .mul(0.03),
                        float(1),
                    ),
                    maxDisp: 0.2,
                    distortionFn: ({ p, k }) =>
                        mx_noise_float(
                            p.mul(22).add(vec2(k.mul(7.3), k.mul(2.1))),
                            p.x.mul(0.444),
                            0,
                        ),
                    fgColorFn: ({p, speed}) => vec3(1,0,float(p.y).oneMinus().mul(40)),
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
                    featherFn: () => fract(time), // maps to osc offset
                    sizeFn: () => vec2(sin(time).add(1), sin(time).add(1)),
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
                    featherFn: () => 0, // maps to osc offset
                    sizeFn: ({ speed }) => vec2(
                        float(speed).mul(20),
                        float(speed).mul(100),
                    ),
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
                    directionFn: () => vec2(1), // velocity
                    sizeFn: ({}) => vec2(10, abs(sin(time))), // scale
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
                    featherFn: () => 0.05,
                    directionFn: ({ idx, lifePct }) => vec2(
                        hash(int(idx).add(lifePct))
                            .add(sin(time).mul(2))
                            .div(3),
                        hash(int(idx).add(lifePct)).add(cos(time)).div(2),
                    ),
                    posOffsetFn: () => [0.5, 0.5, 0, 0.88],
                    sizeFn: ({ idx, lifePct }) => vec2(
                        hash(int(idx)).add(sin(time)).add(lifePct).div(20),
                        hash(int(idx).add(lifePct)).add(cos(time)).div(20),
                    ),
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
                    featherFn: () => 0.15,
                    lifespan: 0,
                    directionFn: ({ idx, lifePct }) => vec2(
                        hash(int(idx).sub(1)).add(sin(time)).div(-2),
                        hash(int(idx).add(lifePct).sub(1))
                            .add(sin(time))
                            .div(-2),
                    ),
                    posOffsetFn: () => [0, 0.5, 0, 0.88],
                    sizeFn: ({ idx, lifePct }) => vec2(
                        hash(int(idx).sub(1)).add(sin(time)).div(5),
                        hash(int(idx).add(lifePct).sub(1))
                            .add(sin(time))
                            .div(20),
                    ),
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
        audio: "https://cdn.freesound.org/previews/845/845940_2524442-lq.mp3",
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
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "tri-grid",
                    lifespan: -1,
                    fgColorFn: ({ p }) => vec3(p.y, 0, p.x),
                    ppRotationFn: ({}) => 0,
                    posOffsetFn: () => [0, 0, 0, 0],
                    sizeFn: () => vec2(0.1, 0.25),
                    roundnessFn: () => time.mod(2),
                    outlineFn: () => time.mul(6).round().mod(2).equal(0),
                    maxDisp: 0.9,
                    distortionFn: ({ p }) =>
                        mx_noise_float(p.add(time), abs(sin(time.mul(0.25)))),
                },
                data: {
                    memory: 1,
                    initialCount: 1,
                    initialEnergy: 1,
                },
            },
            {
                audioFilter: {
                    band: "mid-low", threshold: 0.2,
                },
                draw: {
                    shape: "tri-grid",
                    lifespan: -1,
                    directionFn: () => vec2(0, -0.4),
                    fgColorFn: ({ p }) => vec3(p.y.add(sin(time)), 0, p.x),
                    ppRotationFn: ({ speed }) => float(speed).mul(PI).mul(2.5),
                    posOffsetFn: () => [0, 0, 0, 0],
                    sizeFn: () => vec2(0.1, 0.25),
                    roundnessFn: () => time.mod(2),
                    outlineFn: () => time.mul(3).round().mod(2).equal(0),
                },
                data: {
                    memory: 1,
                    initialCount: 1,
                    initialEnergy: 1,
                },
            },
            {
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "box-ring",
                    lifespan: -1,
                    fgColorFn: ({ p }) => vec3(0, 0, p.y.mul(2)),
                    rotationFn: ({}) => time.mul(0.666),
                    ppRotationFn: ({}) => time.mul(0.555),
                    posOffsetFn: () => [0, 0, 0, 0],
                    sizeFn: () => vec2(time.mul(0.15).mod(0.333), 0.25),
                    ppSizeFn: () => vec2(0.05, 0.05),
                    ppRotationFn: () => time.mul(3),
                    particleCountFn: () => round(time).mod(19).add(3),
                    roundnessFn: () => time.mod(2),
                },
                data: {
                    memory: 1,
                    initialCount: 1,
                    initialEnergy: 1,
                },
            },
        ],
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
                    featherFn: ({ idx }) => float(idx).mul(0.01),
                    lifespan: 0,
                    directionFn: ({ idx }) => vec2(atan(idx), atan(pow2(idx))),
                    posOffsetFn: () => [time.mul(0.333), time.mul(0.667)],
                    sizeFn: ({}) => vec2(0.01, 0.05),
                    maxDisp: 0.2,
                    distortionFn: ({ p, k }) =>
                        sin(p.x.mul(k).mul(time.mod(19)))
                            .add(sin(p.y.mul(time.mod(18)).mul(k)).add(1))
                            .mul(0.11),
                    fgColor: color(0x991111),
                    bgColor: color(0x0000000),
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
                    featherFn: ({ idx }) => float(idx).mul(0.005),
                    lifespan: 0,
                    directionFn: ({ idx }) => vec2(
                        cos(idx),
                        sin(pow2(idx)).negate(),
                    ),
                    posOffsetFn: () => [time.mul(0.025), time.mul(0.00075)],
                    sizeFn: ({ idx }) => vec2(
                        sin(idx).mul(0.12),
                        sin(idx).mul(0.2),
                    ),
                    maxDisp: 0.3,
                    distortionFn: ({ p, k }) =>
                        mx_noise_float(
                            p.mul(11).add(vec2(k.mul(29), k.mul(11))),
                            p.x.mul(0.9),
                            0,
                        ),
                    fgColor: color(0x111199),
                    bgColor: color(0x000000),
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
        audio: "https://cdn.freesound.org/previews/845/845947_2524442-lq.mp3",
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
    9: {
        audio: "https://cdn.freesound.org/previews/845/845935_2524442-lq.mp3",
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
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "circle",
                    lifespan: -1,
                    fgColorFn: ({ p, idx }) =>
                        vec3(
                            p.y.oneMinus().mul(float(idx).add(1).mul(0.111)),
                            0,
                            0,
                        ),
                    rotationFn: ({ idx }) => time.mul(0.666).add(idx),
                    posOffsetFn: () => [0, 0, 0, 0],
                    sizeFn: () => vec2(time.mul(0.15).mod(0.333), 0.25),
                    ppSizeFn: () => vec2(0.05, 0.05),
                    // ppRotationFn: ({idx}) => time.mul(3).add(idx),
                    // particleCountFn: ({}) => round(time).mod(19).add(3),
                    // roundnessFn: () => time.mod(2),
                    maxDisp: 0.45,
                    distortionFn: ({ p, k }) =>
                        mx_noise_float(
                            p.mul(time.div(6).add(k).mod(10)),
                            abs(sin(time.mul(0.1))),
                        ),
                },
                data: {
                    memory: 3,
                    initialCount: 1,
                    initialEnergy: 1,
                },
            },
            {
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "circle-ring",
                    lifespan: -1,
                    fgColorFn: ({ p, idx }) => vec3(float(idx).div(8), 0, p.y),
                    rotationFn: ({ idx }) => time.mul(0.666).add(idx),
                    posOffsetFn: () => [0, 0, 0, 0],
                    sizeFn: () => vec2(time.mul(0.15).mod(0.333), 0.25),
                    ppSizeFn: () => vec2(0.05, 0.05),
                    ppRotationFn: ({ idx }) => time.mul(3).add(idx),
                    particleCountFn: ({}) => round(time).mod(19).add(3),
                    // roundnessFn: () => time.mod(2),
                    maxDisp: 0.05,
                    distortionFn: ({ p, k }) =>
                        mx_noise_float(
                            p.mul(time.div(6).add(k).mod(10)),
                            abs(sin(time.mul(0.1))),
                        ),
                },
                data: {
                    memory: 4,
                    initialCount: 1,
                    initialEnergy: 1,
                },
            },
        ],
    },
    10: {
        audio: "https://cdn.freesound.org/previews/845/845947_2524442-lq.mp3",
        materials: {
            walls: "simpleBoxes",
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
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "triangle",
                    lifespan: -1,
                    rotationFn: ({ idx }) => time.add(idx),
                    posOffsetFn: () => [0.666, 0.333, 0, 1],
                    sizeFn: ({ idx }) => vec2(float(0.01).mul(idx).add(0.04), 0.01),
                    roundness: 0.3,
                    // maxDisp: 0.2
                    echoAmt: 23,
                    echoMinD: -999,
                    echoStrength: 0.645,
                    outlineFn: ({}) => true,
                },
                data: {
                    memory: 2,
                    initialCount: 2,
                    initialEnergy: 1,
                },
            },
            {
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "square",
                    lifespan: -1,
                    rotationFn: ({ idx }) => time.add(idx),
                    posOffsetFn: () => [0.333, 0.333, 0, 1],
                    sizeFn: ({ idx }) => vec2(float(0.01).mul(idx).add(0.04), 0.01),
                    roundness: 0.1,
                    maxDisp: 0.2,
                },
                data: {
                    memory: 2,
                    initialCount: 2,
                    initialEnergy: 1,
                },
            },
        ],
    },
    11: {
        audio: "https://cdn.freesound.org/previews/845/845933_2524442-lq.mp3",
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
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "tri-grid",
                    lifespan: -1,
                    ppRotationFn: ({}) => time.mul(0.1),
                    posOffsetFn: () => [0, 0, 0, 0],
                    sizeFn: () => vec2(0.1), // grid uses b.x for cell size and b.y for gap as % of cell
                    fgColor: vec3(1, 0, 1),
                    outlineFn: () => true,
                    featherFn: () => 0.01,
                    maxDisp: 0.2,
                    distortionFn: ({ p }) =>
                        mx_noise_float(
                            p.add(time.mod(60)),
                            abs(sin(time.mul(0.1))),
                        ),
                },
                data: {
                    memory: 1,
                    initialCount: 1,
                    initialEnergy: 1,
                },
            },
            {
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "circle-grid",
                    lifespan: -1,
                    posOffsetFn: () => [0, 0, 0, 0],
                    sizeFn: () => vec2(0.1),
                    fgColor: vec3(0, 0, 1),
                    echoAmt: 3,
                    echoStrength: 1,
                    echoMinD: -999,
                    outlineFn: () => true,
                    featherFn: () => 0.02,
                    maxDisp: 0.2,
                    distortionFn: ({ p, k }) =>
                        mx_noise_float(
                            p.add(time.mul(0.1).mod(50)).add(k),
                            abs(sin(time.mul(0.1))),
                        ),
                },
                data: {
                    memory: 1,
                    initialCount: 1,
                    initialEnergy: 1,
                },
            },
            {
                audioFilter: {
                    band: "none",
                },
                draw: {
                    shape: "box-grid",
                    lifespan: -1,
                    fgColor: vec3(1, 0, 0),
                    ppRotationFn: ({}) => time.mul(0.3),
                    posOffsetFn: () => [0, 0, 0, 0],
                    sizeFn: () => vec2(0.1),
                    roundness: 0.05,
                    outlineFn: () => true,
                    featherFn: () => 0.1,
                    maxDisp: 0.2,
                    distortionFn: ({ p }) =>
                        mx_noise_float(
                            p.sub(time.mod(40)),
                            abs(sin(time.mul(0.1))),
                        ),
                },
                data: {
                    memory: 1,
                    initialCount: 1,
                    initialEnergy: 1,
                },
            },
        ],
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
