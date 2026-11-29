import "./style.css";
import { vistaSegonsRuta } from "./router.js";
import { crearIncidencia } from "./services/incidenciesService.js";

const app = document.querySelector("#app");

function render(errors = {}, valores = {}) {
    app.innerHTML = vistaSegonsRuta(errors, valores);
}

window.addEventListener("hashchange", function() {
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

    const nuevaIncidencia = crearIncidencia({
        titol: valores.titol.trim(),
        descripcio: valores.descripcio.trim(),
        estat: valores.estat,
        prioritat: valores.prioritat,
        assignat: valores.assignat.trim()
    });

    window.location.hash = `#/incidencies/${nuevaIncidencia.id}`;
});

render();
