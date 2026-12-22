
"use strict";

/* =========================================================
   Playground configuration
   ========================================================= */

const CONFIG = Object.freeze({
    manifestPath: "./assets/characters/alien/manifest.json",
    defaultAnimation: "walk",
    maxDeltaTime: 0.1
});

/* =========================================================
   DOM references
   ========================================================= */

const elements = {
    stage: document.getElementById("stage"),
    character: document.getElementById("character"),
    sprite: document.getElementById("sprite"),
    controls: document.getElementById("controls"),
    animation: document.getElementById("animation"),
    speed: document.getElementById("speed"),
    speedValue: document.getElementById("speed-value"),
    size: document.getElementById("size"),
    sizeValue: document.getElementById("size-value"),
    reset: document.getElementById("reset"),
    status: document.getElementById("status")
};

/* =========================================================
   Runtime state
   ========================================================= */

let characterConfig = null;

const state = {
    animation: CONFIG.defaultAnimation,
    frameIndex: 0,
    frameElapsed: 0,
    positionX: 0,
    direction: 1,
    speed: 60,
    size: 64,
    previousTimestamp: null
};

/* =========================================================
   Character loading
   ========================================================= */

/**
 * Loads an image before it is used by the animation engine.
 *
 * @param {string} source - Absolute image URL.
 * @returns {Promise<HTMLImageElement>}
 */
function preloadImage(source) {
    return new Promise((resolve, reject) => {
        const image = new Image();

        image.onload = () => resolve(image);

        image.onerror = () => {
            reject(new Error(`Unable to load image: ${source}`));
        };

        image.src = source;
    });
}

/**
 * Loads the character manifest and preloads its frames.
 */
async function loadCharacter() {
    const manifestURL = new URL(
        CONFIG.manifestPath,
        document.baseURI
    );

    const response = await fetch(manifestURL);

    if (!response.ok) {
        throw new Error(
            `Unable to load manifest (${response.status}).`
        );
    }

    const manifest = await response.json();

    if (
        manifest.renderer !== "png" ||
        !manifest.animations?.idle ||
        !manifest.animations?.walk
    ) {
        throw new Error("Invalid PNG character configuration.");
    }

    const animations = {};
    const preloadTasks = [];

    for (const [name, animation] of Object.entries(
        manifest.animations
    )) {
        if (
            !Number.isFinite(animation.fps) ||
            animation.fps <= 0 ||
            !Array.isArray(animation.frames) ||
            animation.frames.length === 0
        ) {
            throw new Error(`Invalid animation: ${name}`);
        }

        const frames = animation.frames.map((frame) => {
            return new URL(frame, manifestURL).href;
        });

        animations[name] = {
            fps: animation.fps,
            frames
        };

        frames.forEach((frame) => {
            preloadTasks.push(preloadImage(frame));
        });
    }

    await Promise.all(preloadTasks);

    return {
        ...manifest,
        animations
    };
}

/* =========================================================
   Sprite animation
   ========================================================= */

/**
 * Displays the current frame of the active animation.
 */
function renderFrame() {
    const animation =
        characterConfig.animations[state.animation];

    elements.sprite.src = animation.frames[state.frameIndex];
}

/**
 * Changes the active animation and resets its frame counter.
 *
 * @param {string} animationName
 */
function setAnimation(animationName) {
    if (!characterConfig.animations[animationName]) {
        return;
    }

    state.animation = animationName;
    state.frameIndex = 0;
    state.frameElapsed = 0;

    elements.speed.disabled = animationName !== "walk";

    renderFrame();
    renderPosition();
}

/**
 * Advances sprite frames according to the configured FPS.
 *
 * @param {number} deltaTime - Elapsed time in seconds.
 */
function updateAnimation(deltaTime) {
    const animation =
        characterConfig.animations[state.animation];

    const frameDuration = 1 / animation.fps;

    state.frameElapsed += deltaTime;

    const elapsedFrames = Math.floor(
        state.frameElapsed / frameDuration
    );

    if (elapsedFrames > 0) {
        state.frameElapsed -= elapsedFrames * frameDuration;

        state.frameIndex =
            (state.frameIndex + elapsedFrames) %
            animation.frames.length;

        renderFrame();
    }
}

/* =========================================================
   Character movement
   ========================================================= */

/**
 * Returns the maximum horizontal position inside the stage.
 *
 * @returns {number}
 */
function getMovementLimit() {
    return Math.max(
        0,
        elements.stage.clientWidth -
        elements.character.offsetWidth
    );
}

/**
 * Applies position and orientation to the character.
 */
function renderPosition() {
    const originalDirection =
        characterConfig.facingDirection === "left" ? -1 : 1;

    const scaleX = state.direction * originalDirection;

    elements.character.style.transform =
        `translateX(${state.positionX}px)`;

    elements.sprite.style.transform =
        `scaleX(${scaleX})`;
}

/**
 * Updates horizontal movement and handles stage boundaries.
 *
 * @param {number} deltaTime - Elapsed time in seconds.
 */
function updateMovement(deltaTime) {
    const limit = getMovementLimit();

    state.positionX = Math.max(
        0,
        Math.min(state.positionX, limit)
    );

    if (state.animation !== "walk" || limit === 0) {
        renderPosition();
        return;
    }

    state.positionX +=
        state.speed * state.direction * deltaTime;

    if (state.positionX >= limit) {
        state.positionX = limit;
        state.direction = -1;
    } else if (state.positionX <= 0) {
        state.positionX = 0;
        state.direction = 1;
    }

    renderPosition();
}

/* =========================================================
   Playground settings
   ========================================================= */

function setSpeed(value) {
    state.speed = Number(value);

    elements.speed.value = state.speed;

    elements.speedValue.textContent =
        `${state.speed} px/s`;
}

function setSize(value) {
    state.size = Number(value);

    elements.character.style.setProperty(
        "--pet-size",
        `${state.size}px`
    );

    elements.size.value = state.size;
    elements.sizeValue.textContent = `${state.size} px`;

    state.positionX = Math.min(
        state.positionX,
        getMovementLimit()
    );

    renderPosition();
}

/**
 * Restores the character defaults defined in its manifest.
 */
function resetSettings() {
    state.positionX = 0;
    state.direction = 1;

    elements.animation.value = CONFIG.defaultAnimation;

    setSpeed(characterConfig.defaultWalkSpeed);
    setSize(characterConfig.defaultSize);
    setAnimation(CONFIG.defaultAnimation);
}

/* =========================================================
   Event listeners
   ========================================================= */

function registerEvents() {
    elements.animation.addEventListener("change", (event) => {
        setAnimation(event.target.value);
    });

    elements.speed.addEventListener("input", (event) => {
        setSpeed(event.target.value);
    });

    elements.size.addEventListener("input", (event) => {
        setSize(event.target.value);
    });

    elements.reset.addEventListener("click", resetSettings);
}

/* =========================================================
   Main animation loop
   ========================================================= */

/**
 * Updates the playground on each browser animation frame.
 *
 * @param {number} timestamp - Browser animation timestamp.
 */
function animationLoop(timestamp) {
    if (state.previousTimestamp === null) {
        state.previousTimestamp = timestamp;
    }

    const deltaTime = Math.min(
        (timestamp - state.previousTimestamp) / 1000,
        CONFIG.maxDeltaTime
    );

    state.previousTimestamp = timestamp;

    updateAnimation(deltaTime);
    updateMovement(deltaTime);

    requestAnimationFrame(animationLoop);
}

/* =========================================================
   Initialization
   ========================================================= */

async function initialize() {
    try {
        characterConfig = await loadCharacter();

        elements.character.hidden = false;
        elements.controls.disabled = false;

        resetSettings();
        registerEvents();

        elements.status.textContent =
            `${characterConfig.name} — Ready`;

        requestAnimationFrame(animationLoop);

    } catch (error) {
        elements.controls.disabled = true;
        elements.character.hidden = true;

        elements.status.textContent = error.message;
        elements.status.classList.add("error");

        console.error("[Pixel Pets Stream]", error);
    }
}

initialize();
