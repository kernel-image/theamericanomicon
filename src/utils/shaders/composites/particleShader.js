import {
    Fn,
    Loop,
    vec3,
    uv,
    time,
    If,
    float,
    uniform,
    mix,
    select,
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
import { renderTriangle, triangle } from "../sdf/sdf-triangle.js";
import { composeGridLayer } from "../generators/grid.js";
import { composePolarArray } from "../generators/polarArray.js";

const particleShader = Fn(
    ({
        instanceDataUniform,
        posFn,
        posOffsetFn,
        sizeFn,
        rotationFn,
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
        const echoMinD = drawOptions.echoMinD;
        const distortionFn = drawOptions.distortionFn;
        const compFG = (
            p,
            b,
            feather,
            outline,
            idx,
            speed,
            color,
            roundness,
            theta,
            ppTheta,
            ppb,
            particleCount,
        ) => {
            const value =
                maxDisp != 0
                    ? drawDeformedSDF({
                          p,
                          b,
                          idx,
                          drawFn,
                          distortionFn,
                          maxDisp,
                          feather,
                          outline,
                          speed,
                          echoAmt,
                          echoStrength,
                          echoFreq,
                          echoMinD,
                          roundness,
                          theta,
                          ppTheta,
                          ppb,
                          particleCount,
                      })
                    : drawFn({
                          p,
                          b,
                          feather,
                          outline,
                          echoAmt,
                          echoStrength,
                          echoFreq,
                          echoMinD,
                          roundness,
                          theta,
                          ppTheta,
                          ppb,
                          particleCount,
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
            // let lifePct = float(-1).toVar(); // consider refactoring renderFG if lifePct>=0
            If(
                float(lifespan)
                    .equal(0)
                    .and(float(spawnTime).greaterThanEqual(0.0)),
                () => {
                    // lifePct.assign(1)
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
                    const rotation = rotationFn({
                        idx: i,
                        lifePct: 1,
                        speed,
                        maxShapes,
                    });
                    const size = sizeFn({ idx: i, lifePct: 1, speed });
                    const feather = drawOptions.featherFn({
                        idx: i,
                        lifePct: 1,
                        speed,
                    });
                    const outline = drawOptions.outlineFn({
                        idx: i,
                        lifePct: 1,
                    });
                    const roundness = drawOptions.roundnessFn
                        ? drawOptions.roundnessFn({
                              idx: i,
                              lifePct: 1,
                              speed,
                              maxShapes,
                          })
                        : drawOptions.roundness;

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

                    const ppTheta = drawOptions.ppRotationFn({
                        lifePct: 1,
                        speed,
                    });
                    const ppb = drawOptions.ppSizeFn({
                        idx: i,
                        maxShapes,
                        lifePct: 1,
                        speed,
                    });
                    const particleCount = drawOptions.particleCountFn({
                        idx: i,
                        maxShapes,
                        lifePct: 1,
                        speed,
                    });

                    compFG(
                        bend,
                        size,
                        feather,
                        outline,
                        i,
                        speed,
                        color,
                        roundness,
                        rotation,
                        ppTheta,
                        ppb,
                        particleCount,
                    );
                },
            ).ElseIf(
                age
                    .greaterThanEqual(0.0)
                    .and(age.lessThan(lifespan))
                    .or(float(lifespan).equal(-1)),
                () => {
                    const lifePct = age.div(lifespan); // lifePct.assign(abs(age.div(lifespan)))
                    //move the rest to rednerFG:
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
                    const rotation = rotationFn({
                        idx: i,
                        lifePct,
                        speed,
                        maxShapes,
                    });
                    const size = sizeFn({ idx: i, lifePct, speed });
                    const feather = drawOptions.featherFn({
                        idx: i,
                        lifePct,
                        speed,
                    });
                    const outline = drawOptions.outlineFn({ idx: i, lifePct });
                    const roundness = drawOptions.roundnessFn
                        ? drawOptions.roundnessFn({
                              idx: i,
                              lifePct,
                              speed,
                              maxShapes,
                          })
                        : drawOptions.roundness;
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
                    const ppTheta = drawOptions.ppRotationFn({
                        lifePct,
                        speed,
                    });
                    const ppb = drawOptions.ppSizeFn({
                        idx: i,
                        maxShapes,
                        lifePct,
                        speed,
                    });
                    const particleCount = drawOptions.particleCountFn({
                        idx: i,
                        maxShapes,
                        lifePct,
                        speed,
                    });
                    compFG(
                        bend,
                        size,
                        feather,
                        outline,
                        i,
                        speed,
                        color,
                        roundness,
                        rotation,
                        ppTheta,
                        ppb,
                        particleCount,
                    );
                },
            );
        });
        // If(lifePct.greaterThanEqual(0), () => {renderFG(...)});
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
            rotationFn: getBehavior("rotation", band.draw.rotationFn),
            sizeFn: getBehavior("size", band.draw.sizeFn),
            directionFn: getBehavior("direction", band.draw.directionFn),
            drawFn: getDrawFn(band.draw.shape, band.draw.maxDisp),
            drawOptions: {
                featherFn: getBehavior("feather", band.draw.featherFn),
                outlineFn: getBehavior("outline", band.draw.outlineFn),
                bendFn: getBehavior("bend", band.draw.bendFn),
                distortionFn: getBehavior("distortion", band.draw.distortionFn),
                maxDisp: band.draw.maxDisp ?? 0,
                bgColor: band.draw.bgColor, // fallsback to black if nullish
                fgColor: band.draw.fgColor, // fallsback to white if nullish
                bgColorFn: getBehavior("color", band.draw.bgColorFn), // fallsback to to bgColor if nullish
                fgColorFn: getBehavior("color", band.draw.fgColorFn), // fallsback to fgColor if nullish
                wrap: band.draw.wrap == "mirror" ? -1 : 1,
                echoAmt: band.draw.echoAmt ?? 0,
                echoStrength: band.draw.echoStrength ?? 0,
                echoFreq: band.draw.echoFreq ?? 12,
                echoMinD: band.draw.echoMinD ?? 0,
                roundness: band.draw.roundness ?? 0,
                roundnessFn: getBehavior("roundness", band.draw.roundnessFn),
                ppRotationFn: getBehavior("rotation", band.draw.ppRotationFn),
                ppSizeFn: getBehavior("size", band.draw.ppSizeFn),
                particleCountFn: getBehavior(
                    "count",
                    band.draw.particleCountFn,
                ),
            },
            maxShapes: band.data.instanceData.length ?? 10,
            lifespan: uniform(band.draw.lifespan ?? 0.0),
            compMode: band.draw.compMode ?? 0,
        });
    });
};

const getDrawFn = (key, pureSDF = false) => {
    switch (key) {
        case "noise":
            return drawNoise;
        case "osc":
            return drawCos;
        case "tri-ring":
        case "triangle-ring":
            return pureSDF
                ? composePolarArray(triangle)
                : composePolarArray(renderTriangle);
        case "box-ring":
            return pureSDF
                ? composePolarArray(box)
                : composePolarArray(renderBox);
        case "circle-ring":
            return pureSDF
                ? composePolarArray(circle)
                : composePolarArray(renderCircle);
        case "tri-grid":
        case "triangle-grid":
            return pureSDF
                ? composeGridLayer(triangle)
                : composeGridLayer(renderTriangle);
        case "box-grid":
            return pureSDF
                ? composeGridLayer(box)
                : composeGridLayer(renderBox);
        case "circle-grid":
            return pureSDF
                ? composeGridLayer(circle)
                : composeGridLayer(renderCircle);
        case "triangle":
            return pureSDF ? triangle : renderTriangle;
        case "square":
        case "box":
            return pureSDF ? box : renderBox;
        case "circle":
        default:
            return pureSDF ? circle : renderCircle;
    }
};

const compPartiLayers = (method = "brighten") => {
    const shaders = getPartiShaders(getPartiSystem());
    return compLayers(shaders, method);
};

export { compPartiLayers };
