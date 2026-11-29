import "./style.css";
import { vistaSegonsRuta } from "./router.js";
import {
    crearIncidencia,
    editarIncidencia,
    eliminarIncidencia,
    obtenirErrorPersistencia
} from "./services/incidenciesService.js";

const app = document.querySelector("#app");

let filtreEstat = "tots";


function render(errors = {}, valores = {}) {
    app.innerHTML = vistaSegonsRuta(errors, valores, filtreEstat);

    const mensaje = obtenirErrorPersistencia();

    if (mensaje) {
        const aviso = document.createElement("p");
        aviso.className = "error-persistencia";
        aviso.setAttribute("role", "alert");
        aviso.textContent = mensaje;

        app.prepend(aviso);
    }
}


window.addEventListener("hashchange", function() {
    render();
});

// Gestionar la eliminación
app.addEventListener("click", function(event) {
    const boton = event.target.closest('[data-action="eliminar"]');

    if (!boton) return;

    const id = boton.dataset.id;

    if (!confirm("Vols eliminar aquesta incidència?")) {
        return;
    }

    const eliminada = eliminarIncidencia(id);

    if (!eliminada) {
        render();
        return;
    }

    render();
});


app.addEventListener("change", function(event) {
    const selector = event.target.closest("#filtre-estat");

    if (!selector) return;

    filtreEstat = selector.value;

    render();
});


app.addEventListener("submit", function(event) {
    const formulario = event.target.closest('form[data-action="desar"]');

    if (!formulario) return;

    event.preventDefault();

    const datos = new FormData(formulario);

    const valores = {
        titol: datos.get("titol"),
        descripcio: datos.get("descripcio"),
        estat: datos.get("estat"),
        prioritat: datos.get("prioritat"),
        assignat: datos.get("assignat")
    };

    const errors = {};

    if (!valores.titol.trim()) {
        errors.titol = "El títol és obligatori.";
    }

    if (!valores.descripcio.trim()) {
        errors.descripcio = "La descripció és obligatòria.";
    }

    if (!valores.assignat.trim()) {
        errors.assignat = "La persona assignada és obligatòria.";
    }

    if (!["obert", "en procés", "tancat"].includes(valores.estat)) {
        errors.estat = "L'estat no és vàlid.";
    }

    if (!["baixa", "mitjana", "alta"].includes(valores.prioritat)) {
        errors.prioritat = "La prioritat no és vàlida.";
    }

    if (Object.keys(errors).length > 0) {
        render(errors, valores);
        return;
    }

    const datosIncidencia = {
        titol: valores.titol.trim(),
        descripcio: valores.descripcio.trim(),
        estat: valores.estat,
        prioritat: valores.prioritat,
        assignat: valores.assignat.trim()
    };

    const ruta = window.location.hash;


    if (ruta === "#/incidencies/nova") {
        const nuevaIncidencia = crearIncidencia(datosIncidencia);

        if (nuevaIncidencia) {
            window.location.hash = `#/incidencies/${nuevaIncidencia.id}`;
        } else {
            render();
        }
    }


    else if (ruta.endsWith("/editar")) {
        const id = ruta.substring(
            "#/incidencies/".length,
            ruta.length - "/editar".length
        );

        const incidencia = editarIncidencia(id, datosIncidencia);

        if (incidencia) {
            window.location.hash = `#/incidencies/${id}`;
        } else {
            render();
        }
    }
});


render();
