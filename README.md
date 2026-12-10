# theamericanomicon

Virtual listening rooms for experimental music, rendered in the browser. Each room is an audiovisual space: the walls, floor, ceiling, and portals are driven by GPU shaders written in TSL (Three Shader Language) on top of three.js' WebGPU renderer. Audio analysis of the playing track feeds the shader graph in real time, so the room changes with the music.

## Overview

- **Data-driven rooms** — every room is declared in [`src/data/config.js`](src/data/config.js) (audio source, per-surface materials, audio-reactive layers, camera). No scene code is needed to add or remix a room.
- **Audio-reactive shading** — a Web Audio `AnalyserNode` (fftSize 32, i.e. 16 frequency bins) splits the signal into 4 bands and triggers particle/SDF layers when a band crosses a configurable threshold.
- **SDF-based visuals** — rooms are shaded with signed-distance-function shapes, oscillators, and noise composed into `MeshBasicNodeMaterial`s via TSL, with feathering, displacement, echo, bend, distortion, and compositing modes.
- **Portal navigation** — each room has two portals (`abyss1` = previous room, `abyss2` = next room). Click to travel; the camera animates through, audio fades, the next scene compiles and fades in.
- **WebGPU-first** — built on three.js' `WebGPURenderer` and TSL node materials; falls back automatically to a WebGL2 backend where WebGPU is unavailable (three r187).

## Quickstart (for contributors)

### Requirements

- Node.js `^20.19.0 || >=22.12.0` (Vite 8 requirement)
- A WebGPU-capable browser (recent Chrome/Edge recommended; elsewhere three falls back to WebGL2 with reduced headroom)
- Network access for the default audio previews (freesound CDN URLs in the config), or drop your own files into `public/mp3/`

### Setup

```bash
npm install
npm run dev        # Vite dev server, default http://localhost:5173
```

Click button to satisfy the browser's autoplay policy, unlocking audio and entering first listening room. Drag to look around (orbit-style; zoom and pan are disabled), click a glowing portal to change rooms.

### Scripts

| Script                            | Purpose                               |
| --------------------------------- | ------------------------------------- |
| `npm run dev`                     | Vite dev server with HMR              |
| `npm run build`                   | production build to `dist/`           |
| `npm run preview`                 | serve the production build locally    |
| `npm run lint` / `lint:fix`       | ESLint check / autofix                |
| `npm run format` / `format:check` | Prettier write / check (4-space tabs) |

### Adding or editing a room

1. Add/modify an entry in `roomData` in `src/data/config.js` (see schema below).
2. Register the scene id in `sceneIds` in `src/state.js` so it can be reached by portal navigation.
3. To use custom audio, place the file in `public/mp3/` (git-ignored by default) and reference it as e.g. `"mp3/mytrack.mp3"`, or link any CORS-enabled URL.
4. Material keys resolve in `src/builder/materials/index.js` (`matLookup`); unknown keys silently fall back to wireframe, and keys are case-sensitive.
5. New TSL materials/behaviors live under `src/utils/shaders/` and `src/builder/materials/`; export through the respective `index.js` barrel.

Other notes for contributors:

- Audio files (`*.mp3`, etc.) are git-ignored — keep tracks out of the repo or use CDN links.
- Shaders compile asynchronously (`renderer.compileAsync`); keep heavy node graphs behind `await` before starting the render loop.
- The particle layer system is configured with `layers` object per room in `src/data/config.js`; layer functions (`sizeFn`, `fgColorFn`, …) run on the GPU as TSL nodes, so they must compose node values, not plain JS math on uniforms.
- `npm run format` before committing

## Configuration schema (`src/data/config.js`)

Exports `getSceneData(key)` and `getCameraData()`. `roomData` is a map of scene id → room config:

```js
{
  audio: "https://cdn.freesound.org/.../track.mp3", // "" = silent room
  materials: { /* surface → material key */ },
  layers: [ /* optional audio-reactive layers */ ],
}
```

### `materials`

One key per room surface, value is a material name resolved by `matLookup` (`src/builder/materials/index.js`).

Available keys: `uv`, `wireframe`, `dirt`, `metal`, `ceiling`, `brick`, `abyss`, `simpleBoxes`, `particle`, `add-layers`, `mul-layers`, `darken-layers`, `brighten-layers`, `osc`, `noise`. The `*-layers` variants are the audio-reactive particle compositors (add / multiply / darken / brighten) used with `layers`.

### `layers[]` — audio-reactive particle layers

Each layer binds one FFT band to one instanced SDF shape layer drawn onto the wall material:

```js
{
  audioFilter: { band: "mid-low", threshold: 0.09, method: "max" },
  draw: {
    shape: "circle",              // circle | square | box | osc | noise
    lifespan: 3.3,                // -1 immortal · 0 sustained (all instances lit while above threshold) · >0 seconds per particle
    posOffsetFn: () => [0.0, 0.5, 1, 1],  // ({idx}) => [x, y, spreadX = 1, spreadY = 0]
    directionFn: ({ idx, speed }) => [0, -1 * speed], // ({idx, lifePct, speed}) => [x, y]
    sizeFn:      ({ speed })      => [speed * 0.08, 0.01],
    featherFn: ({ speed, lifePct }) => (speed + lifePct) * 0.16,
    outlineFn:   ({ idx })        => int(idx).mod(2).equal(1),
    distortionFn:({ p, k })       => mx_noise_float(p.mul(22).add(k)), // requires maxDisp > 0
    bendFn:      ({ speed })      => speed * -100,
    fgColorFn / bgColorFn: ({ p, idx, lifePct, speed }) => vec3(...),   // or static fgColor / bgColor
    compMode: 0,                  // 0 additive (default) · 1 multiply
    wrap: "mirror",               // "mirror" (ping-pong) — anything else uses fract()
    maxDisp: 0.2,                 // > 0 routes through the displaced-SDF path
    echoAmt / echoFreq / echoStrength: 0.9 / 24 / 0.1,   // SDF echo rings (freq default 12)
  },
  data: { memory: 16, initialCount: 0, initialEnergy: 1 },
}
```

- **`audioFilter.band`** — `low` (bins 0–3), `mid-low` (4–7), `mid-high` (8–11), `high` (12–15), `all` (0–15), `none` (mutes the filter). Assumes the 16-bin analyser (fftSize 32).
- **`audioFilter.threshold`** — 0–1 normalized level that must be exceeded to trigger (default `0.75`). **`method`**: `max` (default) or `avg`. Cooldown is fixed at 0.1 s.
- **`draw`** — every `*Fn` is a TSL node function built in `config.js` (import `float`, `vec3`, `sin`, … from `three/tsl`); plain numbers/bools are auto-wrapped. `idx`, `lifePct`, `speed` (audio band energy) are injected.
- **`data`** — `memory` = max simultaneous instances (per-layer particle budget); `initialCount` = pre-seeded instances; `initialEnergy` = their initial spawn energy. Instance data lives in a `uniformArray` ring buffer; passing the threshold advances `nextSlot` round-robin.
- Layers only render when the room's material uses a `*-layers` particle material (e.g. `walls: "particle"` / `"mul-layers"`).

### `cameraData`

```js
{ fov: 135, near: null, far: null, position: { x: 0, y: 0, z: 0 } } // near/far default 0.001 / 50
```

Rooms may optionally extend this with `geo` / `lights` keys (reserved; currently unimplemented hooks in `sceneLoader.js`).

## License

**MIT** — A `LICENSE` file is included; Note that the code license does **not** cover audio/visual assets

## Acknowledgements

- **Inigo Quilez** — [iquilezles.org](https://iquilezles.org/) — the SDF canon this project's shaders are built on (distance functions and general shader craft).
- **three.js** — WebGPU renderer and TSL that make this tick.
- Audio previews courtesy of https://freesound.org/people/craigsmith/.
