import {Fn} from 'three/tsl';

const roundCornerSDF = Fn(({d, amt}) => {
    return d.sub(amt)
});

export {roundCornerSDF}