import { Llistat } from "./components/Llistat.js";
import { Detall } from "./components/Detall.js";
import { Formulari } from "./components/Formulari.js";
import { obtenirIncidencies, obtenirIncidencia } from "./services/incidenciesService.js";

export function vistaSegonsRuta(errors = {}, valores = {}, filtreEstat = "tots") {
    const ruta = window.location.hash || "#/incidencies";


    if (ruta === "#/incidencies") {
        const totes = obtenirIncidencies();

        let filtrades = totes;

        if (filtreEstat !== "tots") {
            filtrades = totes.filter(function(incidencia) {
                return incidencia.estat === filtreEstat;
            });
        }

        return Llistat({
            incidencies: filtrades,
            totalIncidencies: totes.length,
            filtre: filtreEstat
        });
    }

    if (ruta === "#/incidencies/nova") {
        return Formulari({
            errors: errors,
            valores: valores
        });
    }

    if (ruta.endsWith("/editar")) {
        const id = ruta.substring(
            "#/incidencies/".length,
            ruta.length - "/editar".length
        );

        const incidencia = obtenirIncidencia(id);

        if (incidencia) {
            return Formulari({
                errors: errors,
                valores: valores.titol !== undefined ? valores : incidencia,
                editant: true
            });
        }

        return `
            <h2>Incidència no trobada</h2>
            <a href="#/incidencies">Tornar al llistat</a>
        `;
    }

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

    return `
        <h2>Vista no trobada</h2>
        <a href="#/incidencies">Tornar al llistat</a>
    `;
}