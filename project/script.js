const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameImages = [
    "Firstone.png",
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

// Load images
frameImages.forEach((fileName) => {

    const img = new Image();

    img.src = `frames/${fileName}`;

    images.push(img);
});

// Draw image
function render() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.drawImage(
        images[currentFrame],
        0,
        0,
        canvas.width,
        canvas.height
    );
}

// First image load
images[0].onload = render;

// Change image on scroll
window.addEventListener("wheel", (event) => {

    if (event.deltaY > 0) {

        // Scroll Down
        currentFrame++;

        if (currentFrame >= frameCount) {
            currentFrame = frameCount - 1;
        }

    } else {

        // Scroll Up
        currentFrame--;

        if (currentFrame < 0) {
            currentFrame = 0;
        }
    }

    render();
});