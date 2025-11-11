const slides = document.querySelectorAll(".slide");
let indice = 0;

function mostrarSlide(i) {
  slides.forEach(slide => slide.classList.remove("activo"));
  slides[i].classList.add("activo");
}

// Rotar cada 5 segundos
setInterval(() => {
  indice = (indice + 1) % slides.length;
  mostrarSlide(indice);
}, 5000);


