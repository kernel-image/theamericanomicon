import { Fn, float, fract, vec2, bool } from 'three/tsl';

const getBehavior = (tipe, offsetFn) => {

    if (!tipe.trim()){
        console.log("please specifiy behavior type");
    }

    switch (tipe) {
        case 'layout':
            if (!offsetFn) {
                console.log(`invalid function provided for ${tipe}, using default`);
                return Fn(({ idx, maxShapes }) => {return vec2(0)});
            }
            return Fn(({ idx, maxShapes }) => {
                const [x, y, spreadX=1, spreadY=0] = offsetFn();
                return vec2(spreadX, spreadY).mul(float(idx).div(maxShapes)).add(vec2(x, y));
            }, { idx: 'int', maxShapes: 'int', return: 'vec2' });
        case 'size':
        case 'direction':
            if (!offsetFn){
                console.log(`invalid function provided for ${tipe}, using default`);
                return Fn(({ idx, lifePct }) => {return vec2(0)});
            }
            return Fn(({ idx, lifePct }) => {
                const [x, y] = offsetFn({ idx, lifePct });
                return vec2(x, y);
            });
        case 'movement':
            return Fn(({ posOffsetFn, idx, maxShapes, st, speed, directionFn, lifePct, age }) => {
                return fract(st.sub((posOffsetFn(idx, maxShapes)).add(age.mul(speed).mul(directionFn({ idx, lifePct })))));
            });
        case 'expantion':
            if (!offsetFn){
                console.log(`invalid function provided for ${tipe}, using default`);
                return Fn(({ idx, lifePct }) => {return float(0.001)});
            }
            return Fn(({ idx, lifePct }) => {
                return float(offsetFn({idx, lifePct}));
            });
        case 'outline':
            if (!offsetFn){
                console.log(`invalid function provided for ${tipe}, using default`);
                return Fn(({ idx, lifePct }) => { return bool(false)});
            }
            return Fn(({ idx, lifePct }) => {
                return bool(offsetFn({idx, lifePct}));
            });
    }
}

export {getBehavior}