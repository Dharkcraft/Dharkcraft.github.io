const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

document.querySelectorAll(".carrusel").forEach((carrusel) => {
    const images = JSON.parse(carrusel.dataset.images);
    const img = carrusel.querySelector("img");
    const btnIzq = carrusel.querySelector(".izq");
    const btnDer = carrusel.querySelector(".der");

    if (!images.length || !img || !btnIzq || !btnDer) return;

    let indice = 0;

    function cambiarImagen(direccion) {
        indice = (indice + direccion + images.length) % images.length;
        img.src = images[indice];
    }

    btnIzq.addEventListener("click", () => cambiarImagen(-1));
    btnDer.addEventListener("click", () => cambiarImagen(1));
});