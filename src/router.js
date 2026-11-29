import { Llistat } from "./components/Llistat.js";
import { Detall } from "./components/Detall.js";
import { obtenirIncidencies, obtenirIncidencia } from "./services/incidenciesService.js";

export function vistaSegonsRuta() {
    const ruta = window.location.hash || "#/incidencies";

    if (ruta === "#/incidencies") {
        return Llistat({
            incidencies: obtenirIncidencies()
        });
    }

    // Mostrar el detalle
    if (ruta.startsWith("#/incidencies/")) {
        const id = ruta.substring("#/incidencies/".length);
        const incidencia = obtenirIncidencia(id);

        if (incidencia) {
            return Detall({ incidencia });
        }

        return `
            <h2>Incidència no trobada</h2>
            <a href="#/incidencies">Tornar al llistat</a>
        `;
    }

    // Ruta no encontrada
    return `
        <h2>Vista no trobada</h2>
        <a href="#/incidencies">Tornar al llistat</a>
    `;
}
