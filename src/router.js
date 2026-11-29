import { Llistat } from "./components/Llistat.js";
import { obtenirIncidencies } from "./services/incidenciesService.js";


export function vistaSegonsRuta() {
    const ruta = window.location.hash || "#/incidencies";

    if (ruta === "#/incidencies") {
        return Llistat({
            incidencies: obtenirIncidencies()
        });
    }

    if (ruta.startsWith("#/incidencies/")) {
        return `
            <h2>Detalle de la incidencia</h2>
            <p>Vista de detalle en construcción.</p>
        `;
    }

    return `
        <h2>Vista no encontrada</h2>
        <a href="#/incidencies">Volver al listado</a>
    `;
}
