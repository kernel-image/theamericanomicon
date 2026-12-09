import {
    Fn,
    Loop,
    vec3,
    uv,
    time,
    If,
    float,
    uniform,
    max,
    min,
    mix,
    select,
    abs,
    luminance,
} from "three/tsl";
import { getBehavior } from "../behaviorNodes/getBehavior.js";
import { getPartiSystem } from "../../../sceneLoader";
import { drawNoise } from "../generators/noise.js";
import { drawCos } from "../generators/oscillator.js";
import { renderCircle, circle } from "../sdf/sdf-circle.js";
import { renderBox, box } from "../sdf/sdf-box.js";
import { drawDeformedSDF } from "../sdf/deformSDF.js";
import { compLayers } from "./compLayers.js";

const particleShader = Fn(
    ({
        instanceDataUniform,
        posFn,
        posOffsetFn,
        sizeFn,
        directionFn,
        drawFn,
        drawOptions,
        maxShapes = 6,
        lifespan = 2.0,
        compMode = 0,
    }) => {
        const baseColor = vec3(compMode);
        const out = baseColor.toVar();
        const st = uv();
        const maxSpeed = 1;
        const maxDisp = drawOptions.maxDisp;
        const wrap = drawOptions.wrap;
        const echoAmt = drawOptions.echoAmt;
        const echoStrength = drawOptions.echoStrength;
        const echoFreq = drawOptions.echoFreq;
        const distortionFn = drawOptions.distortionFn;

        const compFG = (p, b, expantion, outline, idx, speed, color) => {
            const value =
                maxDisp != 0
                    ? drawDeformedSDF({
                          p,
                          b,
                          idx,
                          drawFn,
                          distortionFn,
                          maxDisp,
                          expantion,
                          outline,
                          speed,
                          echoAmt,
                          echoStrength,
                          echoFreq,
                      })
                    : drawFn({
                          p,
                          b,
                          expantion,
                          outline,
                          echoAmt,
                          echoStrength,
                          echoFreq,
                      });

            If(compMode.equal(1), () => {
                out.mulAssign(colorize(color, value));
            }).Else(() => {
                out.addAssign(colorize(color, value));
            });
        };

        const compBG = () => {
            const lum = luminance(out);
            const mask = select(float(compMode).equal(1), lum.oneMinus(), lum);
            const color = drawOptions.bgColorFn
                ? drawOptions.bgColorFn({ p: st })
                : (drawOptions.bgColor ?? baseColor);
            out.assign(mix(color, out, mask));
        };

        const colorize = (color, value) => {
            return mix(color, baseColor, value);
        };

        Loop(maxShapes, ({ i }) => {
            const particleData = instanceDataUniform.element(i);
            const spawnTime = particleData.x;
            const spawnEnergy = particleData.y;
            const age = time.sub(spawnTime).add(1);
            const speed = spawnEnergy.mul(maxSpeed);

            If(
                float(lifespan)
                    .equal(0)
                    .and(float(spawnTime).greaterThanEqual(0.0)),
                () => {
                    const pos = posFn({
                        posOffsetFn,
                        idx: i,
                        lifePct: 1,
                        maxShapes,
                        st,
                        speed,
                        directionFn,
                        age,
                        wrap,
                    });
                    const size = sizeFn({ idx: i, lifePct: 1, speed });
                    const expantion = drawOptions.expantionFn({
                        idx: i,
                        lifePct: 1,
                        speed,
                    });
                    const outline = drawOptions.outlineFn({
                        idx: i,
                        lifePct: 1,
                    });
                    const bend = drawOptions.bendFn({
                        st: pos,
                        idx: i,
                        lifePct: 1,
                        speed,
                    });
                    const color = drawOptions.fgColorFn
                        ? drawOptions.fgColorFn({
                              p: bend,
                              idx: i,
                              lifePct: 1,
                              speed,
                          })
                        : (drawOptions.fgColor ?? vec3(compMode.oneMinus()));
                    compFG(bend, size, expantion, outline, i, speed, color);
                },
            ).ElseIf(
                age
                    .greaterThanEqual(0.0)
                    .and(age.lessThan(lifespan))
                    .or(float(lifespan).equal(-1)),
                () => {
                    const lifePct = age.div(lifespan);
                    const pos = posFn({
                        posOffsetFn,
                        idx: i,
                        lifePct,
                        maxShapes,
                        st,
                        speed,
                        directionFn,
                        age,
                        wrap,
                    });
                    const size = sizeFn({ idx: i, lifePct, speed });
                    const expantion = drawOptions.expantionFn({
                        idx: i,
                        lifePct,
                        speed,
                    });
                    const outline = drawOptions.outlineFn({ idx: i, lifePct });
                    const bend = drawOptions.bendFn({
                        st: pos,
                        idx: i,
                        lifePct,
                        speed,
                    });
                    const color = drawOptions.fgColorFn
                        ? drawOptions.fgColorFn({
                              p: bend,
                              idx: i,
                              lifePct,
                              speed,
                          })
                        : (drawOptions.fgColor ?? vec3(compMode.oneMinus()));
                    compFG(bend, size, expantion, outline, i, speed, color);
                },
            );
        });
        compBG();
        return out;
    },
);

const getPartiShaders = (bands) => {
    return bands.map((band) => {
        return particleShader({
            instanceDataUniform: band.data.instanceDataUniform,
            posFn: getBehavior("movement"),
            posOffsetFn: getBehavior("layout", band.draw.posOffsetFn),
            sizeFn: getBehavior("size", band.draw.sizeFn),
            directionFn: getBehavior("direction", band.draw.directionFn),
            drawFn: getDrawFn(band.draw.shape, band.draw.maxDisp),
            drawOptions: {
                expantionFn: getBehavior("expantion", band.draw.expantionFn),
                outlineFn: getBehavior("outline", band.draw.outlineFn),
                bendFn: getBehavior("bend", band.draw.bendFn),
                distortionFn: getBehavior("distortion", band.draw.distortionFn),
                maxDisp: band.draw.maxDisp ?? 0,
                bgColor: band.draw.bgColor,
                fgColor: band.draw.fgColor,
                bgColorFn: getBehavior("color", band.draw.bgColorFn),
                fgColorFn: getBehavior("color", band.draw.fgColorFn),
                wrap: band.draw.wrap == "mirror" ? -1 : 1,
                echoAmt: band.draw.echoAmt ?? 0,
                echoStrength: band.draw.echoStrength ?? 0,
                echoFreq: band.draw.echoFreq ?? 12,
            },
            maxShapes: band.data.instanceData.length ?? 10,
            lifespan: uniform(band.draw.lifespan ?? 0.0),
            compMode: band.draw.compMode ?? 0,
        });
    });
};

const getDrawFn = (key, pureSDF = false) => {
    console.log(
        `fetching ${key} draw fn in pure form: ${pureSDF ? true : false}`,
    );
    switch (key) {
        case "noise":
            return drawNoise;
        case "osc":
            return drawCos;
        case "square":
        case "box":
            return pureSDF ? box : renderBox;
        case "circle":
            return pureSDF ? circle : renderCircle;
        default:
            return pureSDF ? circle : renderCircle;
    }
};

const compPartiLayers = (method = "brighten") => {
    const shaders = getPartiShaders(getPartiSystem());
    return compLayers(shaders, method);
};

export { compPartiLayers };
