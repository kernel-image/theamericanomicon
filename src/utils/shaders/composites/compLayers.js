import { vec3, min, max } from "three/tsl";

const compLayers = (shaders, method = "brighten") => {
    switch (method) {
        case "darken":
            return darkenShaders(shaders);
        case "add":
            return addShaders(shaders);
        case "mul":
            return mulShaders(shaders);
        case "sub":
            return subShaders(shaders);
        case "brighten":
        default:
            return brightenShaders(shaders);
    }
};

const addShaders = (shaders) => {
    return shaders.reduce((acc, cur) => acc.add(cur), vec3(0));
};

const mulShaders = (shaders) => {
    return shaders.reduce((acc, cur) => acc.mul(cur), vec3(1));
};

const subShaders = (shaders) => {
    return shaders.reduce((acc, cur) => acc.sub(cur), vec3(1));
};

const brightenShaders = (shaders) => {
    return shaders.reduce((acc, cur) => max(acc, cur), vec3(0));
};

const darkenShaders = (shaders) => {
    return shaders.reduce((acc, cur) => min(acc, cur), vec3(1));
};

export { compLayers };
