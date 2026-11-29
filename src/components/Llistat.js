import { escaparHtml } from "../utils.js";

export function Llistat({ incidencies, totalIncidencies, filtre }) {

    const selector = `
        <label for="filtre-estat">Filtrar per estat:</label>

        <select id="filtre-estat">
            <option value="tots" ${filtre === "tots" ? "selected" : ""}>Tots</option>
            <option value="obert" ${filtre === "obert" ? "selected" : ""}>Obert</option>
            <option value="en procés" ${filtre === "en procés" ? "selected" : ""}>En procés</option>
            <option value="tancat" ${filtre === "tancat" ? "selected" : ""}>Tancat</option>
        </select>
    `;

    if (totalIncidencies === 0) {
        return `
            <h2>Incidències</h2>
            ${selector}
            <p>No hi ha incidències.</p>
        `;
    }

    if (incidencies.length === 0) {
        return `
            <h2>Incidències</h2>
            ${selector}
            <p>No hi ha incidències amb aquest estat.</p>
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

                    <button type="button" data-action="eliminar" data-id="${escaparHtml(incidencia.id)}">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    }

    return `
        <h2>Incidències</h2>

        ${selector}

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
