"use strict";

/*
------------------------------------
FORMULARIOS
------------------------------------
*/

const formularioRuta =
document.getElementById("formularioRuta");

const formularioEstudiante =
document.getElementById("formularioEstudiante");

/*
------------------------------------
INPUTS RUTAS
------------------------------------
*/

const nombreRuta =
document.getElementById("nombreRuta");

const conductor =
document.getElementById("conductor");

const ciudad =
document.getElementById("ciudad");

const hora =
document.getElementById("hora");

const imagen =
document.getElementById("imagen");

const selectEstudiantes =
document.getElementById("selectEstudiantes");

/*
------------------------------------
INPUTS ESTUDIANTES
------------------------------------
*/

const nombreEstudiante =
document.getElementById("nombreEstudiante");

const gradoEstudiante =
document.getElementById("gradoEstudiante");

const selectRutas =
document.getElementById("selectRutas");

/*
------------------------------------
CONTENEDORES
------------------------------------
*/

const contenedorRutas =
document.getElementById("contenedorRutas");

const contenedorEstudiantes =
document.getElementById("contenedorEstudiantes");

const climaInfo =
document.getElementById("contenedorClima");

const filtroRutas =
document.getElementById("filtroRutas");

/*
------------------------------------
TEMPLATES
------------------------------------
*/

const templateEstudiante =
document.getElementById("templateEstudiante");

/*
------------------------------------
LOCAL STORAGE
------------------------------------
*/

let rutas =
JSON.parse(localStorage.getItem("rutas")) || [];

let estudiantes =
JSON.parse(localStorage.getItem("estudiantes")) || [];

/*
------------------------------------
GUARDAR
------------------------------------
*/

function guardarRutas(){

    localStorage.setItem(
        "rutas",
        JSON.stringify(rutas)
    );
}

function guardarEstudiantes(){

    localStorage.setItem(
        "estudiantes",
        JSON.stringify(estudiantes)
    );
}

/*
------------------------------------
CUSTOM EVENTS
------------------------------------
*/

function lanzarEvento(nombre, detalle){

    const evento =
    new CustomEvent(nombre, {

        detail:detalle,

        bubbles:true
    });

    document.dispatchEvent(evento);
}

document.addEventListener(
    "ruta-creada",
    (e)=>{

        console.log(
            "Ruta creada:",
            e.detail
        );
    }
);

document.addEventListener(
    "estudiante-creado",
    (e)=>{

        console.log(
            "Estudiante creado:",
            e.detail
        );
    }
);

/*
------------------------------------
VALIDACIONES
------------------------------------
*/

function validarTexto(valor){

    return valor.trim().length > 0;
}

/*
------------------------------------
API CLIMA
------------------------------------
*/

const API_KEY =
"0db54f9bbc9c3d39356b61ebae3eab9f";

async function obtenerClima(ciudadNombre){

    try{

        const respuesta =
        await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${ciudadNombre}&appid=${API_KEY}&units=metric&lang=es`
        );

        if(!respuesta.ok){

            throw new Error(
                "Error al obtener clima"
            );
        }

        const data =
        await respuesta.json();

        return {

            temperatura:
            data.main.temp,

            descripcion:
            data.weather[0].description
        };

    }catch(error){

        console.error(error);

        return {

            temperatura:
            "No disponible",

            descripcion:
            "Sin datos"
        };
    }
}

/*
------------------------------------
MOSTRAR CLIMA
------------------------------------
*/

async function mostrarClima(){

    if(rutas.length === 0){

        climaInfo.innerHTML = `
            <p>
                No hay rutas registradas
            </p>
        `;

        return;
    }

    const ciudadRuta =
    rutas[0].ciudad;

    const clima =
    await obtenerClima(ciudadRuta);

    climaInfo.innerHTML = `
        <p>
             ${ciudadRuta}
        </p>

        <p>
             ${clima.temperatura}°C
        </p>

        <p>
             ${clima.descripcion}
        </p>
    `;
}

/*
------------------------------------
WEB COMPONENT
------------------------------------
*/

const template =
document.createElement("template");

template.innerHTML = `

<style>

.route-card{

    overflow:hidden;

    border-radius:24px;

    border:1px solid #22345C;

    background:rgba(17,27,53,0.88);

    color:white;

    box-shadow:
    0 10px 30px rgba(0,0,0,0.35);

    transition:0.3s ease;
}

.route-card:hover{

    transform:translateY(-6px);
}

.route-image img{

    width:100%;
    height:240px;

    object-fit:cover;
}

.route-content{

    padding:25px;
}

.students-list{

    padding-left:0;
}

.students-list li{

    list-style:none;

    margin-bottom:10px;

    background:rgba(255,255,255,0.08);

    padding:10px;

    border-radius:10px;
}

button{

    padding:10px;

    border:none;

    border-radius:10px;

    cursor:pointer;

    margin-top:10px;
}

.editar{

    background:#2F8FFF;

    color:white;
}

.eliminar{

    background:#FF5A7A;

    color:white;
}

.agregar-estudiante{

    background:#1d3557;

    color:white;
}

</style>

<article class="route-card">

    <div class="route-image">

        <img src="" alt="">

    </div>

    <div class="route-content">

        <h3 class="route-name"></h3>

        <p class="route-driver"></p>

        <p class="route-time"></p>

        <p class="route-city"></p>

        <p class="route-clima"></p>

        <div class="students">

            <h4>
                Estudiantes
            </h4>

            <ul class="students-list"></ul>

        </div>

        <button class="editar">
            Editar
        </button>

        <button class="eliminar">
            Eliminar
        </button>

        <button class="agregar-estudiante">
            Añadir estudiante
        </button>

    </div>

</article>
`;

class RouteCard extends HTMLElement{

    constructor(){

        super();

        this.attachShadow({
            mode:"open"
        });

        this.shadowRoot.appendChild(
            template.content.cloneNode(true)
        );
    }

    connectedCallback(){

        this.render();
    }

    render(){

        const ruta =
        JSON.parse(
            this.getAttribute("ruta")
        );

        const index =
        this.getAttribute("index");

        this.shadowRoot
        .querySelector("img").src =
        ruta.imagen;

        this.shadowRoot
        .querySelector(".route-name")
        .textContent =
        ruta.nombre;

        this.shadowRoot
        .querySelector(".route-driver")
        .textContent =
        `Conductor: ${ruta.conductor}`;

        this.shadowRoot
        .querySelector(".route-time")
        .textContent =
        `Hora: ${ruta.hora}`;

        this.shadowRoot
        .querySelector(".route-city")
        .textContent =
        `Ciudad: ${ruta.ciudad}`;

        this.shadowRoot
        .querySelector(".route-clima")
        .textContent =
        `Clima: ${ruta.clima}`;

        const lista =
        this.shadowRoot.querySelector(
            ".students-list"
        );

        lista.innerHTML = "";

        ruta.estudiantes.forEach(
        (estudiante)=>{

            const li =
            document.createElement("li");

            li.textContent =
            `${estudiante.nombre}
            (${estudiante.grado})`;

            lista.appendChild(li);
        });

        /*
        ELIMINAR
        */

        this.shadowRoot
        .querySelector(".eliminar")
        .onclick = ()=>{

            rutas.splice(index, 1);

            guardarRutas();

            renderRutas(
                filtroRutas ? filtroRutas.value : ""
            );

            mostrarClima();
        };

        /*
        EDITAR
        */

        this.shadowRoot
        .querySelector(".editar")
        .onclick = async ()=>{

            const nuevoNombre =
            prompt(
                "Nuevo nombre:",
                ruta.nombre
            );

            const nuevoConductor =
            prompt(
                "Nuevo conductor:",
                ruta.conductor
            );

            const nuevaCiudad =
            prompt(
                "Nueva ciudad:",
                ruta.ciudad
            );

            const nuevaHora =
            prompt(
                "Nueva hora:",
                ruta.hora
            );

            if(
                nuevoNombre &&
                nuevoConductor &&
                nuevaCiudad &&
                nuevaHora
            ){

                const clima =
                await obtenerClima(
                    nuevaCiudad
                );

                rutas[index] = {

                    ...ruta,

                    nombre:nuevoNombre,

                    conductor:nuevoConductor,

                    ciudad:nuevaCiudad,

                    hora:nuevaHora,

                    clima:
                    `${clima.temperatura}°C - ${clima.descripcion}`
                };

                guardarRutas();

                renderRutas(
                    filtroRutas ? filtroRutas.value : ""
                );

                mostrarClima();
            }
        };

        /*
        AGREGAR ESTUDIANTE
        */

        this.shadowRoot
        .querySelector(".agregar-estudiante")
        .onclick = ()=>{

            const nombres =
            estudiantes.map((e, i)=>
                `${i} - ${e.nombre}`
            ).join("\n");

            const seleccion =
            prompt(
                `Seleccione estudiante:\n${nombres}`
            );

            if(
                seleccion !== null &&
                estudiantes[seleccion]
            ){

                rutas[index]
                .estudiantes
                .push(
                    {
                        nombre: estudiantes[seleccion].nombre,
                        grado: estudiantes[seleccion].grado
                    }
                );

                guardarRutas();

                renderRutas(
                    filtroRutas ? filtroRutas.value : ""
                );
            }
        };
    }
}

customElements.define(
    "route-card",
    RouteCard
);

/*
------------------------------------
RENDER SELECT
------------------------------------
*/

function renderSelectEstudiantes(){

    selectEstudiantes.innerHTML = `
        <option value="">
            Seleccionar estudiante
        </option>
    `;

    estudiantes.forEach(
    (estudiante, index)=>{

        const option =
        document.createElement("option");

        option.value =
        index;

        option.textContent =
        `${estudiante.nombre}
        - ${estudiante.grado}`;

        selectEstudiantes.appendChild(
            option
        );
    });
}
/*
select ruta
*/

function renderSelectRutas(){

    selectRutas.innerHTML = `
        <option value="">
            Seleccionar ruta
        </option>
    `;

    rutas.forEach(
    (ruta, index)=>{

        const option =
        document.createElement("option");

        option.value =
        index;

        option.textContent =
        `${ruta.nombre}
        - ${ruta.conductor}`;

        selectRutas.appendChild(
            option
        );
    });
}

function filtrarRutas(termino){

    const texto =
    termino.trim().toLowerCase();

    if(texto === ""){

        return rutas.map((ruta, index)=>(
            { ruta, index }
        ));
    }

    return rutas
    .map((ruta, index)=>(
        { ruta, index }
    ))
    .filter(({ruta})=>
        ruta.nombre
        .toLowerCase()
        .includes(texto) ||
        ruta.conductor
        .toLowerCase()
        .includes(texto) ||
        ruta.ciudad
        .toLowerCase()
        .includes(texto)
    );
}

function renderRutas(filtro = ""){

    contenedorRutas.innerHTML = "";

    const rutasFiltradas =
    filtrarRutas(filtro);

    if(rutasFiltradas.length === 0){

        contenedorRutas.innerHTML =
        `<p class="no-results">
            No se encontraron rutas.
        </p>`;

        return;
    }

    rutasFiltradas.forEach(
    ({ruta, index})=>{

        const card =
        document.createElement(
            "route-card"
        );

        card.setAttribute(
            "ruta",
            JSON.stringify(ruta)
        );

        card.setAttribute(
            "index",
            index
        );

        contenedorRutas
        .appendChild(card);
    });
}

/*
------------------------------------
CREAR ESTUDIANTE
------------------------------------
*/

formularioEstudiante.addEventListener(
"submit",

(e)=>{

    e.preventDefault();

    if(

        !validarTexto(
            nombreEstudiante.value
        ) ||

        !validarTexto(
            gradoEstudiante.value
        )

    ){

        alert(
            "Completa todos los campos"
        );

        return;
    }

    const rutaSeleccionada =
    selectRutas.value !== "" ?
    rutas[Number(selectRutas.value)] :
    null;

    const nuevoEstudiante = {

        nombre:
        nombreEstudiante.value,

        grado:
        gradoEstudiante.value,

        ruta:
        rutaSeleccionada ?
        rutaSeleccionada.nombre :
        ""
    };

    estudiantes.push(
        nuevoEstudiante
    );

    if(rutaSeleccionada){

        rutaSeleccionada.estudiantes =
        rutaSeleccionada.estudiantes || [];

        rutaSeleccionada.estudiantes.push({
            nombre: nuevoEstudiante.nombre,
            grado: nuevoEstudiante.grado
        });

        guardarRutas();
    }

    guardarEstudiantes();

    renderEstudiantes(
        filtroRutas ? filtroRutas.value : ""
    );

    renderSelectEstudiantes();

    renderSelectRutas();

    renderRutas(
        filtroRutas ? filtroRutas.value : ""
    );

    mostrarClima();

    formularioEstudiante.reset();

    lanzarEvento(
        "estudiante-creado",
        nuevoEstudiante
    );
});

let rutasEstudiantes = [];

    if(
        selectRutas.value !== ""
    ){

        rutasEstudiantes.push(

            rutas[
                selectRutas.value
            ]
        );
    }

/*
------------------------------------
CREAR RUTA
------------------------------------
*/

formularioRuta.addEventListener(
"submit",

async (e)=>{

    e.preventDefault();

    if(

        !validarTexto(
            nombreRuta.value
        ) ||

        !validarTexto(
            conductor.value
        ) ||

        !validarTexto(
            ciudad.value
        ) ||

        !validarTexto(
            hora.value
        )
    ){

        alert(
            "Completa todos los campos"
        );

        return;
    }

    let estudiantesRuta = [];

    if(
        selectEstudiantes.value !== ""
    ){

        estudiantesRuta.push(

            estudiantes[
                selectEstudiantes.value
            ]
        );
    }

    const clima =
    await obtenerClima(
        ciudad.value
    );

    const nuevaRuta = {

        nombre:
        nombreRuta.value,

        conductor:
        conductor.value,

        ciudad:
        ciudad.value,

        hora:
        hora.value,

        imagen:
        imagen.value ||

        "https://images.unsplash.com/photo-1509749837427-ac94a2553d0e?q=80&w=1200&auto=format&fit=crop",

        estudiantes:
        estudiantesRuta,

        clima:
        `${clima.temperatura}°C - ${clima.descripcion}`
    };

    rutas.push(
        nuevaRuta
    );

    guardarRutas();

    renderRutas(
        filtroRutas.value
    );

    mostrarClima();

    formularioRuta.reset();

    lanzarEvento(
        "ruta-creada",
        nuevaRuta
    );
});

/*
------------------------------------
RENDER ESTUDIANTES
------------------------------------
*/

function filtrarEstudiantes(termino){

    const texto =
    termino.trim().toLowerCase();

    if(texto === ""){

        return estudiantes;
    }

    return estudiantes.filter(
    (estudiante)=>{

        return estudiante.ruta
        .toLowerCase()
        .includes(texto) ||
        estudiante.nombre
        .toLowerCase()
        .includes(texto);
    });
}

function renderEstudiantes(filtro = ""){

    contenedorEstudiantes.innerHTML =
    "";

    const estudiantesFiltrados =
    filtrarEstudiantes(filtro);

    estudiantesFiltrados.forEach(
    (estudiante, index)=>{

        const clone =
        templateEstudiante
        .content
        .cloneNode(true);

        clone.querySelector(
            ".student-name"
        ).textContent =
        estudiante.nombre;

        clone.querySelector(
            ".student-grade"
        ).textContent =
        `Grado: ${estudiante.grado}`;

        clone.querySelector(
            ".student-route"
        ).textContent =
        estudiante.ruta ?
        `Ruta: ${estudiante.ruta}` :
        "Ruta: Sin asignar";

        const botonEditar =
        clone.querySelector(
            ".editar-estudiante"
        );

        botonEditar.dataset.index =
        index;

        const botonEliminar =
        clone.querySelector(
            ".eliminar-estudiante-card"
        );

        botonEliminar.dataset.index =
        index;

        contenedorEstudiantes
        .appendChild(clone);
    });
}

/*
------------------------------------
EVENTOS ESTUDIANTES
------------------------------------
*/

contenedorEstudiantes.addEventListener(
"click",

(e)=>{

    /*
    ELIMINAR
    */

    if(
        e.target.classList.contains(
            "eliminar-estudiante-card"
        )
    ){

        const index =
        e.target.dataset.index;

        const estudianteEliminado =
        estudiantes[index];

        estudiantes.splice(index, 1);

        rutas.forEach((ruta)=>{

            ruta.estudiantes =
            ruta.estudiantes.filter(
                (estudiante)=>{

                    return !(

                        estudiante.nombre ===
                        estudianteEliminado.nombre &&

                        estudiante.grado ===
                        estudianteEliminado.grado
                    );
                }
            );
        });

        guardarEstudiantes();
        guardarRutas();

        renderEstudiantes(
            filtroRutas ? filtroRutas.value : ""
        );
        renderSelectEstudiantes();
        renderSelectRutas();
        renderRutas(
            filtroRutas ? filtroRutas.value : ""
        );

        mostrarClima();
    }

    /*
    EDITAR
    */

    if(
        e.target.classList.contains(
            "editar-estudiante"
        )
    ){

        const index =
        e.target.dataset.index;

        const estudiante =
        estudiantes[index];

        const nuevoNombre =
        prompt(
            "Nuevo nombre:",
            estudiante.nombre
        );

        const nuevoGrado =
        prompt(
            "Nuevo grado:",
            estudiante.grado
        );

        if(
            nuevoNombre &&
            nuevoGrado
        ){

            estudiante.nombre =
            nuevoNombre;

            estudiante.grado =
            nuevoGrado;

            guardarEstudiantes();

            renderEstudiantes(
                filtroRutas ? filtroRutas.value : ""
            );
            renderSelectEstudiantes();

            renderSelectRutas();

            renderRutas(
                filtroRutas.value
            );

            mostrarClima();
        }
    }
});

/*
------------------------------------
INICIAR
------------------------------------
*/
if(filtroRutas){

    filtroRutas.addEventListener(
        "input",
        (e)=>{
            renderRutas(
                e.target.value
            );
            renderEstudiantes(
                e.target.value
            );
        }
    );
}

renderSelectRutas();
renderSelectEstudiantes();
renderEstudiantes(
    filtroRutas ? filtroRutas.value : ""
);
renderRutas(
    filtroRutas ? filtroRutas.value : ""
);
mostrarClima();