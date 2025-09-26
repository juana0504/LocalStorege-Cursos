const form = document.getElementById("formulario-curso");
const inputCurso = document.getElementById("cursos");
const inputProfesor = document.getElementById("profesor");
const inputPrecio = document.getElementById("precio");
const inputCiudad = document.getElementById("ciudad");
const inputCupo = document.getElementById("cupo");
const mensaje = document.getElementById("mensaje-curso");
const btneliminar = document.getElementById("borrar");



document.addEventListener('DOMContentLoaded', ()=>{
    const cursoCrear =localStorage.getItem("curso");

    if (cursoCrear) {

        //JSON.parce sirve para pasar string a objeto y poderlo manipular
        const objetoCurso = JSON.parse(cursoCrear);

        mensaje.innerHTML="Curso: " + objetoCurso.nombre  + '<br>' +
        "Profesor: " + objetoCurso.profesor +  '<br>' + 
        "Precio: " + objetoCurso.precio + '<br>' + 
        "Ciudad: " + objetoCurso.ciudad + '<br>' + 
        "Cupo: " + objetoCurso.cupo;
    }

});

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const curso =inputCurso.value.trim();
    const profesor=inputProfesor.value.trim();
    const precio=inputPrecio.value.trim();
    const ciudad=inputCiudad.value.trim();
    const cupo=inputCupo.value.trim();
    
    if (curso=="" || profesor=="" || precio=="" || ciudad=="" || cupo=="") {
        alert("No puede dejar un campo vacio");

        return;
    }

    //Anteriormente el ejercicio anterio era un solo valor  lo estamos alimentando un objeto que tiene diferentes caracteristicas  
    const nuevoCurso ={
        nombre:curso,
        profesor:profesor,
        precio:precio,
        ciudad:ciudad,
        cupo:cupo
    }

    //Capturamos el arreglo existente en el localStorage y si no hay lo creamos vacio 
    const cursosGuardados = JSON.parse(localStorage.getItem("cursos")) || [];
    
    //Agregamos al arreglo[] cursos{} guardados el nuevCurso
    cursosGuardados.push(nuevoCurso);

    localStorage.setItem("cursos",JSON.stringify(cursosGuardados));

    form.reset();

    const cursoCrear =localStorage.getItem("curso");

    const objetoCurso = JSON.parse(cursoCrear);

    mensaje.innerHTML="Curso: " + objetoCurso.nombre  + '<br>' +
    "Profesor: " + objetoCurso.profesor +  '<br>' + 
    "Precio: " + objetoCurso.precio + '<br>' + 
    "Ciudad: " + objetoCurso.ciudad + '<br>' + 
    "Cupo: " + objetoCurso.cupo;


});



btneliminar.addEventListener("click", ()=>{
    localStorage.removeItem("cursos");
    mensaje.textContent="No hay cursos guardados";
});