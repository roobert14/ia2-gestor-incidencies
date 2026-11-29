import { escaparHtml } from "../utils.js";

export function Detall({ incidencia }) {
    return `
        <h2>Detalle de la incidencia</h2>

        <p><strong>ID:</strong> ${escaparHtml(incidencia.id)}</p>
        <p><strong>Título:</strong> ${escaparHtml(incidencia.titol)}</p>
        <p><strong>Descripción:</strong> ${escaparHtml(incidencia.descripcio)}</p>
        <p><strong>Estado:</strong> ${escaparHtml(incidencia.estat)}</p>
        <p><strong>Prioridad:</strong> ${escaparHtml(incidencia.prioritat)}</p>
        <p><strong>Fecha de creación:</strong> ${escaparHtml(incidencia.dataCreacio)}</p>
        <p><strong>Asignado:</strong> ${escaparHtml(incidencia.assignat)}</p>

        <a href="#/incidencies/${escaparHtml(incidencia.id)}/editar">Editar</a>

        <br><br>

        <a href="#/incidencies">Volver al listado</a>
    `;
}
