const tabla = document.querySelector("#tabla-cursos tbody");

document.addEventListener("DOMContentLoaded", () => {
    const cursosGuardados = JSON.parse(localStorage.getItem("cursos")) || [];

    cursosGuardados.forEach((curso) => {
        const fila = document.createElement("tr");
        const tdNombre = document.createElement("td");
        tdNombre.textContent = curso.nombre;

        const tdprofesor = document.createElement("td");
        tdprofesor.textContent = curso.profesor;

        const tdprecio = document.createElement("td");
        tdprecio.textContent = curso.precio;

        const tdciudad = document.createElement("td");
        tdciudad.textContent = curso.ciudad;

        const tdcupo = document.createElement("td");
        tdcupo.textContent = curso.cupo;

        fila.appendChild(tdNombre);
        fila.appendChild(tdprofesor);
        fila.appendChild(tdprecio);
        fila.appendChild(tdciudad);
        fila.appendChild(tdcupo);
        tabla.appendChild(fila);

    });
});