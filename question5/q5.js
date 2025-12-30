let images = ["img1.jwebp", "img2.webp", "img3.jpg"];
let i = 0;

function next() {
  i = (i + 1) % images.length;
  document.getElementById("img").src = images[i];
}

function prev() {
  i = (i - 1 + images.length) % images.length;
  document.getElementById("img").src = images[i];
}
