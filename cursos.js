const usuarioC = document.getElementById("usuarioCreado");

document.addEventListener("DOMContentLoaded", () => {
    const usuarioGuardado = localStorage.getItem("usuario");

    if (usuarioGuardado) {
        usuarioC.textContent = "Bienvenido de nuevo " + usuarioGuardado;
    }
});