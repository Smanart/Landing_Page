let images = [
    "html.jpg",
    "css.jpg",
    "js.jpg",
    "python.jpg",
    "mysql.jpg"
];

let index = 0;

let img = document.getElementById("carousel-image");

const next = document.getElementById("next");
const prev = document.getElementById("prev");

img.src = images[index];

next.addEventListener("click", function() {
    index++;

    if (index >= images.length) {
        index = 0;
    }

    img.src = images[index];
});

prev.addEventListener("click", function() {
    index--;

    if (index < 0) {
        index = images.length - 1;
    }

    img.src = images[index];
});