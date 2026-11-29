import { escaparHtml } from "../utils.js";

export function Formulari({ errors = {}, valores = {}, editant = false }) {
    return `
        <h2>${editant ? "Editar incidència" : "Nova incidència"}</h2>

        <form data-action="desar">

            <label for="titol">Títol</label>
            <input type="text" id="titol" name="titol"
                value="${escaparHtml(valores.titol || "")}">
            ${errors.titol ? `<p>${escaparHtml(errors.titol)}</p>` : ""}

            <label for="descripcio">Descripció</label>
            <textarea id="descripcio" name="descripcio">${escaparHtml(valores.descripcio || "")}</textarea>
            ${errors.descripcio ? `<p>${escaparHtml(errors.descripcio)}</p>` : ""}

            <label for="estat">Estat</label>
            <select id="estat" name="estat">
                <option value="obert" ${valores.estat === "obert" || !valores.estat ? "selected" : ""}>Obert</option>
                <option value="en procés" ${valores.estat === "en procés" ? "selected" : ""}>En procés</option>
                <option value="tancat" ${valores.estat === "tancat" ? "selected" : ""}>Tancat</option>
            </select>
            ${errors.estat ? `<p>${escaparHtml(errors.estat)}</p>` : ""}

            <label for="prioritat">Prioritat</label>
            <select id="prioritat" name="prioritat">
                <option value="baixa" ${valores.prioritat === "baixa" || !valores.prioritat ? "selected" : ""}>Baixa</option>
                <option value="mitjana" ${valores.prioritat === "mitjana" ? "selected" : ""}>Mitjana</option>
                <option value="alta" ${valores.prioritat === "alta" ? "selected" : ""}>Alta</option>
            </select>
            ${errors.prioritat ? `<p>${escaparHtml(errors.prioritat)}</p>` : ""}

            <label for="assignat">Persona assignada</label>
            <input type="text" id="assignat" name="assignat"
                value="${escaparHtml(valores.assignat || "")}">
            ${errors.assignat ? `<p>${escaparHtml(errors.assignat)}</p>` : ""}

            <button type="submit">Guardar incidència</button>
            <a href="#/incidencies">Cancelar</a>

        </form>
    `;
}
