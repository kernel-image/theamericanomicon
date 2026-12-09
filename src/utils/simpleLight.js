import {
    normalWorld,
    normalize,
    vec3,
    saturate,
    color,
    mix,
    dot,
    select,
} from "three/tsl";

const getLighting = ({
    lightSrc = vec3(0, -0.5, 1),
    albedo = color(0x777777),
    keyColor = color(0xfff5e4),
    groundColor = color(0x1e222d),
    skyColor = color(0x6e7b8b),
    halfLambert = true,
}) => {
    const n = normalize(normalWorld);
    const lightDir = normalize(lightSrc);
    const keyLight = select(
        halfLambert,
        dot(n, lightDir).mul(0.5).add(0.5).pow(2),
        saturate(dot(n, lightDir)),
    );

    const skyFactor = n.y.mul(0.5).add(0.5); // Remaps normalWorld.y from [-1, 1] to [0, 1]
    const ambientFill = mix(groundColor, skyColor, skyFactor);

    const totalLight = ambientFill.add(keyColor.mul(keyLight));
    return albedo.mul(totalLight);
};

export { getLighting };
