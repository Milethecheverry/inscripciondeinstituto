
const formulario = document.getElementById("registro");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const mensaje = document.getElementById("mensaje");

    mensaje.classList.remove("d-none");

    formulario.reset();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
