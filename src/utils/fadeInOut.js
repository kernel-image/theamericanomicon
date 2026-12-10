const overlay = document.createElement("div");
const viewport = document.querySelector("#app");


function initFade() {
    overlay.className = "overlay";
    viewport.appendChild(overlay);
}

function fadeOut() {
    overlay.style.pointerEvents = "auto";
    overlay.style.backgroundColor = "rgba(0, 0, 0, 1.0)";
}

function fadeIn() {
    overlay.style.pointerEvents = "none";
    overlay.style.backgroundColor = "rgba(0, 0, 0, 0)";
}

export { initFade, fadeIn, fadeOut };
