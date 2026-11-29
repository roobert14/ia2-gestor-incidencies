import { escaparHtml } from "../utils.js";

export function Llistat({ incidencies }) {

    if (incidencies.length === 0) {
        return `
            <h2>Incidències</h2>
            <p>No hi ha incidències.</p>
        `;
    }

    let files = "";

    for (const incidencia of incidencies) {
        files += `
            <tr>
                <td>${escaparHtml(incidencia.id)}</td>
                <td>${escaparHtml(incidencia.titol)}</td>
                <td>${escaparHtml(incidencia.estat)}</td>
                <td>${escaparHtml(incidencia.prioritat)}</td>
                <td>${escaparHtml(incidencia.assignat)}</td>
                <td>
                    <a href="#/incidencies/${escaparHtml(incidencia.id)}">Veure</a>
                    <button type="button" data-action="eliminar" data-id="${escaparHtml(incidencia.id)}">Eliminar</button>
                </td>
            </tr>
        `;
    }

    return `
        <h2>Incidències</h2>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Títol</th>
                    <th>Estat</th>
                    <th>Prioritat</th>
                    <th>Assignat</th>
                    <th>Accions</th>
                </tr>
            </thead>

            <tbody>
                ${files}
            </tbody>
        </table>
    `;
}
