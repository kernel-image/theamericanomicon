import {Fn, Loop, vec3, uv, time, If, float, uniform, max, min} from 'three/tsl';
import { getBehavior } from '../behaviorNodes/getBehavior.js';
import { getPartiSystem } from '../../../sceneLoader';
import { drawNoise } from '../generators/noise.js';
import { drawCos } from '../generators/oscillator.js';
import { renderCircle, circle } from '../sdf/sdf-circle.js';
import { renderBox, box } from '../sdf/sdf-box.js';
import { drawDeformedSDF } from '../sdf/deformSDF.js';

const particleShader = Fn(({instanceDataUniform, posFn, posOffsetFn, sizeFn, directionFn, drawFn, drawOptions, maxShapes = 6, lifespan = 2.0, compMode = 0}) => {
  const out = vec3(compMode).toVar();
  const st = uv().mod(1);
  const maxSpeed = 1;
  const maxDisp = drawOptions.maxDisp;
  const comp = (p, b, expantion, outline, idx) => {
    const color = 
      maxDisp != 0 ? 
      drawDeformedSDF({p, b, idx, drawFn, distortionFn: drawOptions.distortionFn, maxDisp, smoothness: drawOptions.smoothness, expantion, outline}) :
      drawFn({p, b, expantion, outline});

    if (compMode === 1) {
      out.mulAssign(color);
    } else {
      out.addAssign(color);
    }
  };

  Loop(maxShapes, ({ i }) => {
    const particleData = instanceDataUniform.element(i);
    const spawnTime = particleData.x;
    const spawnEnergy = particleData.y;
    const age = time.sub(spawnTime).add(1);
    const speed = spawnEnergy.mul(maxSpeed) ;
    
    If(float(lifespan).equal(0).and(float(spawnTime).greaterThanEqual(0.0)), () => {
      const pos = posFn({posOffsetFn, idx: i, lifePct: 1, maxShapes, st, speed, directionFn, age});
      const size = sizeFn({ idx: i, lifePct: 1, speed});
      const expantion = drawOptions.expantionFn({idx: i, lifePct: 1, speed});
      const outline = drawOptions.outlineFn({idx: i, lifePct: 1});
      const bend = drawOptions.bendFn({st:pos, idx: i, lifePct: 1, speed})
      comp(bend, size, expantion, outline, i);

    }).ElseIf((age.greaterThanEqual(0.0).and(age.lessThan(lifespan))).or(float(lifespan).equal(-1)), () => {
      const lifePct = age.div(lifespan);
      const pos = posFn({posOffsetFn, idx: i, lifePct, maxShapes, st, speed, directionFn, age});
      const size = sizeFn({ idx: i, lifePct, speed});
      const expantion = drawOptions.expantionFn({idx: i, lifePct, speed});
      const outline = drawOptions.outlineFn({idx: i, lifePct});
      const bend = drawOptions.bendFn({st:pos, idx: i, lifePct, speed})
      comp(bend, size, expantion, outline, i);
    });
  });

  return out;
});


const getPartiShaders = (bands) => {
    return bands.map((band)=>{
        return particleShader({
            instanceDataUniform: band.data.instanceDataUniform,
            posFn: getBehavior("movement"),
            posOffsetFn: getBehavior("layout", band.draw.posOffsetFn),
            sizeFn: getBehavior("size", band.draw.sizeFn),
            directionFn: getBehavior("direction", band.draw.directionFn),
            drawFn: getDrawFn(band.draw.shape, (band.draw.maxDisp)),
            drawOptions: {
              expantionFn: getBehavior("expantion", band.draw.expantionFn),
              outlineFn: getBehavior("outline", band.draw.outlineFn),
              bendFn: getBehavior("bend", band.draw.bendFn),
              distortionFn: getBehavior("distortion", band.draw.distortionFn),
              maxDisp: band.draw.maxDisp ?? 0,
              smoothness: band.draw.smoothness ?? 1,
            },
            maxShapes: band.data.instanceData.length ?? 10,
            lifespan: uniform(band.draw.lifespan ?? 0.0),
            compMode: band.draw.compMode ?? 0
        })
    });
};

const getDrawFn = (key, pureSDF=false) => {
  console.log(`fetching ${key} draw fn in pure form: ${pureSDF ? true : false}`);
    switch(key){
        case "noise":
          return drawNoise;
        case "osc":
          return drawCos;
        case "square":
        case "box":
            return pureSDF ? box :renderBox;
        case "circle":
            return pureSDF ? circle : renderCircle;
        default:
            return pureSDF ? circle : renderCircle;
    }
}

const compLayers = (method = 'brighten') => {
  const shaders = getPartiShaders(getPartiSystem());
  switch (method) {
    case 'brighten':
      return brightenShaders(shaders);
    case 'darken':
      return darkenShaders(shaders);
    case 'add':
      return addShaders(shaders);
    case 'mul':
      return mulShaders(shaders);
    case 'sub':
      return subShaders(shaders);
  }
}

const addShaders = (shaders) => {
  return shaders.reduce((acc, cur) => acc.add(cur), vec3(0));
};

const mulShaders = (shaders) => {
  return shaders.reduce((acc, cur) => acc.mul(cur), vec3(1));
}

const subShaders = (shaders) => {
  return shaders.reduce((acc, cur) => acc.sub(cur), vec3(1));
}

const brightenShaders = (shaders) => {
  return shaders.reduce((acc, cur) => max(acc, cur), vec3(0));
}

const darkenShaders = (shaders) => {
  return shaders.reduce((acc, cur) => min(acc, cur), vec3(1));
}

export {compLayers}