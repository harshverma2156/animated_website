const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

// Canvas Fullscreen
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Resize Fix
window.addEventListener("resize", () => {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    render();
});

const frameImages = [
    "First.png",
    "Second.png",
    "Third.png",
    "Fourth.png",
    "Fifth.png",
    "Sixth.png",
    "Seventh.png",
    "Eighth.png"
];

const frameCount = frameImages.length;

const images = [];

let currentFrame = 0;
let targetFrame = 0;

let isAnimating = false;

// Load Images
frameImages.forEach((fileName, index) => {

    const img = new Image();

    img.src = `frames/${fileName}`;

    images.push(img);

    // First image render
    if (index === 0) {
        img.onload = render;
    }
});

// Draw Image
function render() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const img = images[Math.round(currentFrame)];

    if (img) {

        ctx.drawImage(
            img,
            0,
            0,
            canvas.width,
            canvas.height
        );
    }
}

// Smooth Animation
function animateFrames() {

    if (!isAnimating) return;

    currentFrame += (targetFrame - currentFrame) * 0.1;

    // Stop when close enough
    if (Math.abs(targetFrame - currentFrame) < 0.01) {

        currentFrame = targetFrame;

        isAnimating = false;
    }

    render();

    requestAnimationFrame(animateFrames);
}

// Smooth Scroll Transition
window.addEventListener("wheel", (event) => {

    if (event.deltaY > 0) {

        // Scroll Down
        targetFrame++;

        if (targetFrame >= frameCount - 1) {
            targetFrame = frameCount - 1;
        }

    } else {

        // Scroll Up
        targetFrame--;

        if (targetFrame < 0) {
            targetFrame = 0;
        }
    }

    // Start animation only once
    if (!isAnimating) {

        isAnimating = true;

        requestAnimationFrame(animateFrames);
    }

}, { passive: true });